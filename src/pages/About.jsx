import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Eyebrow, PageIntro } from "../components/PageLayout.jsx";
import TrusteePortrait from "../components/TrusteePortrait.jsx";
import {
  beneficiaryGroups,
  developmentCycle,
  firstTrustees,
  governanceCommitments,
} from "../data/content.js";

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
        description="The Trust Deed sets out a charitable purpose for Bonai, with Bonai Village, Sabang named as its initial area of operation."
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
            <h2>Purpose, place and public benefit.</h2>
            <p>
              The deed describes charitable objectives for the public benefit,
              including education, health, livelihoods, culture and the
              environment. These are stated aims, not a report of programmes
              delivered or outcomes achieved.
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
    </>
  );
}
