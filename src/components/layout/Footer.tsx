import Link from 'next/link';
import avukat from '@/data/avukat-bilgileri.json';

export default function Footer() {
  const { adres, email, telefon } = avukat.iletisim;

  return (
    <footer className="site-footer">
      <div className="site-frame">
        <div className="footer-main">
          <div>
            <Link href="/" className="site-brand">
              <span className="brand-mark" aria-hidden="true">A</span>
              <span>Akpınar<small>Hukuk Bürosu</small></span>
            </Link>
            <p>{avukat.ad_soyad}</p>
          </div>
          <div>
            <h2>Site</h2>
            <Link href="/hizmetlerimiz">Çalışma Alanları</Link>
            <Link href="/sikca-sorulan-sorular">Sıkça Sorulan Sorular</Link>
            <Link href="/hukuki-sozluk">Hukuki Sözlük</Link>
            <Link href="/blog">Makaleler</Link>
          </div>
          <div>
            <h2>İletişim</h2>
            <a href={`tel:${telefon.replaceAll(' ', '')}`}>{telefon}</a>
            <a href={`mailto:${email}`}>{email}</a>
            <address>{adres.sokak}<br />{adres.posta_kodu} {adres.ilce} / {adres.il}</address>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© Akpınar Hukuk Bürosu</span>
          <nav aria-label="Yasal bilgiler">
            <Link href="/kvkk">KVKK</Link>
            <Link href="/gizlilik-politikasi">Gizlilik Politikası</Link>
            <Link href="/yasal-uyari">Yasal Uyarı</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
