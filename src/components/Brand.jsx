import { Link } from 'react-router-dom';
import brandMark from '../assets/bonai-mark.svg';

export default function Brand({ footer = false }) {
  return (
    <Link
      className={`brand${footer ? ' brand--footer' : ''}`}
      to="/"
      aria-label="Bonai Tribal Welfare Development Trust home"
    >
      <img className="brand__mark" src={brandMark} alt="" aria-hidden="true" />
      <span className="brand__name">
        <strong>Bonai Trust</strong>
        <small>Tribal Welfare Development</small>
      </span>
    </Link>
  );
}
