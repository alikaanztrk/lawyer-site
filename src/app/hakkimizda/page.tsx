import type { Metadata } from 'next';
import Link from 'next/link';
import avukat from '@/data/avukat-bilgileri.json';

export const metadata: Metadata = {
  title: 'Hakkımızda | Akpınar Hukuk Bürosu',
  alternates: { canonical: '/hakkimizda' },
};

export default function HakkimizdaPage() {
  const { adres } = avukat.iletisim;

  return (
    <div className="office-page site-frame">
      <p className="office-kicker">Akpınar Hukuk Bürosu</p>
      <h1>{avukat.ad_soyad}</h1>
      <p className="office-page-lead">
        Akpınar Hukuk Bürosu, İstanbul’un Kadıköy ilçesinde faaliyet göstermektedir.
      </p>
      <div className="office-page-grid">
        <section className="office-page-panel">
          <h2>Çalışma Alanları</h2>
          <p>Büronun çalışma alanları arasında ceza, aile, iş ve ticaret hukuku yer alır.</p>
          <Link className="office-button office-button-outline" href="/hizmetlerimiz">Çalışma Alanlarını Gör</Link>
        </section>
        <section className="office-page-panel">
          <h2>Büro</h2>
          <address>{adres.sokak}<br />{adres.posta_kodu} {adres.ilce} / {adres.il}</address>
          <Link className="office-button office-button-outline" href="/iletisim">İletişim Bilgileri</Link>
        </section>
      </div>
    </div>
  );
}
