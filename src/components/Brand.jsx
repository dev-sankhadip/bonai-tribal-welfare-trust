import { Link } from 'react-router-dom';
import { site } from '../data/site.js';

export default function Brand({ footer = false }) {
  return (
    <Link
      className={`brand${footer ? ' brand--footer' : ''}`}
      to="/"
      aria-label={`${site.name} home`}
    >
      <img
        className="brand__logo"
        src="/bonai-trust-logo.jpg"
        alt={`${site.name} emblem`}
        decoding="async"
      />
      <span className="brand__name">
        <strong>Bonai Tribal Welfare</strong>
        <small>&amp; Development Trust</small>
      </span>
    </Link>
  );
}
