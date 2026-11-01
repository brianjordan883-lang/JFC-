// Все контакты и пункты меню сайта — в одном месте.
// Поменяли телефон или адрес здесь — он обновится в шапке, подвале и кнопках записи.

export const SITE = {
  name: 'JFC GYM',
  whatsapp: '996559665555', // номер зала для записи в WhatsApp (wa.me) — только цифры, с кодом 996
  phone: '+996 559 665 555', // как показывать на сайте
  address: 'Кара-Кульская 1/4, Бишкек',
  // «Открыть в 2ГИС» — поиск адреса в 2ГИС. Есть точная ссылка на точку (go.2gis.com/…) — вставьте её сюда.
  mapUrl: `https://2gis.kg/bishkek/search/${encodeURIComponent('Кара-Кульская 1/4')}`,
  hours: '7:00 – 23:00',
  dayOff: 'Воскресенье — выходной',
  instagram: {
    handle: 'jfc_gym.kg',
    url: 'https://www.instagram.com/jfc_gym.kg/',
  },
};

// id секций на странице. Ссылки меню и id в компонентах берутся отсюда,
// поэтому «ссылка ведёт в никуда» больше не случится.
export const SECTIONS = {
  hero: 'hero',
  schedule: 'schedule',
  pricing: 'pricing',
  gallery: 'gallery',
  trainers: 'trainers',
  contacts: 'contacts',
};

// Меню в шапке (порядок как на странице)
// key — ключ перевода nav.* в src/i18n/locales (KG / RU / EN)
export const NAV_LINKS = [
  { id: SECTIONS.hero, key: 'home' },
  { id: SECTIONS.schedule, key: 'schedule' },
  { id: SECTIONS.pricing, key: 'pricing' },
  { id: SECTIONS.gallery, key: 'gallery' },
  { id: SECTIONS.trainers, key: 'trainers' },
  { id: SECTIONS.contacts, key: 'contacts' },
];

export const whatsappUrl = (text = '') =>
  `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
