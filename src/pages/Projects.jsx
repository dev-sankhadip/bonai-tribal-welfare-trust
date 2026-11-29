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
        description="The supplied deed names initial development priorities. Details of active projects, activities or results have not been provided."
      />
      <section className="projects-page section-pad">
        <div className="container">
          <div className="projects-note">
            <span className="projects-note__mark"><ArrowUpRight size={19} /></span>
            <p>
              <strong>The deed names these initial development priorities; they are not confirmed or completed projects.</strong>
              <br />The document provides no implementation details, dates, budgets or results.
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
