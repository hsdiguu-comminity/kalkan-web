export function analyzeLink(urlInput) {
  const value = (urlInput || "").trim();

  if (!value) {
    return {
      riskLevel: "Bilinmiyor",
      reason:
        "İncelenecek bir bağlantı girilmediği için değerlendirme yapılamadı.",
    };
  }

  const lower = value.toLowerCase();
  const hasHttp = lower.startsWith("http://");
  const suspiciousTokens = ["kargo", "fatura", "giris", "bedava", "xyz", "tk"];
  const hasSuspiciousToken = suspiciousTokens.some((token) =>
    lower.includes(token)
  );

  if (hasSuspiciousToken) {
    return {
      riskLevel: "Yüksek",
      reason:
        "Bağlantı adresinde oltalama veya şüpheli yönlendirmelerde sıkça görülen ifadeler ya da uzantılar bulunuyor.",
    };
  }

  if (hasHttp) {
    return {
      riskLevel: "Orta",
      reason:
        "Bağlantı şifresiz HTTP bağlantısı kullanıyor gibi görünüyor; güvenilirliği doğrulanmadan bilgi girilmemesi önerilir.",
    };
  }

  return {
    riskLevel: "Düşük",
    reason:
      "İlk örnek kurallara göre belirgin bir şüpheli işaret tespit edilmedi; yine de alan adını kontrol etmen faydalı olur.",
  };
}

export function analyzeHash(hashInput) {
  const cleaned = (hashInput || "").trim();

  if (!cleaned) {
    return {
      riskLevel: "Bilinmiyor",
      reason:
        "İncelenecek bir hash değeri girilmediği için değerlendirme yapılamadı.",
    };
  }

  const isHex = /^[a-fA-F0-9]+$/.test(cleaned);
  const isStandardLength =
    cleaned.length === 32 || cleaned.length === 40 || cleaned.length === 64;

  if (!isHex || !isStandardLength) {
    return {
      riskLevel: "Orta",
      reason:
        "Girilen ifade standart MD5 (32), SHA-1 (40) veya SHA-256 (64) karakter uzunluğunda görünmüyor; biçim kontrolü önerilir.",
    };
  }

  return {
    riskLevel: "Düşük",
    reason:
      "Girilen değer onaltılık (hex) hash biçimiyle uyumlu görünüyor; kesin doğrulama için güvenilir kaynaktaki değerle karşılaştırılmalıdır.",
  };
}

export function analyzePasswordLeak(passwordInput) {
  const value = passwordInput || "";

  if (!value.trim()) {
    return {
      riskLevel: "Bilinmiyor",
      reason:
        "İncelenecek bir parola girilmediği için ön değerlendirme yapılamadı.",
    };
  }

  const commonWeakSamples = ["123456", "password", "qwerty", "123456789", "admin"];
  const lowerValue = value.toLowerCase().trim();

  if (commonWeakSamples.includes(lowerValue) || value.length < 8) {
    return {
      riskLevel: "Yüksek",
      reason:
        "Girilen parola kısa veya yaygın kullanılan kalıplarla benzerlik gösteriyor; sızıntı ve tahmin riski yüksek değerlendirilir.",
    };
  }

  const hasUpper = /[A-Z]/.test(value);
  const hasLower = /[a-z]/.test(value);
  const hasNumber = /[0-9]/.test(value);
  const hasSymbol = /[^A-Za-z0-9]/.test(value);
  const varietyCount = [hasUpper, hasLower, hasNumber, hasSymbol].filter(
    Boolean
  ).length;

  if (value.length >= 12 && varietyCount >= 3) {
    return {
      riskLevel: "Düşük",
      reason:
        "Uzunluk ve karakter çeşitliliği açısından güçlü bir yapı görünüyor; gerçek sızıntı kontrolü arka uç servisi bağlandığında netleşecektir.",
    };
  }

  return {
    riskLevel: "Orta",
    reason:
      "Orta düzeyde karmaşıklık sunuyor; daha uzun ve farklı karakter türlerini içeren bir parola tercih edilmesi önerilir.",
  };
}

export function analyzeEmailHeader(headerInput) {
  const text = (headerInput || "").trim();

  if (!text) {
    return {
      riskLevel: "Bilinmiyor",
      reason:
        "İncelenecek bir e-posta başlığı (header) metni girilmediği için değerlendirme yapılamadı.",
    };
  }

  const lower = text.toLowerCase();
  const hasFail =
    lower.includes("spf=fail") ||
    lower.includes("dkim=fail") ||
    lower.includes("dmarc=fail");
  const hasPass =
    lower.includes("spf=pass") ||
    lower.includes("dkim=pass") ||
    lower.includes("dmarc=pass");
  const hasBasicHeaders =
    lower.includes("from:") ||
    lower.includes("received:") ||
    lower.includes("return-path:");

  if (hasFail) {
    return {
      riskLevel: "Yüksek",
      reason:
        "Başlık kayıtlarında SPF, DKIM veya DMARC doğrulamalarından en az birinde başarısızlık (fail) görünüyor; gönderici kimliği taklit edilmiş olabilir.",
    };
  }

  if (hasBasicHeaders && hasPass) {
    return {
      riskLevel: "Düşük",
      reason:
        "Temel e-posta başlık alanları mevcut ve doğrulama kayıtlarında olumlu (pass) işaretler görünüyor; içerik ve bağlantılar yine de kontrol edilmelidir.",
    };
  }

  return {
    riskLevel: "Orta",
    reason:
      "Standart SPF/DKIM/DMARC doğrulama sonuçları net seçilemiyor veya eksik başlık satırları var; ayrıntılı inceleme önerilir.",
  };
}