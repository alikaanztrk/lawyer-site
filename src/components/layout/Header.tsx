'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const navigation = [
  { href: '/hakkimizda', label: 'Hakkımızda' },
  { href: '/hizmetlerimiz', label: 'Çalışma Alanları' },
  { href: '/blog', label: 'Makaleler' },
  { href: '/sikca-sorulan-sorular', label: 'SSS' },
  { href: '/hukuki-sozluk', label: 'Sözlük' },
  { href: '/iletisim', label: 'İletişim' },
];

export default function Header() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const menuOpen = openPath === pathname;

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && menuOpen) {
        setOpenPath(null);
        event.currentTarget.querySelector<HTMLButtonElement>('.menu-toggle')?.focus();
      }
    }}>
      <a href="#icerik" className="skip-link">İçeriğe geç</a>
      <div className="site-frame header-inner">
        <Link className="site-brand" href="/" onClick={() => setOpenPath(null)}>
          <Image src="/images/sitelogo.svg" alt="Akpınar Hukuk Bürosu" width={402} height={148} loading="eager" />
        </Link>
        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={() => setOpenPath(menuOpen ? null : pathname)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav className="site-nav" id="site-menu" aria-label="Ana menü" data-open={menuOpen}>
          {navigation.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? 'page' : undefined}
              data-active={pathname === href || pathname.startsWith(href + '/')}
              onClick={() => setOpenPath(null)}
            >
              {label}
            </Link>
          ))}
          <Link href="/randevu" className="office-button office-button-outline nav-appointment" onClick={() => setOpenPath(null)}>
            Randevu Talebi
          </Link>
        </nav>
      </div>
    </header>
  );
}
