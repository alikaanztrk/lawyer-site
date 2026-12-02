export const hukukAlanlari = {
  sigorta: 'Sigorta Hukuku',
  ceza: 'Ceza Hukuku',
  is: 'İş Hukuku',
  ticaret: 'Ticaret Hukuku',
  miras: 'Miras Hukuku',
  saglik: 'Sağlık Hukuku',
  gayrimenkul: 'Gayrimenkul Hukuku',
  kira: 'Kira Hukuku',
  kisiler: 'Kişiler Hukuku',
  aile: 'Aile Hukuku',
  esya: 'Eşya Hukuku',
  borclar: 'Borçlar Hukuku',
  tuketici: 'Tüketici Hukuku',
  idare: 'İdare Hukuku',
  fikri: 'Fikri ve Sınai Haklar Hukuku',
  icra: 'İcra ve İflas Hukuku',
};

export const gorusmeTurleri = {
  'yuz-yuze': 'Yüz yüze',
  video: 'Video görüşmesi',
  telefon: 'Telefon',
};

export const aciliyetDurumlari = {
  'cok-acil': 'Çok acil',
  acil: 'Acil',
  normal: 'Normal',
};

export const saatler = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'] as const;

export function istanbulBugun() {
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Istanbul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}
