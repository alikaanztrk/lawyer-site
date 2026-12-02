import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { z } from 'zod';
import avukat from '@/data/avukat-bilgileri.json';
import { aciliyetDurumlari, gorusmeTurleri, hukukAlanlari, istanbulBugun, saatler } from '@/utils/randevu';

const randevuSchema = z.object({
  ad: z.string().trim().min(2).max(100).regex(/^[^\r\n]+$/),
  telefon: z.string().trim().min(7).max(25).regex(/^[+\d ().-]+$/),
  email: z.email().max(254),
  hukukAlani: z.enum(Object.keys(hukukAlanlari) as (keyof typeof hukukAlanlari)[]),
  tarih: z.iso.date().refine((value) => value >= istanbulBugun()),
  saat: z.enum(saatler),
  gorusmeTuru: z.enum(Object.keys(gorusmeTurleri) as (keyof typeof gorusmeTurleri)[]),
  durum: z.string().trim().min(1).max(1000),
  aciliyet: z.enum(Object.keys(aciliyetDurumlari) as (keyof typeof aciliyetDurumlari)[]).or(z.literal('')).optional(),
  kvkk: z.literal('on'),
});

const unavailable = 'Randevu formu üzerinden gönderim yapılamadı. Lütfen büroyu telefonla arayın.';

export async function POST(request: Request) {
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return NextResponse.json({ error: 'Geçersiz istek biçimi.' }, { status: 415 });
  }

  const result = randevuSchema.safeParse(await request.json().catch(() => null));
  if (!result.success) {
    return NextResponse.json({ error: 'Randevu bilgilerini ve KVKK onayını kontrol edin.' }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: unavailable }, { status: 503 });
  }

  const { ad, telefon, email, hukukAlani, tarih, saat, gorusmeTuru, durum, aciliyet } = result.data;
  const tarihMetni = new Intl.DateTimeFormat('tr-TR', { dateStyle: 'long', timeZone: 'Europe/Istanbul' }).format(new Date(tarih));
  const konu = hukukAlanlari[hukukAlani];
  const from = process.env.RANDEVU_FROM_EMAIL || 'Akpınar Hukuk Bürosu <randevu@akpinarhukuk.av.tr>';
  const to = process.env.RANDEVU_TO_EMAIL || avukat.iletisim.email;
  const resend = new Resend(apiKey);

  try {
    const delivered = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `Randevu talebi | ${konu}`,
      text: [
        `Ad soyad: ${ad}`,
        `Telefon: ${telefon}`,
        `E-posta: ${email}`,
        `Çalışma alanı: ${konu}`,
        `Tercih edilen randevu: ${tarihMetni}, ${saat} (İstanbul)`,
        `Görüşme türü: ${gorusmeTurleri[gorusmeTuru]}`,
        `Aciliyet: ${aciliyet ? aciliyetDurumlari[aciliyet] : 'Belirtilmedi'}`,
        `Not: ${durum}`,
      ].join('\n'),
    });

    if (delivered.error || !delivered.data?.id) {
      console.error('Randevu bildirimi kabul edilmedi:', delivered.error?.name ?? 'missing_message_id');
      return NextResponse.json({ error: unavailable }, { status: 502 });
    }
  } catch {
    console.error('Randevu sağlayıcısına ulaşılamadı.');
    return NextResponse.json({ error: unavailable }, { status: 502 });
  }

  try {
    const confirmation = await resend.emails.send({
      from,
      to: email,
      subject: 'Randevu talebiniz alındı | Akpınar Hukuk Bürosu',
      text: `Sayın ${ad},\n\n${tarihMetni} saat ${saat} için randevu talebinizi aldık. Görüşme zamanı büro tarafından ayrıca teyit edilecektir.\n\nAkpınar Hukuk Bürosu\n${avukat.iletisim.telefon}`,
    });
    if (confirmation.error) console.error('Randevu teyit e-postası kabul edilmedi:', confirmation.error.name);
  } catch {
    console.error('Randevu teyit e-postası gönderilemedi.');
  }

  return NextResponse.json({ success: true });
}
