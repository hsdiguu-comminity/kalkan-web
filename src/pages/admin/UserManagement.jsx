import { useState } from "react";

export default function UserManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [users, setUsers] = useState([
    { id: 1, name: "Ahmet Yılmaz", email: "ahmet@ornek.com", role: "Kullanıcı", status: "Aktif", joinedAt: "12.11.2026" },
    { id: 2, name: "Zeynep Kaya", email: "zeynep@ornek.com", role: "Moderatör", status: "Aktif", joinedAt: "18.11.2026" },
    { id: 3, name: "Mehmet Demir", email: "mehmet@ornek.com", role: "Kullanıcı", status: "Askıda", joinedAt: "01.12.2026" },
    { id: 4, name: "Seyit Karakaş", email: "seyit@kalkan.org", role: "Admin", status: "Aktif", joinedAt: "01.10.2026" },
  ]);

  const handleRoleChange = (id, newRole) => {
    setUsers(users.map((u) => (u.id === id ? { ...u, role: newRole } : u)));
  };

  const toggleStatus = (id) => {
    setUsers(
      users.map((u) =>
        u.id === id ? { ...u, status: u.status === "Aktif" ? "Askıda" : "Aktif" } : u
      )
    );
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-slate-200 pb-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Kullanıcı Yönetimi</h1>
          <p className="text-sm text-slate-500">Kayıtlı kullanıcıların rollerini ve hesap durumlarını yönetin</p>
        </div>
        <input
          type="text"
          placeholder="İsim veya e-posta ara..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm focus:border-slate-900 focus:outline-none md:w-72"
        />
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
            <tr>
              <th className="p-4 font-medium">Ad Soyad</th>
              <th className="p-4 font-medium">E-posta</th>
              <th className="p-4 font-medium">Rol</th>
              <th className="p-4 font-medium">Kayıt Tarihi</th>
              <th className="p-4 font-medium">Durum</th>
              <th className="p-4 text-right font-medium">İşlemler</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredUsers.map((user) => (
              <tr key={user.id} className="hover:bg-slate-50">
                <td className="p-4 font-medium text-slate-900">{user.name}</td>
                <td className="p-4 text-slate-600">{user.email}</td>
                <td className="p-4">
                  <select
                    value={user.role}
                    onChange={(e) => handleRoleChange(user.id, e.target.value)}
                    className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
                  >
                    <option value="Kullanıcı">Kullanıcı</option>
                    <option value="Moderatör">Moderatör</option>
                    <option value="Admin">Admin</option>
                  </select>
                </td>
                <td className="p-4 text-slate-500">{user.joinedAt}</td>
                <td className="p-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      user.status === "Aktif"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <button
                    onClick={() => toggleStatus(user.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium text-white ${
                      user.status === "Aktif"
                        ? "bg-red-600 hover:bg-red-700"
                        : "bg-emerald-600 hover:bg-emerald-700"
                    }`}
                  >
                    {user.status === "Aktif" ? "Askıya Al" : "Aktifleştir"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}