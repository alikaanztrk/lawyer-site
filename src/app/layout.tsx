import type { Metadata } from 'next';
import '@fontsource-variable/inter';
import '@fontsource-variable/cormorant-garamond';
import '@fontsource-variable/cormorant-garamond/wght-italic.css';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ayarlar from '@/data/site-ayarlari.json';

const title = 'Av. Işıl Bengisu Akpınar | Akpınar Hukuk Bürosu';
const description = 'Kadıköy, İstanbul’daki Akpınar Hukuk Bürosu hakkında bilgiler, çalışma alanları ve iletişim.';

export const metadata: Metadata = {
  metadataBase: new URL(ayarlar.site.url),
  title,
  description,
  openGraph: { type: 'website', locale: 'tr_TR', siteName: 'Akpınar Hukuk Bürosu', title, description },
  icons: { icon: '/images/favi.svg' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr">
      <body className="antialiased">
        <Header />
        <main id="icerik" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
