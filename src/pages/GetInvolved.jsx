import { ArrowRight, HandHeart, MessageCircle, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Eyebrow, PageIntro } from '../components/PageLayout.jsx';

const ways = [
  {
    icon: <MessageCircle aria-hidden="true" />,
    number: '01',
    title: 'Participate in planning',
    description: 'The deed encourages community participation in planning, implementation and evaluation.',
    action: 'Contact the Trust',
    to: '/contact',
  },
  {
    icon: <HandHeart aria-hidden="true" />,
    number: '02',
    title: 'Volunteer and local groups',
    description: 'The deed allows advisory, volunteer, youth and women’s groups to be formed. No active sign-up is listed here.',
    action: 'Get in touch',
    to: '/contact',
  },
  {
    icon: <Share2 aria-hidden="true" />,
    number: '03',
    title: 'Explore collaboration',
    description: 'The deed allows collaboration with public institutions, schools, hospitals and charitable organisations; no current partnerships are listed.',
    action: 'Start a conversation',
    to: '/contact',
  },
];

export default function GetInvolved() {
  return (
    <>
      <PageIntro
        eyebrow="Be part of the conversation"
        title={<>There is room<br />for <em>all of us.</em></>}
        description="The Trust Deed encourages community participation, volunteerism and lawful collaboration. Contact the Trust to ask about current opportunities."
      />
      <section className="involved-section section-pad">
        <div className="container">
          <div className="involved-heading">
            <Eyebrow>Ways to connect</Eyebrow>
            <h2>Start where you are.</h2>
            <p>These are participation pathways described in the deed, not a claim that groups or programmes are currently active.</p>
          </div>
          <div className="involved-grid">
            {ways.map((way) => (
              <article className="involved-card" key={way.number}>
                <span className="involved-card__number">{way.number}</span>
                <span className="involved-card__icon">{way.icon}</span>
                <h3>{way.title}</h3>
                <p>{way.description}</p>
                <Link className="text-link" to={way.to}>{way.action} <ArrowRight size={16} /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="involved-note">
        <div className="container involved-note__inner">
          <div>
            <Eyebrow light>A note on giving</Eyebrow>
            <h2>Stay connected<br />to what is real.</h2>
          </div>
          <p>
            The deed permits lawful donations and grants, but this website does not collect donations.
            No payment details or donor tax-approval information were supplied, so none are advertised here.
          </p>
        </div>
      </section>
    </>
  );
}
