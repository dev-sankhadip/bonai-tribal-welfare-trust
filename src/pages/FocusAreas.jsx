import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { focusAreas } from '../data/content.js';
import { PageIntro } from '../components/PageLayout.jsx';

export default function FocusAreas() {
  return (
    <>
      <PageIntro
        eyebrow="What matters to us"
        title={<>The foundations<br />for <em>flourishing.</em></>}
        description="These charitable objects and initial priorities are drawn from the supplied Trust Deed. They describe intended areas of work, not programmes already delivered."
        compact
      />
      <section className="focus-directory section-pad">
        <div className="container">
          <div className="focus-directory__heading">
            <p className="eyebrow">The Trust Deed at a glance</p>
            <p>{focusAreas.length} areas of charitable focus</p>
          </div>
          <ol className="focus-directory__list">
            {focusAreas.map((area) => (
              <li className="focus-directory__item" key={area.number}>
                <span className="focus-directory__number">{area.number}</span>
                <div>
                  <h2>{area.title}</h2>
                  <p>{area.description}</p>
                </div>
                <ArrowRight className="focus-directory__arrow" size={20} aria-hidden="true" />
              </li>
            ))}
          </ol>
          <div className="focus-directory__footer">
            <p>These are deed objectives, not a record of programmes delivered or outcomes achieved.</p>
            <Link className="text-link" to="/contact">
              Ask a question <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
