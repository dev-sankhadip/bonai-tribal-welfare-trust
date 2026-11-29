import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { navigation, site } from '../data/site.js';
import Brand from './Brand.jsx';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-intro">
          <Brand footer />
          <p>Working alongside communities for a future rooted in dignity, opportunity and belonging.</p>
          <span className="footer-note">Photography on this site is illustrative stock imagery.</span>
        </div>
        <div className="footer-links">
          <h2>Explore</h2>
          {navigation.slice(0, 4).map((item) => (
            <Link key={item.to} to={item.to}>{item.label}</Link>
          ))}
          <Link to="/get-involved">Get involved</Link>
        </div>
        <div className="footer-links">
          <h2>Connect</h2>
          <span className="footer-note">
            <MapPin size={14} aria-hidden="true" />
            <span>
              Vill &amp; P.O. {site.address.village}, P.S. {site.address.policeStation}<br />
              Via {site.address.via}, Dist. {site.address.district}<br />
              {site.address.state}, {site.address.country}, PIN {site.address.postalCode}
            </span>
          </span>
          {site.contact.phones.map((phone) => (
            <a key={phone} href={`tel:+91${phone}`}>
              <Phone size={14} aria-hidden="true" /> {phone}
            </a>
          ))}
          <a href={`mailto:${site.contact.email}`}>
            <Mail size={14} aria-hidden="true" /> {site.contact.email}
          </a>
        </div>
        <Link className="footer-contact-link" to="/contact">
          Start a conversation <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>{site.region}</span>
        <span>Made with care for community and place.</span>
      </div>
    </footer>
  );
}
