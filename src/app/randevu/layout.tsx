import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Randevu Talebi | Akpınar Hukuk Bürosu',
  alternates: { canonical: '/randevu' },
};

export default function RandevuLayout({ children }: { children: React.ReactNode }) {
  return children;
}
