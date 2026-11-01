import { useEffect, useState } from 'react';
import useApi from '../api/useApi';
import defaultGallery from '../data/gallery';
import useReveal from '../utils/useReveal';
import { SECTIONS } from '../config/site';
import { useTranslation } from '../i18n/I18nContext';
import './GymGallery.css';

// Сколько колонок на компьютере: 1–3 фото — столько же колонок, 4 — сетка 2×2, больше — по 3 в ряд.
// Так ряд всегда заполнен целиком, сколько бы фото ни было в data/gallery.js.
const columnsFor = (count) => (count === 4 ? 2 : Math.min(Math.max(count, 1), 3));

export default function GymGallery() {
  const { t, tr } = useTranslation();
  const [lightbox, setLightbox] = useState(null);
  const [ref, visible] = useReveal();
  // Фото из админ-панели. Если база ещё пустая или недоступна — показываем фото из src/data/gallery.js.
  const { data, error } = useApi('gallery');
  const gallery = data?.length ? data : data || error ? defaultGallery : [];

  useEffect(() => {
    if (!lightbox) return undefined;
    const onKey = (e) => e.key === 'Escape' && setLightbox(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  return (
    <section id={SECTIONS.gallery} className="section gym-gallery">
      <div className="container">
        <div className="gallery-header">
          <p className="section-tag">{t('gallery.tag')}</p>
          <h2 className="section-title">{t('gallery.title')}</h2>
        </div>

        <div
          ref={ref}
          className={`gallery-grid reveal ${visible ? 'is-visible' : ''}`}
          style={{ '--gallery-cols': columnsFor(gallery.length) }}
        >
          {gallery.map((item) => (
            <button
              type="button"
              key={item.id}
              className="gallery-item"
              onClick={() => setLightbox(item)}
              aria-label={tr(item.title)}
            >
              <img src={item.image} alt={tr(item.title)} loading="lazy" />
              <span>{tr(item.title)}</span>
            </button>
          ))}
        </div>
      </div>

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)} role="dialog" aria-label={tr(lightbox.title)}>
          <img src={lightbox.image} alt={tr(lightbox.title)} />
          <button type="button" className="lightbox-close" onClick={() => setLightbox(null)} aria-label={t('common.close')}>
            ✕
          </button>
        </div>
      )}
    </section>
  );
}
