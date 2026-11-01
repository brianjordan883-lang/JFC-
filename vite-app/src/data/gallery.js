// Фото раздела «Наш зал». Подпись — на трёх языках (ru / ky / en).
// Как добавить фото:
//   1) положите файл в src/assets/gallery/ (лучше .webp или .jpg до ~300 КБ);
//   2) добавьте строку import ниже;
//   3) добавьте объект в массив gallery.
// Сетка сама подстроится: 3 фото — в один ряд, 4 — 2×2, 6 — два ряда по 3.
import CagePhoto from '../assets/gallery/image_8f1cc31f.webp';
import RunningPhoto from '../assets/gallery/image_19483bf0.webp';

const gallery = [
  { id: 1, title: { ru: 'MMA КЛЕТКА', ky: 'MMA КЛЕТКАСЫ', en: 'MMA CAGE' }, image: CagePhoto },
  { id: 2, title: { ru: 'БЕГОВЫЕ ДОРОЖКИ', ky: 'ЧУРКОО ЖОЛДОРУ', en: 'TREADMILLS' }, image: RunningPhoto },
];

export default gallery;
