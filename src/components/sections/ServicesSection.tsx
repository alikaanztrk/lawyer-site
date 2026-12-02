import Link from 'next/link';
import { BriefcaseBusiness, Building2, Gavel, Handshake, Landmark, Users } from 'lucide-react';

const featuredAreas = [
  { slug: 'ceza-hukuku', title: 'Ceza Hukuku', description: 'Soruşturma ve ceza yargılaması süreçleri.', icon: Gavel },
  { slug: 'aile-hukuku', title: 'Aile Hukuku', description: 'Boşanma, velayet, nafaka ve mal paylaşımı.', icon: Users },
  { slug: 'is-hukuku', title: 'İş Hukuku', description: 'İş sözleşmeleri, fesih ve işçilik alacakları.', icon: BriefcaseBusiness },
  { slug: 'ticaret-hukuku', title: 'Ticaret Hukuku', description: 'Şirketler, ticari sözleşmeler ve uyuşmazlıklar.', icon: Handshake },
  { slug: 'gayrimenkul-hukuku', title: 'Gayrimenkul Hukuku', description: 'Tapu, mülkiyet ve taşınmaz uyuşmazlıkları.', icon: Building2 },
  { slug: 'icra-iflas-hukuku', title: 'İcra ve İflas Hukuku', description: 'Alacakların takibi ve icra işlemleri.', icon: Landmark },
];

export default function ServicesSection() {
  return (
    <section className="office-areas" aria-labelledby="calisma-alanlari">
      <div className="site-frame">
        <div className="office-section-heading">
          <h2 id="calisma-alanlari">Çalışma Alanları</h2>
          <Link className="office-text-link" href="/hizmetlerimiz">Tüm çalışma alanları</Link>
        </div>
        <div className="office-area-grid">
          {featuredAreas.map(({ slug, title, description, icon: Icon }) => (
            <Link className="office-area-card" key={slug} href={`/hizmetlerimiz/${slug}`}>
              <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
