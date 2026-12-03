import { Link } from "react-router-dom";
import {
  ArrowRight,
  Leaf,
  Users,
  TrendingUp,
  Globe2,
  Handshake,
  Sprout,
  ShieldCheck,
  MoveUpRight,
  Mail,
  Phone,
  Quote,
} from "lucide-react";

const values = [
  {
    icon: Users,
    title: "People First",
    text: "Creating opportunities by connecting people, communities and independent service professionals.",
  },
  {
    icon: TrendingUp,
    title: "Sustainable Progress",
    text: "Building a service ecosystem focused on accessibility, collaboration and growth.",
  },
  {
    icon: Leaf,
    title: "Respect for Nature",
    text: "Promoting environmental awareness and responsible business practices.",
  },
];

const pillars = [
  {
    icon: Globe2,
    title: "Connected Communities",
    text: "Bringing people and service providers closer through technology.",
  },
  {
    icon: Handshake,
    title: "Meaningful Partnerships",
    text: "Encouraging collaboration between individuals and businesses.",
  },
  {
    icon: Sprout,
    title: "Green Responsibility",
    text: "Working towards a future where progress and nature grow together.",
  },
  {
    icon: ShieldCheck,
    title: "Trust & Responsibility",
    text: "Building a transparent and responsible service ecosystem.",
  },
];

export default function Home() {
  return (
    <main>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">
            <Leaf size={15} /> PEOPLE. PROGRESS. PLANET.
          </span>

          <h1>
            A better way to <em>connect, grow & thrive.</em>
          </h1>

          <p className="hero-lead">
            MADATNIS is building a connected service ecosystem that brings
            people, independent professionals and businesses closer through
            technology.
          </p>

          <div className="hero-actions">
            <Link to="/about" className="button button-primary">
              Discover MADATNIS <ArrowRight size={17} />
            </Link>

            <Link to="/contact" className="button button-outline">
              Contact Us
            </Link>
          </div>

          <div className="hero-note">
            <span className="note-line" />
            Inspired by nature. Built for people.
          </div>
        </div>

        <div className="hero-art" aria-label="Decorative green leaf illustration">
          <div className="art-ring ring-a" />
          <div className="art-ring ring-b" />

          <div className="leaf-disc">
            <Leaf size={126} strokeWidth={1.05} />
          </div>

          <div className="art-tag">
            <span><Sprout size={22} /></span>
            <div>
              <b>Growing Together</b>
              <small>Building a better tomorrow</small>
            </div>
          </div>

          <div className="art-caption">
            A connected world, rooted in people.
          </div>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="section intro-section">
        <div className="section-heading">
          <span className="eyebrow">WHO WE ARE</span>

          <h2>
            Connecting people.
            <br />
            <em>Empowering possibilities.</em>
          </h2>

          <p>
            We believe progress begins when people get the right opportunities
            and communities become more connected. MADATNIS aims to make that
            connection possible through a technology-enabled service
            marketplace.
          </p>

          <Link to="/about" className="inline-link">
            Explore our story <ArrowRight size={16} />
          </Link>
        </div>

        <div className="value-grid">
          {values.map(({ icon: Icon, title, text }, index) => (
            <article className="value-card" key={title}>
              <span className="icon-tile">0{index + 1}</span>
              <Icon className="value-icon" size={27} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* PURPOSE SECTION */}
      <section className="section pillars-section">
        <div className="section-heading centered">
          <span className="eyebrow">OUR PURPOSE</span>
          <h2>
            Progress with <em>purpose.</em>
          </h2>
          <p>
            Our approach is built around people, responsible growth and
            respect for the environment.
          </p>
        </div>

        <div className="pillar-grid">
          {pillars.map(({ icon: Icon, title, text }) => (
            <article className="pillar-card" key={title}>
              <span className="pillar-icon">
                <Icon size={27} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* FOUNDER SECTION */}
      <section className="section founder-section">
        <div className="founder-heading">
          <span className="eyebrow">LEADERSHIP</span>
          <h2>
            A vision for <em>meaningful progress.</em>
          </h2>
          <p>
            Meet the person behind the vision of MADATNIS.
          </p>
        </div>

        <div className="founder-layout">
          <div className="founder-photo-wrap">
            <img
              src="/images/founder-rohit.png"
              alt="Rohit Dilip Bilwal, Chairman, CEO and Founder of MADATNIS"
              className="founder-photo"
            />
            <div className="founder-photo-caption">
              <Leaf size={17} />
              People. Progress. Planet.
            </div>
          </div>

          <div className="founder-content">
            <span className="founder-label">
              <Quote size={19} /> FOUNDER'S MESSAGE
            </span>

            <h2>Rohit Dilip Bilwal</h2>

            <p className="founder-position">
              Chairman, CEO & Founder
            </p>

            <p className="founder-message">
              "My vision is to build a platform that connects people,
              creates opportunities, empowers professionals and businesses,
              and contributes to a greener and more sustainable future.
              I believe that progress is meaningful when we grow together
              with people and respect for our planet."
            </p>

            <div className="founder-divider" />

            <div className="founder-contact">
              <a href="tel:+918262824082">
                <Phone size={17} />
                +91 82628 24082
              </a>

              <a href="mailto:bilwalrohit10@gmail.com">
                <Mail size={17} />
                bilwalrohit10@gmail.com
              </a>
            </div>

            <Link to="/about" className="inline-link founder-link">
              Discover our vision <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* GREEN COMMITMENT */}
      <section className="green-banner">
        <div className="banner-leaf">
          <Leaf size={62} strokeWidth={1} />
        </div>

        <div>
          <span className="eyebrow">OUR GREEN COMMITMENT</span>
          <h2>Growth should respect nature.</h2>
          <p>
            We aspire to support environmental awareness and meaningful
            community initiatives as we grow.
          </p>
        </div>

        <Link to="/green-initiative" className="button button-light">
          Explore our green vision <MoveUpRight size={17} />
        </Link>
      </section>
    </main>
  );
}