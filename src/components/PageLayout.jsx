import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Eyebrow({ children, light = false }) {
  return <p className={`eyebrow${light ? ' eyebrow--light' : ''}`}>{children}</p>;
}

export function PageIntro({ eyebrow, title, description, compact = false }) {
  return (
    <section className={`page-intro${compact ? ' page-intro--compact' : ''}`}>
      <div className="container page-intro__inner">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, description, linkTo, linkLabel }) {
  return (
    <div className="section-heading">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {linkTo && (
        <Link className="text-link section-heading__link" to={linkTo}>
          {linkLabel} <ArrowRight size={17} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

