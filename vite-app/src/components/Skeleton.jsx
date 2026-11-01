import './Skeleton.css';

// Мерцающая заглушка вместо спиннера
export default function Skeleton({ width = '100%', height = 16, className = '' }) {
  return <div className={`skeleton ${className}`.trim()} style={{ width, height }} aria-hidden="true" />;
}
