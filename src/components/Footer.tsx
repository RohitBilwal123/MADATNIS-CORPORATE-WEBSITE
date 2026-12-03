
import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

const EMAIL = "bilwalrohit10@gmail.com";
const PHONE = "+918262824082";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand footer-logo" to="/">
            <img
              src="/images/madatnis-logo.png"
              alt="MADATNIS"
              className="brand-logo"
            />
          </Link>

          <p>
            Building a connected service ecosystem that brings
            people, independent professionals and businesses
            closer through technology.
          </p>

          <span className="footer-motto">
            PEOPLE. PROGRESS. PLANET.
          </span>
        </div>

        <div className="footer-col">
          <h3>Explore</h3>
          <Link to="/about">About Us</Link>
          <Link to="/services">Services</Link>
          <Link to="/solutions">Solutions</Link>
          <Link to="/team">Our Team</Link>
        </div>

        <div className="footer-col">
          <h3>Company</h3>
          <Link to="/green-initiative">Green Initiative</Link>
          <Link to="/documents">Documents</Link>
          <Link to="/careers">Careers</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-col footer-contact">
          <h3>Get in touch</h3>

          <p>
            <Mail size={16} />
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>

          <p>
            <Phone size={16} />
            <a href={`tel:${PHONE}`}>+91 82628 24082</a>
          </p>

          <p>
            <MapPin size={16} />
            India
          </p>

          <Link className="footer-cta" to="/contact">
            Connect with MADATNIS
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          &copy; {new Date().getFullYear()} MADATNIS.
          All rights reserved.
        </span>

        <div>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
        </div>
      </div>
    </footer>
  );
}
