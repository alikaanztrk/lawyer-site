import type { MetadataRoute } from 'next';
import ayarlar from '@/data/site-ayarlari.json';

const pages = [
  '/',
  '/hakkimizda',
  '/hizmetlerimiz',
  '/iletisim',
  '/randevu',
  '/blog',
  '/sikca-sorulan-sorular',
  '/hukuki-sozluk',
  '/kvkk',
  '/gizlilik-politikasi',
  '/yasal-uyari',
];

const faqTopics = ['bosanma-hukuku', 'ceza-hukuku', 'is-hukuku', 'miras-hukuku', 'gayrimenkul-hukuku', 'ticaret-hukuku', 'sigorta-hukuku', 'icra-iflas'];
const practiceAreas = [
  'sigorta-hukuku', 'ceza-hukuku', 'medeni-hukuk', 'ticaret-hukuku', 'is-hukuku',
  'gayrimenkul-hukuku', 'aile-hukuku', 'miras-hukuku', 'saglik-hukuku', 'kira-hukuku',
  'kisiler-hukuku', 'esya-hukuku', 'borclar-hukuku', 'tuketici-hukuku', 'idare-hukuku',
  'fikri-sinai-haklar', 'icra-iflas-hukuku',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...pages,
    ...faqTopics.map(topic => `/sss/${topic}`),
    ...practiceAreas.map(area => `/hizmetlerimiz/${area}`),
    ...Array.from({ length: 12 }, (_, index) => `/blog/${index + 1}`),
  ];

  return paths.map(path => ({ url: new URL(path, ayarlar.site.url).href }));
}
