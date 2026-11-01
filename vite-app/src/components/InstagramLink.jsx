import './InstagramLink.css';

export default function InstagramLink({ handle = 'jfc.gym', href }) {
  return (
    <a
      className="ig-link"
      href={href || `https://instagram.com/${handle}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg
        className="ig-link__icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
      </svg>
      <span className="ig-link__text">@{handle}</span>
    </a>
  );
}
