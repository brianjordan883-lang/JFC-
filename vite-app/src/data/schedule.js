// Расписание занятий. Меняется в админ-панели (вкладка «Расписание»).
// Этот файл — начальные данные: их видно, пока база Supabase пустая, и в демо-режиме.
//   section — вкладка: men (мужские) / women (женские) / kids (детские)
//   days    — дни, например 'ПН-СР-ПТ' или 'ВТ-ЧТ-СБ' (по ним занятия делятся на блоки)
//   time    — время; несколько — через запятую: '09:00, 10:30'. Порядок неважен — сайт сортирует сам.
const schedule = [
  { id: 1, section: 'men', days: 'ПН-СР-ПТ', time: '10:00', title: 'МИКС ФАЙТ', trainer: 'Баланов Тилек' },
  { id: 2, section: 'men', days: 'ПН-СР-ПТ', time: '20:30', title: 'МИКС ФАЙТ', trainer: 'Баланов Тилек' },
  { id: 3, section: 'men', days: 'ПН-СР-ПТ', time: '19:00', title: 'ГРЭППЛИНГ', trainer: 'Слесаренко Евгений' },
  { id: 4, section: 'men', days: 'ПН-СР-ПТ', time: '20:00', title: 'ГРЭППЛИНГ', trainer: 'Слесаренко Евгений' },
  { id: 5, section: 'men', days: 'ПН-СР-ПТ', time: '20:30', title: 'БОКС', trainer: 'Ооматбек Элчоро уулу' },
  { id: 6, section: 'men', days: 'ВТ-ЧТ-СБ', time: '09:00', title: 'БОКС', trainer: 'Тураев Муса' },
  { id: 7, section: 'men', days: 'ВТ-ЧТ-СБ', time: '18:30', title: 'БОКС', trainer: 'Тураев Муса' },
  { id: 8, section: 'men', days: 'ВТ-ЧТ-СБ', time: '20:00', title: 'БОКС', trainer: 'Тураев Муса' },
  { id: 9, section: 'women', days: 'ПН-СР-ПТ', time: '08:00', title: 'ABC SPINE', trainer: 'Раимжанова Замира' },
  { id: 10, section: 'women', days: 'ПН-СР-ПТ', time: '17:30', title: 'ТАЙСКИЙ БОКС', trainer: 'Бапанов Тилек' },
  { id: 11, section: 'women', days: 'ПН-СР-ПТ', time: '09:00, 10:30, 12:00', title: 'FULL BODY', trainer: 'Раимжанова Замира' },
  { id: 12, section: 'women', days: 'ВТ-ЧТ-СБ', time: '19:00', title: 'FULL BODY', trainer: 'Уланова Эленора' },
  { id: 13, section: 'kids', days: 'ПН-СР-ПТ', time: '09:00', title: 'ТАЙСКИЙ БОКС', trainer: 'Бапанов Тилек' },
  { id: 14, section: 'kids', days: 'ПН-СР-ПТ', time: '19:00', title: 'ТАЙСКИЙ БОКС', trainer: 'Бапанов Тилек' },
  { id: 15, section: 'kids', days: 'ВТ-ЧТ-СБ', time: '07:00, 17:00', title: 'КИКБОКСИНГ', trainer: 'Жанбулат Амантаев' },
  { id: 16, section: 'kids', days: 'ВТ-ЧТ-СБ', time: '09:00, 18:30, 20:00', title: 'БОКС', trainer: 'Тураев Муса' },
  { id: 17, section: 'kids', days: 'ВТ-ЧТ-СБ', time: '09:00, 17:30, 19:00', title: 'ГРЕКО-РИМСКАЯ БОРЬБА', trainer: 'Аскербеков Бекбоо' },
  { id: 18, section: 'kids', days: 'ВТ-ЧТ-СБ', time: '18:00', title: 'ТХЕКВОНДО', trainer: 'Мукашев Кутман' },
];

export const tabs = [
  { id: 'men', label: 'МУЖСКИЕ СЕКЦИИ' },
  { id: 'women', label: 'ЖЕНСКИЕ СЕКЦИИ' },
  { id: 'kids', label: 'ДЕТСКОЕ И ПОДРОСТКОВОЕ НАПРАВЛЕНИЕ' },
];

// Готовые варианты для админ-панели (можно вписать и свой)
export const DAY_OPTIONS = ['ПН-СР-ПТ', 'ВТ-ЧТ-СБ', 'ВТ-ЧТ', 'СБ'];

export default schedule;
