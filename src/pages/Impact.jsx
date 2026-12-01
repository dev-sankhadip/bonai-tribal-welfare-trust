import { ArrowRight, Compass, MessageCircle, Scale } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Eyebrow, PageIntro } from '../components/PageLayout.jsx';

const principles = [
  {
    icon: <MessageCircle aria-hidden="true" />,
    title: 'Plan with communities',
    text: 'The deed calls for community participation in planning, implementation and evaluation.',
  },
  {
    icon: <Compass aria-hidden="true" />,
    title: 'Monitor and evaluate',
    text: 'Programme plans may include timelines, responsible people, monitoring mechanisms and outcome review.',
  },
  {
    icon: <Scale aria-hidden="true" />,
    title: 'Learn and improve',
    text: 'The deed provides for modifying or discontinuing programmes that are ineffective or impractical.',
  },
];

export default function Impact() {
  return (
    <>
      <PageIntro
        eyebrow="Learning & accountability"
        title={<>Impact is more than<br /><em>a number.</em></>}
        description="How the Trust Deed describes programme review, learning and accountability."
      />
      <section className="impact-statement">
        <div className="container impact-statement__inner">
          <span className="impact-statement__eyebrow">A commitment to transparency</span>
          <p>
            No programme results or impact figures were provided for this website. Future updates
            should be based on documented evidence.
          </p>
          <span className="impact-statement__seal">HONESTY<br />OVER HYPE</span>
        </div>
      </section>
      <section className="impact-principles section-pad">
        <div className="container">
          <div className="section-heading">
            <div>
              <Eyebrow>Programme management provisions</Eyebrow>
              <h2>Evidence with<br />people at its heart.</h2>
            </div>
            <p>The deed sets out a process for reviewing programmes and adapting them; future public updates should be based on documented evidence.</p>
          </div>
          <div className="impact-principles__grid">
            {principles.map((item, index) => (
              <article className="impact-principle" key={item.title}>
                <span className="impact-principle__count">0{index + 1}</span>
                <span className="impact-principle__icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <Link className="text-link impact-contact" to="/contact">
            Ask us about our approach <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
