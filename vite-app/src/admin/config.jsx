import { DAY_OPTIONS } from '../data/schedule';

// type: text | number | checkbox | image | i18n (одно значение на RU / KG / EN) | select
// options — варианты для select; suggestions — подсказки для text (можно вписать и своё); label — свой ключ подписи
const allLangs = (v) => (v && typeof v === 'object' ? Object.values(v).join(' ') : v ?? '');
export const trainerName = (x) => x.name;
export const membershipName = (x) => allLangs(x.name);
export const orderName = (x) => x.plan;
export const galleryName = (x) => allLangs(x.title);
export const scheduleName = (x) => `${x.title} ${x.trainer} ${x.days} ${x.time}`;

const DIRECTIONS = ['МИКС ФАЙТ', 'ГРЭППЛИНГ', 'БОКС', 'ТАЙСКИЙ БОКС', 'ABC SPINE', 'FULL BODY', 'КИКБОКСИНГ', 'ГРЕКО-РИМСКАЯ БОРЬБА', 'ТХЭКВОНДО'];

export const scheduleFields = [
  { name: 'section', type: 'select', required: true, options: ['men', 'women', 'kids'], optionLabel: (v) => `schedule.tabs.${v}` },
  { name: 'days', type: 'text', required: true, suggestions: DAY_OPTIONS },
  { name: 'time', type: 'text', required: true, placeholder: '09:00, 18:30' },
  { name: 'title', type: 'text', required: true, suggestions: DIRECTIONS, label: 'lesson' },
  { name: 'trainer', type: 'text', required: true },
];

export const trainerFields = [
  { name: 'name', type: 'text', required: true },
  { name: 'direction', type: 'i18n', required: true },
  { name: 'experience', type: 'i18n' },
  { name: 'achievements', type: 'i18n' },
  { name: 'bio', type: 'i18n', multiline: true },
  { name: 'photo', type: 'image', required: true },
];

export const membershipFields = [
  { name: 'name', type: 'i18n', required: true },
  { name: 'description', type: 'i18n', multiline: true },
  { name: 'price', type: 'number', required: true },
  { name: 'popular', type: 'checkbox' },
];

export const galleryFields = [
  { name: 'title', type: 'i18n', required: true },
  { name: 'image', type: 'image', required: true },
];

export const trainerColumns = [
  { key: 'photo', render: (x) => <img className="admin-thumb" src={x.photo} alt="" /> },
  { key: 'name', render: (x) => x.name },
  { key: 'direction', render: (x, tr) => tr(x.direction) },
];

export const membershipColumns = [
  { key: 'name', render: (x, tr) => tr(x.name) },
  { key: 'price', render: (x) => Number(x.price).toLocaleString('ru-RU') },
  { key: 'popular', render: (x) => (x.popular ? '★' : '') },
];

export const orderColumns = [
  { key: 'date', render: (x) => x.date },
  { key: 'plan', render: (x) => x.plan },
  { key: 'amount', render: (x) => Number(x.amount).toLocaleString('ru-RU') },
  { key: 'user', render: (x) => x.user },
  { key: 'card', render: (x) => `•••• ${x.last4}` },
];

export const scheduleColumns = [
  { key: 'section', render: (x, tr, t) => t(`schedule.tabs.${x.section}`) },
  { key: 'days', render: (x) => x.days },
  { key: 'time', render: (x) => x.time },
  { key: 'lesson', render: (x) => x.title },
  { key: 'trainer', render: (x) => x.trainer },
];

export const galleryColumns = [
  { key: 'image', render: (x) => <img className="admin-thumb admin-thumb--wide" src={x.image} alt="" /> },
  { key: 'title', render: (x, tr) => tr(x.title) },
];
