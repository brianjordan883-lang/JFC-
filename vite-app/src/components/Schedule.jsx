import { useState } from 'react';
import defaultSchedule, { tabs, DAY_OPTIONS } from '../data/schedule';
import useApi from '../api/useApi';
import { SECTIONS } from '../config/site';
import { useTranslation } from '../i18n/I18nContext';
import './Schedule.css';

// Подписи из data/schedule.js → ключи перевода (days.*, dir.*). Чего нет в списке — показываем как есть.
const DAY_KEYS = { 'ПН-СР-ПТ': 'mwf', 'ВТ-ЧТ-СБ': 'tts', 'ВТ-ЧТ': 'tt', 'СБ': 'sat' };
const DIR_KEYS = {
  'МИКС ФАЙТ': 'mixfight', 'ГРЭППЛИНГ': 'grappling', 'БОКС': 'box', 'ТАЙСКИЙ БОКС': 'thai', 'ABC SPINE': 'abc',
  'FULL BODY': 'fullbody', 'КИКБОКСИНГ': 'kickboxing', 'ГРЕКО-РИМСКАЯ БОРЬБА': 'greco', 'ТХЭКВОНДО': 'taekwondo',
  'ТХЕКВОНДО': 'taekwondo',
};

// '09:00,10:30' или '19:00,ВТ-ЧТ' → минуты от первого времени, чтобы сортировать по порядку
const toMinutes = (time) => {
  const match = /(\d{1,2}):(\d{2})/.exec(time);
  return match ? Number(match[1]) * 60 + Number(match[2]) : Infinity;
};
const byTime = (a, b) => toMinutes(a.time) - toMinutes(b.time);
const sorted = (items) => [...items].sort(byTime);

// '09:00, 10:30, 12:00' → times: ['09:00','10:30','12:00']; '19:00,ВТ-ЧТ' → times: ['19:00'], days: 'ВТ-ЧТ'
// Разделитель — запятая, точка с запятой, пробел или точка между временами ('07:00.17:00').
const parseTime = (value) => {
  const parts = String(value).split(/[,;]|\s+|\.(?=\d)/).map((p) => p.trim()).filter(Boolean);
  return {
    times: parts.filter((p) => /^\d{1,2}:\d{2}$/.test(p)),
    days: parts.filter((p) => !/^\d{1,2}:\d{2}$/.test(p)).join(' '),
  };
};

// Плоский список занятий → блоки по дням: [{ label: 'ПН-СР-ПТ', items: [...] }, ...]
// Сначала стандартные дни (ПН-СР-ПТ, ВТ-ЧТ-СБ…), потом свои — в порядке появления.
const groupByDays = (rows) => {
  const groups = new Map();
  rows.forEach((row) => {
    const label = String(row.days ?? '').trim() || '—';
    if (!groups.has(label)) groups.set(label, []);
    groups.get(label).push(row);
  });
  const rank = (label) => (DAY_OPTIONS.includes(label) ? DAY_OPTIONS.indexOf(label) : DAY_OPTIONS.length);
  return [...groups.entries()]
    .map(([label, items]) => ({ label, items }))
    .sort((a, b) => rank(a.label) - rank(b.label));
};

export default function Schedule({ onBook }) {
  const { t } = useTranslation();
  const day = (label) => (DAY_KEYS[label.trim()] ? t(`days.${DAY_KEYS[label.trim()]}`) : label);
  const dir = (title) => (DIR_KEYS[title.trim()] ? t(`dir.${DIR_KEYS[title.trim()]}`) : title);
  const [activeTab, setActiveTab] = useState('men');
  // Занятия из админ-панели. Если база ещё пустая или недоступна — из src/data/schedule.js.
  const { data, error } = useApi('schedule');
  const rows = data?.length ? data : data || error ? defaultSchedule : [];
  const groups = groupByDays(rows.filter((row) => row.section === activeTab));

  const renderRow = (slot, groupLabel) => {
    const { times, days } = parseTime(slot.time);
    const timeText = `${times.join(', ')}${days ? ` (${day(days)})` : ''}`;
    return (
    <div key={slot.id} className="schedule-row">
      <div className="schedule-time">
        <div className={`schedule-times ${times.length > 1 ? 'schedule-times--many' : ''}`}>
          {times.map((time) => <span key={time}>{time}</span>)}
        </div>
        {days && <span className="schedule-days">{day(days)}</span>}
      </div>
      <div className="schedule-info">
        <span className="schedule-title">{dir(slot.title)}</span>
        <span className="schedule-trainer">{slot.trainer}</span>
      </div>
      <button
        type="button"
        className="btn btn-primary btn-sm"
        onClick={() =>
          onBook({
            direction: dir(slot.title),
            trainer: slot.trainer,
            time: `${groupLabel ? day(groupLabel) : t(`schedule.tabs.${activeTab}`)}, ${timeText}`,
          })
        }
      >
        {t('schedule.book')}
      </button>
    </div>
    );
  };

  return (
    <section id={SECTIONS.schedule} className="section schedule">
      <div className="schedule-side-bar"></div>
      <div className="container">
        <p className="section-tag">{t('schedule.tag')}</p>
        <h2 className="section-title">{t('schedule.title')}</h2>

        <div className="schedule-tabs">
          {tabs.map((tab) => (
            <button
              type="button"
              key={tab.id}
              className={`schedule-tab ${activeTab === tab.id ? 'schedule-tab-active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {t(`schedule.tabs.${tab.id}`)}
            </button>
          ))}
        </div>

        {groups.map((group) => (
          <div key={`${activeTab}-${group.label}`} className="schedule-group">
            <h3 className="schedule-group-title">{day(group.label)}</h3>
            <div className="schedule-list">
              {sorted(group.items).map((slot) => renderRow(slot, group.label))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
