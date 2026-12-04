import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import ReportFormPage, {
  REPORT_FORM_PATH,
  REPORT_SUCCESS_PATH,
} from '../../../src/pages/reports/ReportFormPage.jsx';
import ReportSuccessPage from '../../../src/pages/reports/ReportSuccessPage.jsx';
import { ReportApiError } from '../../../src/api/reports.js';

function renderForm(props = {}) {
  return render(
    <MemoryRouter initialEntries={[REPORT_FORM_PATH]}>
      <Routes>
        <Route path={REPORT_FORM_PATH} element={<ReportFormPage {...props} />} />
        <Route path={REPORT_SUCCESS_PATH} element={<ReportSuccessPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

function fillValidForm() {
  fireEvent.change(screen.getByLabelText('İhbar türü'), { target: { value: 'fake_sms' } });
  fireEvent.change(screen.getByLabelText('Kısa başlık'), {
    target: { value: 'Sahte kargo SMS' },
  });
  fireEvent.change(screen.getByLabelText('Ne oldu?'), {
    target: { value: 'Kargonuz bekliyor diye link geldi.' },
  });
  fireEvent.click(screen.getByRole('checkbox'));
}

describe('ReportFormPage', () => {
  it('boş gönderimde doğrulama hatalarını gösterir ve API çağırmaz', async () => {
    const submitReport = vi.fn();
    renderForm({ submitReport });

    fireEvent.click(screen.getByRole('button', { name: 'İhbarı gönder' }));

    expect(await screen.findByText('Lütfen bir ihbar türü seç.')).toBeInTheDocument();
    expect(screen.getByText('Başlık en az 3 karakter olmalı.')).toBeInTheDocument();
    expect(
      screen.getByText('Devam etmek için aydınlatma metnini onaylamalısın.'),
    ).toBeInTheDocument();
    expect(submitReport).not.toHaveBeenCalled();
  });

  it('geçerli formu gönderir ve başarı ekranına geçer', async () => {
    const submitReport = vi
      .fn()
      .mockResolvedValue({ id: 'rep_123', category: 'fake_sms', status: 'pending' });
    renderForm({ submitReport, getToken: () => 'tok' });

    fillValidForm();
    fireEvent.click(screen.getByRole('button', { name: 'İhbarı gönder' }));

    expect(
      await screen.findByRole('heading', { name: 'İhbarın alındı, teşekkürler!' }),
    ).toBeInTheDocument();
    expect(screen.getByText('rep_123')).toBeInTheDocument();
    expect(screen.getByText('Sahte SMS')).toBeInTheDocument();
    expect(submitReport).toHaveBeenCalledWith(
      {
        category: 'fake_sms',
        title: 'Sahte kargo SMS',
        description: 'Kargonuz bekliyor diye link geldi.',
      },
      { token: 'tok' },
    );
  });

  it('oturum yoksa giriş bağlantısıyla birlikte hata gösterir', async () => {
    const submitReport = vi.fn().mockRejectedValue(new ReportApiError('UNAUTHENTICATED', 401));
    renderForm({ submitReport });

    fillValidForm();
    fireEvent.click(screen.getByRole('button', { name: 'İhbarı gönder' }));

    expect(
      await screen.findByText('İhbar göndermek için giriş yapman gerekiyor.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Giriş yap' })).toHaveAttribute('href', '/giris');
  });

  it('kart numarası yazılınca uyarı gösterir', async () => {
    renderForm();
    fireEvent.change(screen.getByLabelText('Ne oldu?'), {
      target: { value: 'Kartım 4543 1234 5678 9012 istendi' },
    });
    await waitFor(() => expect(screen.getByText(/kart numarasına benzeyen/)).toBeInTheDocument());
  });
});

describe('ReportSuccessPage', () => {
  it('state olmadan genel teşekkür mesajını gösterir', () => {
    render(
      <MemoryRouter initialEntries={[REPORT_SUCCESS_PATH]}>
        <ReportSuccessPage />
      </MemoryRouter>,
    );
    expect(
      screen.getByRole('heading', { name: 'İhbarın alındı, teşekkürler!' }),
    ).toBeInTheDocument();
    expect(screen.queryByText('Takip numarası')).not.toBeInTheDocument();
  });
});
