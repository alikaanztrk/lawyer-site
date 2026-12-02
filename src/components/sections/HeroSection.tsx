import Image from 'next/image';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="office-hero">
      <div className="site-frame hero-layout">
        <div className="hero-copy">
          <p className="office-kicker">Akpınar Hukuk Bürosu</p>
          <h1>Işıl Bengisu<br /><em>Akpınar</em></h1>
          <p className="hero-location">Avukat <span aria-hidden="true">·</span> Kadıköy, İstanbul</p>
          <div className="hero-actions">
            <Link className="office-button office-button-brass" href="/randevu">Randevu Talebi</Link>
            <Link className="office-text-link" href="/hakkimizda">Büro Hakkında</Link>
          </div>
        </div>
        <div className="hero-photo" aria-hidden="true">
          <Image src="/images/tas-kemer.webp" alt="" fill priority sizes="(max-width: 680px) 100vw, 50vw" />
        </div>
      </div>
    </section>
  );
}
