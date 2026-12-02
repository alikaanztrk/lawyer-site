'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import avukat from '@/data/avukat-bilgileri.json';
import { aciliyetDurumlari, gorusmeTurleri, hukukAlanlari, istanbulBugun, saatler } from '@/utils/randevu';

export default function RandevuPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');
  const { telefon, calisma_saatleri } = avukat.iletisim;
  const phoneHref = `tel:${telefon.replaceAll(' ', '')}`;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setError('');

    try {
      const form = new FormData(event.currentTarget);
      const response = await fetch('/api/randevu', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(form)),
      });
      const result = await response.json();
      if (response.ok && result.success) {
        setIsSubmitted(true);
      } else {
        setError(result.error || 'Randevu talebiniz gönderilemedi. Lütfen büroyu telefonla arayın.');
      }
    } catch {
      setError('Bağlantı kurulamadı. Lütfen tekrar deneyin veya büroyu telefonla arayın.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="office-page site-frame">
      <h1>Randevu Talebi</h1>
      <p className="office-page-lead">Görüşme için tercih ettiğiniz tarih ve saati iletin. Randevu, büro sizinle iletişime geçtiğinde kesinleşir.</p>

      <div className="office-page-grid appointment-grid">
        <section className="office-page-panel" aria-label="Randevu formu">
          {isSubmitted ? (
            <div role="status">
              <h2>Talebiniz alındı.</h2>
              <p>Büro, görüşme zamanını teyit etmek için sizinle iletişime geçecektir.</p>
              <Link href="/" className="office-button office-button-outline">Ana Sayfaya Dön</Link>
            </div>
          ) : (
            <form className="appointment-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <label>Ad Soyad<input name="ad" autoComplete="name" minLength={2} maxLength={100} required /></label>
                <label>Telefon<input name="telefon" type="tel" autoComplete="tel" minLength={7} maxLength={25} required /></label>
              </div>
              <label>E-posta<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
              <label>Çalışma Alanı
                <select name="hukukAlani" defaultValue="" required>
                  <option value="" disabled>Seçiniz</option>
                  {Object.entries(hukukAlanlari).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </select>
              </label>
              <div className="form-row">
                <label>Tercih Edilen Tarih<input name="tarih" type="date" min={istanbulBugun()} suppressHydrationWarning required /></label>
                <label>Tercih Edilen Saat
                  <select name="saat" defaultValue="" required>
                    <option value="" disabled>Seçiniz</option>
                    {saatler.map((saat) => <option key={saat}>{saat}</option>)}
                  </select>
                </label>
              </div>
              <div className="form-row">
                <label>Görüşme Türü
                  <select name="gorusmeTuru" defaultValue="" required>
                    <option value="" disabled>Seçiniz</option>
                    {Object.entries(gorusmeTurleri).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                  </select>
                </label>
                <label>Aciliyet (isteğe bağlı)
                  <select name="aciliyet" defaultValue="">
                    <option value="">Belirtilmedi</option>
                    {Object.entries(aciliyetDurumlari).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                  </select>
                </label>
              </div>
              <label>Görüşme Konusu
                <textarea name="durum" rows={4} maxLength={1000} aria-describedby="konu-bilgi" required />
                <small id="konu-bilgi">Konuyu kısaca belirtin. Kimlik numarası, belge veya hassas kişisel bilgi paylaşmayın.</small>
              </label>
              <div className="form-consent">
                <input type="checkbox" id="randevu-kvkk" name="kvkk" required />
                <div>
                  <label htmlFor="randevu-kvkk">Kişisel verilerimin randevu talebim kapsamında işlenmesine onay veriyorum.</label>
                  <Link href="/kvkk" target="_blank" rel="noopener noreferrer">KVKK Aydınlatma Metni</Link>
                </div>
              </div>
              {error && <p role="alert" className="appointment-error">{error}</p>}
              <button className="office-button office-button-brass" type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Gönderiliyor…' : 'Randevu Talebini Gönder'}
              </button>
            </form>
          )}
        </section>
        <aside className="office-page-panel">
          <h2>Büroya Ulaşın</h2>
          <p>Hafta içi {calisma_saatleri.hafta_ici}</p>
          <a href={phoneHref} className="office-text-link">{telefon}</a>
        </aside>
      </div>
    </div>
  );
}
