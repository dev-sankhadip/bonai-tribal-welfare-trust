import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { initialPriorities } from '../data/content.js';
import { PageIntro } from '../components/PageLayout.jsx';

export default function Projects() {
  return (
    <>
      <PageIntro
        eyebrow="Our work"
        title={<>Local ideas.<br /><em>Shared progress.</em></>}
        description="Ten initial development priorities named in the Trust Deed."
      />
      <section className="projects-page section-pad">
        <div className="container">
          <div className="projects-note">
            <p>
              <strong>These are stated priorities, not a record of active or completed projects.</strong>
            </p>
          </div>
          <ol className="priority-grid">
            {initialPriorities.map((priority, index) => (
              <li className="priority-card" key={priority}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{priority}</p>
              </li>
            ))}
          </ol>
          <div className="projects-page__footer">
            <p>Have a question about our work or want to learn more?</p>
            <Link className="button" to="/contact">Get in touch <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
