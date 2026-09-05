// Единый плейсхолдер для мест, где ожидается фото, но файла ещё нет —
// иконка вместо голого текста в сером боксе. Как только появится
// настоящий src, компонент отдаёт <img> вместо себя (см. использование).
export default function PlaceholderPhoto({ label, className = '' }) {
  return (
    <div className={`placeholder-photo ${className}`} title={label || undefined}>
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="4" y="8" width="40" height="32" rx="3" stroke="currentColor" strokeWidth="2" />
        <circle cx="16" cy="18" r="3.5" stroke="currentColor" strokeWidth="2" />
        <path
          d="M6 33L17 23C17.7 22.3 18.8 22.3 19.5 23L28 31.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M25 33L33 25C33.7 24.3 34.8 24.3 35.5 25L42 31.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      {label && <span className="placeholder-photo__label">{label}</span>}
    </div>
  );
}
