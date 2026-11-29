import { useState } from 'react';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Eyebrow, PageIntro } from '../components/PageLayout.jsx';
import { site } from '../data/site.js';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <>
      <PageIntro
        eyebrow="We would like to hear from you"
        title={<>Every good thing<br />begins with <em>hello.</em></>}
        description="Have a question, an idea or simply want to learn more? Use the form or find out how to connect with the Trust."
      />
      <section className="contact-section section-pad">
        <div className="container contact-grid">
          <div className="contact-details">
            <Eyebrow>Get in touch</Eyebrow>
            <h2>Let’s start<br />a conversation.</h2>
            <p>
              We welcome questions and thoughtful enquiries. Reach the Trust by phone, email or post.
            </p>
            <div className="contact-detail">
              <span><MapPin size={19} aria-hidden="true" /></span>
              <div>
                <strong>Postal address</strong>
                <p>
                  Vill &amp; P.O. {site.address.village}, P.S. {site.address.policeStation}<br />
                  Via {site.address.via}, Dist. {site.address.district}<br />
                  {site.address.state}, {site.address.country}, PIN {site.address.postalCode}
                </p>
              </div>
            </div>
            <div className="contact-detail">
              <span><Mail size={19} aria-hidden="true" /></span>
              <div>
                <strong>Email</strong>
                <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              </div>
            </div>
            <div className="contact-detail">
              <span><Phone size={19} aria-hidden="true" /></span>
              <div>
                <strong>Phone</strong>
                {site.contact.phones.map((phone) => (
                  <a key={phone} href={`tel:+91${phone}`}>{phone}</a>
                ))}
              </div>
            </div>
            <Link to="/get-involved" className="text-link">
              Other ways to connect <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="contact-form-wrap">
            <h3>Send a message</h3>
            <p className="contact-form-intro">All fields are required.</p>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="contact-name">Your name</label>
                <input id="contact-name" name="name" autoComplete="name" required maxLength={100} />
              </div>
              <div className="form-field">
                <label htmlFor="contact-email">Email address</label>
                <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} />
              </div>
              <div className="form-field">
                <label htmlFor="contact-subject">What is this about?</label>
                <select id="contact-subject" name="subject" required defaultValue="">
                  <option value="" disabled>Select a topic</option>
                  <option value="general">General enquiry</option>
                  <option value="partnership">Partnership</option>
                  <option value="community">Community question</option>
                  <option value="other">Something else</option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="contact-message">Your message</label>
                <textarea id="contact-message" name="message" rows="5" required minLength={10} maxLength={2000} />
                <span className="field-hint">At least 10 characters, up to 2,000.</span>
              </div>
              <button className="button contact-submit" type="submit">
                Check message <ArrowUpRight size={17} aria-hidden="true" />
              </button>
              <p className="form-notice" role="note">
                This form is a preview and is not connected to an inbox. Please do not include sensitive information.
              </p>
              {submitted && (
                <p className="form-status" role="status">
                  Your details passed validation, but this form is not connected and no message was sent.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
