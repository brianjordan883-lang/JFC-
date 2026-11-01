import Modal from './Modal';
import './TrainerModal.css';
import { useTranslation } from '../i18n/I18nContext';

export default function TrainerModal({ trainer, isOpen, onClose, onBook }) {
  const { t, tr } = useTranslation();
  if (!trainer) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} className="trainer-modal">
      <div className="trainer-modal-photo">
        <img src={trainer.photo} alt={trainer.name} />
      </div>
      <h3 className="trainer-modal-name">{trainer.name}</h3>
      <p className="trainer-modal-direction">{tr(trainer.direction)}</p>

      <div className="trainer-modal-block">
        <span>{t('trainers.experience')}</span>
        <p>{tr(trainer.experience)}</p>
      </div>
      <div className="trainer-modal-block">
        <span>{t('trainers.achievements')}</span>
        <p>{tr(trainer.achievements)}</p>
      </div>
      <div className="trainer-modal-block">
        <span>{t('trainers.about')}</span>
        <p>{tr(trainer.bio)}</p>
      </div>

      <button
        className="btn btn-primary trainer-modal-btn"
        onClick={() => onBook(trainer)}
      >
        {t('trainers.book')}
      </button>
    </Modal>
  );
}
