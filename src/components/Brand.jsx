import { Link } from 'react-router-dom';

export default function Brand({ footer = false }) {
  return (
    <Link
      className={`brand${footer ? ' brand--footer' : ''}`}
      to="/"
      aria-label="Bonai Tribal Welfare & Development Trust home"
    >
      <img
        className="brand__logo"
        src="/bonai-trust-logo.jpg"
        alt="Bonai Tribal Welfare & Development Trust emblem"
        decoding="async"
      />
      <span className="brand__name">
        <strong>Bonai Trust</strong>
        <small>Tribal Welfare &amp; Development</small>
      </span>
    </Link>
  );
}
