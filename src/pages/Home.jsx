import { ArrowDown, ArrowRight, ArrowUpRight, Sprout } from 'lucide-react';
import { Link } from 'react-router-dom';
import { bengaliThought, focusAreas, initialPriorities } from '../data/content.js';
import { site } from '../data/site.js';
import { Eyebrow, SectionHeading } from '../components/PageLayout.jsx';

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <img
          className="home-hero__image"
          src="https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=2400&q=88"
          alt="A forested landscape at sunrise"
        />
        <div className="home-hero__veil" />
        <div className="container home-hero__content">
          <Eyebrow light>Rooted in Bonai · Paschinbanga, India</Eyebrow>
          <h1>A future that grows<br />from <em>within.</em></h1>
          <p>
            We believe lasting change begins when communities lead the way. Together, we can create
            more inclusive, resilient futures.
          </p>
          <div className="hero-actions">
            <Link className="button button--light" to="/about">
              Discover our approach <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link className="hero-text-link" to="/focus-areas">
              Explore our focus <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="home-hero__seal">
          <img
            src="/bonai-trust-logo.jpg"
            alt="Bonai Tribal Welfare & Development Trust emblem"
            decoding="async"
          />
        </div>
        <div className="home-hero__bottom">
          <span>COMMUNITY · DIGNITY · POSSIBILITY</span>
          <a href="#our-approach"><ArrowDown size={17} aria-hidden="true" /> Scroll to explore</a>
        </div>
        <div className="hero-index" aria-hidden="true">01 / 04</div>
      </section>

      <section className="intro-section section-pad" id="our-approach">
        <div className="container intro-grid">
          <div className="intro-aside">
            <span className="intro-aside__line" />
            <span>OUR BELIEF</span>
            <Sprout size={24} strokeWidth={1.3} aria-hidden="true" />
          </div>
          <div className="intro-copy">
            <Eyebrow>A community-first approach</Eyebrow>
            <h2>Progress is strongest when it is <em>shaped together.</em></h2>
            <div className="intro-copy__bottom">
              <p>
                Bonai Tribal Welfare & Development Trust is committed to working alongside people and
                communities in Bonai. We listen first, respect local knowledge and believe every
                person deserves the chance to shape their own future.
              </p>
              <Link className="text-link" to="/about">
                More about us <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="focus-section section-pad">
        <div className="container">
          <SectionHeading
            eyebrow="Where we focus"
            title="A whole-community view"
            description="The Trust Deed lists these as charitable objectives and initial priorities, not as completed programmes."
            linkTo="/focus-areas"
            linkLabel="All focus areas"
          />
          <div className="focus-grid">
            {focusAreas.slice(0, 3).map((area) => (
              <article className="focus-card" key={area.number}>
                <Link to="/focus-areas" className="focus-card__image">
                  <img src={area.image} alt={area.alt} loading="lazy" decoding="async" />
                  <span>{area.number}</span>
                </Link>
                <div className="focus-card__copy">
                  <h3><Link to="/focus-areas">{area.title}</Link></h3>
                  <p>{area.description}</p>
                  <Link to="/focus-areas" className="icon-link" aria-label={`Learn about ${area.title}`}>
                    <ArrowUpRight size={18} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="quote-band">
        <div className="container quote-band__inner">
          <span className="quote-mark" aria-hidden="true">“</span>
          <blockquote lang="bn" className="bengali-thought">
            {bengaliThought.line}
          </blockquote>
          <p lang="bn">{bengaliThought.author} · {bengaliThought.source}</p>
          <div className="quote-band__principle">
            <span>{site.guidingPrinciple}</span>
            <small>Guiding principle · Trust Deed</small>
          </div>
        </div>
      </section>

      <section className="projects-section section-pad">
        <div className="container">
          <SectionHeading
            eyebrow="Our work"
            title="Initial development priorities"
            description="The deed lists ten initial priorities. They are objectives for consideration, not active projects or completed work."
            linkTo="/projects"
            linkLabel="See all ten"
          />
          <ol className="home-priority-preview">
            {initialPriorities.slice(0, 3).map((priority, index) => (
              <li key={priority}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{priority}</strong>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="home-cta">
        <div className="container home-cta__inner">
          <div>
            <Eyebrow light>Begin with a conversation</Eyebrow>
            <h2>Good work starts<br />with listening.</h2>
          </div>
          <div className="home-cta__action">
            <p>Interested in learning more, sharing an idea or finding a way to contribute?</p>
            <Link className="button button--light" to="/get-involved">
              Find a way to connect <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
