import {
  ArrowRight,
  BookOpen,
  HeartPulse,
  Sprout,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Eyebrow, PageIntro } from "../components/PageLayout.jsx";
import TrusteePortrait from "../components/TrusteePortrait.jsx";
import {
  beneficiaryGroups,
  developmentCycle,
  firstTrustees,
  focusAreas,
  governanceCommitments,
} from "../data/content.js";
import { site } from "../data/site.js";

const objectIcons = [BookOpen, Sprout, HeartPulse, UsersRound];

export default function About() {
  return (
    <>
      <PageIntro
        eyebrow="Who we are"
        title={
          <>
            A charitable purpose
            <br />
            <em>rooted in Bonai.</em>
          </>
        }
        description="The supplied Trust Deed describes charitable objects spanning education, healthcare, livelihoods, tribal and rural development, heritage and environmental protection."
      />
      <section className="about-story section-pad">
        <div className="container about-story__grid">
          <div className="about-story__image">
            <img
              src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1400&q=85"
              alt="People gathering and connecting as a community"
              loading="lazy"
              decoding="async"
            />
            <span>Stronger futures begin together.</span>
          </div>
          <div className="about-story__copy">
            <Eyebrow>Our story</Eyebrow>
            <h2>Empowering communities. Preserving heritage.</h2>
            <p>
              The Trust Deed describes a public charitable purpose that includes
              education, poverty relief, healthcare, tribal and rural
              development, livelihood promotion, women and youth empowerment,
              environmental protection, and cultural heritage.
            </p>
            <p>
              It names Bonai Village, Sabang, Paschim Medinipur, Paschinbanga,
              as the initial area of operation. These are stated objects and
              priorities, not a report of programmes delivered or outcomes
              achieved.
            </p>
            <Link className="text-link" to="/focus-areas">
              Explore the charitable objects{" "}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <section className="beneficiaries-section section-pad">
        <div className="container beneficiaries-grid">
          <div>
            <Eyebrow>Who the deed names</Eyebrow>
            <h2>
              For the public good,
              <br />
              <em>with particular care.</em>
            </h2>
            <p>
              The deed describes the public at large as beneficiaries, with
              particular emphasis on communities and people who may face social
              or economic disadvantage.
            </p>
          </div>
          <ul className="beneficiary-list">
            {beneficiaryGroups.map((group) => (
              <li key={group}>{group}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="approach-section">
        <div className="container">
          <Eyebrow light>A development approach described in the deed</Eyebrow>
          <div className="approach-section__intro">
            <h2>Identify. Consult. Improve.</h2>
            <p>
              The document describes a community-centred, need-based and
              sustainable approach, intended to support empowerment rather than
              permanent dependence on assistance.
            </p>
          </div>
          <ol className="development-cycle">
            {developmentCycle.map((step, index) => (
              <li key={step}>
                <span>0{index + 1}</span>
                <strong>{step}</strong>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="values-section section-pad">
        <div className="container">
          <div className="values-heading">
            <Eyebrow>Objects named in the Trust Deed</Eyebrow>
            <h2>
              Education, wellbeing
              <br />
              and opportunity.
            </h2>
          </div>
          <div className="values-grid">
            {focusAreas.slice(0, 4).map((area, index) => {
              const Icon = objectIcons[index];
              return (
                <article className="value-card" key={area.number}>
                  <span className="value-card__index">{area.number}</span>
                  <span className="value-card__icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="governance-section section-pad">
        <div className="container">
          <div className="section-heading">
            <div>
              <Eyebrow>Governance provisions in the document</Eyebrow>
              <h2>
                Care, oversight
                <br />
                and accountability.
              </h2>
            </div>
            <p>
              These are provisions described in the supplied Trust Deed, not
              independent confirmation of their current implementation or
              approval status.
            </p>
          </div>
          <div className="governance-grid">
            {governanceCommitments.map((item, index) => (
              <article className="governance-card" key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="trustees-section section-pad">
        <div className="container">
          <div className="section-heading">
            <div>
              <Eyebrow>People named in the document</Eyebrow>
              <h2>
                First trustees
                <br />
                and office-bearers.
              </h2>
            </div>
            <p>
              Names and roles are transcribed from the supplied Trust Deed.
              Personal and family addresses are not displayed. All 11 trustee
              cards feature portraits provided for publication.
            </p>
          </div>
          <ul className="trustees-grid">
            {firstTrustees.map((trustee) => (
              <li className="trustee-card" key={trustee.name}>
                <TrusteePortrait name={trustee.name} src={trustee.portrait} />
                <div className="trustee-card__details">
                  <strong>{trustee.name}</strong>
                  <span>{trustee.role}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="about-note">
        <div className="container about-note__inner">
          <span>GUIDING PRINCIPLE</span>
          <p>{site.guidingPrinciple}</p>
          <span>BONAI · WEST BENGAL, INDIA</span>
        </div>
      </section>
    </>
  );
}
