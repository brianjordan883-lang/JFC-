import { useState } from 'react';
import useApi from '../api/useApi';
import { useTranslation } from '../i18n/I18nContext';
import TrainerModal from './TrainerModal';
import defaultTrainers from '../data/trainers';
import useReveal from '../utils/useReveal';
import { SECTIONS } from '../config/site';
import './Trainers.css';

function TrainerCard({ trainer, onOpen }) {
  const [ref, visible] = useReveal();
  const { t, tr } = useTranslation();
  return (
    <div ref={ref} className={`trainer-card reveal ${visible ? 'is-visible' : ''}`}>
      <div className="trainer-card-photo">
        <img src={trainer.photo} alt={trainer.name} loading="lazy" />
      </div>
      <div className="trainer-card-info">
        <h3>{trainer.name}</h3>
        <p>{tr(trainer.direction)}</p>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => onOpen(trainer)}>
          {t('trainers.more')}
        </button>
      </div>
    </div>
  );
}

export default function Trainers({ onBook }) {
  const [selected, setSelected] = useState(null);
  const { t, tr } = useTranslation();
  // Тренеры из админ-панели. Если база ещё пустая или недоступна — показываем тренеров из src/data/trainers.js,
  // чтобы раздел на сайте никогда не был пустым.
  const { data, error } = useApi('trainers');
  const trainers = data?.length ? data : data || error ? defaultTrainers : [];

  return (
    <section id={SECTIONS.trainers} className="section trainers">
      <div className="container">
        <p className="section-tag">{t('trainers.tag')}</p>
        <h2 className="section-title">{t('trainers.title')}</h2>

        <div className="trainers-grid">
          {trainers.map((trainer) => (
            <TrainerCard key={trainer.id} trainer={trainer} onOpen={setSelected} />
          ))}
        </div>
      </div>

      <TrainerModal
        trainer={selected}
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        onBook={(trainer) => {
          setSelected(null);
          onBook({ direction: tr(trainer.direction), trainer: trainer.name });
        }}
      />
    </section>
  );
}
