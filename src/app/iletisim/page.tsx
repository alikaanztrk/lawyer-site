import type { Metadata } from 'next';
import Link from 'next/link';
import avukat from '@/data/avukat-bilgileri.json';

export const metadata: Metadata = {
  title: 'İletişim | Akpınar Hukuk Bürosu',
  alternates: { canonical: '/iletisim' },
};

export default function IletisimPage() {
  const { adres, calisma_saatleri, email, telefon } = avukat.iletisim;
  const phoneHref = `tel:${telefon.replaceAll(' ', '')}`;
  const destination = encodeURIComponent(`${adres.sokak}, ${adres.posta_kodu} ${adres.ilce}, ${adres.il}`);

  return (
    <div className="office-page site-frame">
      <h1>İletişim</h1>
      <div className="office-page-grid">
        <section className="office-page-panel">
          <h2>İletişim Bilgileri</h2>
          <dl>
            <div><dt>Telefon</dt><dd><a href={phoneHref}>{telefon}</a></dd></div>
            <div><dt>E-posta</dt><dd><a href={`mailto:${email}`}>{email}</a></dd></div>
            <div><dt>Çalışma Saatleri</dt><dd>Hafta içi {calisma_saatleri.hafta_ici}</dd></div>
          </dl>
          <Link className="office-button office-button-outline" href="/randevu">Randevu Talebi</Link>
        </section>
        <section className="office-page-panel">
          <h2>Büro Adresi</h2>
          <address>{adres.sokak}<br />{adres.posta_kodu} {adres.ilce} / {adres.il}</address>
          <a className="office-button office-button-outline" href={`https://www.google.com/maps/dir/?api=1&destination=${destination}`} target="_blank" rel="noopener noreferrer">
            Yol Tarifi Al
          </a>
        </section>
      </div>
    </div>
  );
}
