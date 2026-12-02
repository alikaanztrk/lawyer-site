import type { Metadata } from 'next';
import Link from 'next/link';
import HeroSection from '@/components/sections/HeroSection';
import ServicesSection from '@/components/sections/ServicesSection';
import avukat from '@/data/avukat-bilgileri.json';
import ayarlar from '@/data/site-ayarlari.json';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function Home() {
  const { adres, telefon, calisma_saatleri } = avukat.iletisim;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: 'Akpınar Hukuk Bürosu',
    url: ayarlar.site.url,
    telephone: telefon,
    address: {
      '@type': 'PostalAddress',
      streetAddress: adres.sokak,
      addressLocality: adres.ilce,
      addressRegion: adres.il,
      postalCode: adres.posta_kodu,
      addressCountry: 'TR',
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll('<', '\\u003c') }} />
      <HeroSection />
      <ServicesSection />
      <section className="office-resources">
        <div className="site-frame resource-layout">
          <h2>Hukuki Bilgiler</h2>
          <div className="resource-links">
            <Link href="/blog">Makaleler</Link>
            <Link href="/sikca-sorulan-sorular">Sıkça Sorulan Sorular</Link>
            <Link href="/hukuki-sozluk">Hukuki Sözlük</Link>
          </div>
        </div>
      </section>
      <section className="office-visit">
        <div className="site-frame visit-layout">
          <div>
            <h2>Büro ve İletişim</h2>
            <p>{adres.sokak}<br />{adres.posta_kodu} {adres.ilce} / {adres.il}</p>
          </div>
          <div>
            <p>Hafta içi {calisma_saatleri.hafta_ici}</p>
            <a href={`tel:${telefon.replaceAll(' ', '')}`}>{telefon}</a>
          </div>
          <Link className="office-button office-button-outline" href="/iletisim">İletişim Bilgileri</Link>
        </div>
      </section>
    </>
  );
}
