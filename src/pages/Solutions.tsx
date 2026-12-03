
import PageHero from "../components/PageHero";
import {
  UserRound,
  Building2,
  UsersRound,
  Network,
  Search,
  Handshake,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

const audiences = [
  {
    icon: UserRound,
    title: "For Individuals",
    text: "Discover local services, explore available professionals and connect with providers for everyday requirements.",
  },
  {
    icon: Building2,
    title: "For Businesses",
    text: "Help offices, shops, factories and organisations discover independent professionals for their service needs.",
  },
  {
    icon: UsersRound,
    title: "For Service Providers",
    text: "Create opportunities to showcase services, connect with potential customers and grow independent work.",
  },
  {
    icon: Network,
    title: "For Communities",
    text: "Make local skills and service opportunities more discoverable while supporting meaningful community connections.",
  },
];

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Discover",
    text: "Explore relevant services and find independent professionals based on your requirements.",
  },
  {
    icon: Handshake,
    number: "02",
    title: "Connect",
    text: "Bring customers and independent service providers closer through a connected platform.",
  },
  {
    icon: TrendingUp,
    number: "03",
    title: "Grow",
    text: "Create opportunities for individuals, professionals, businesses and communities.",
  },
];

export default function Solutions() {
  return (
    <main>
      <PageHero
        eyebrow="OUR SOLUTIONS"
        title="One connected ecosystem. Many possibilities."
        description="A technology-enabled marketplace approach designed around the needs of customers, independent professionals, businesses and communities."
      />

      <section className="section">
        <div className="section-heading">
          <span className="eyebrow">WHO WE CONNECT</span>
          <h2>
            Designed for a <em>connected world.</em>
          </h2>
          <p>
            MADATNIS aims to simplify service discovery and
            connections for different people and organisations.
            Service providers remain independent and are responsible
            for delivering their services.
          </p>
        </div>

        <div className="solution-grid">
          {audiences.map(({ icon: Icon, title, text }) => (
            <article className="solution-card" key={title}>
              <Icon size={30} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section soft-section">
        <div className="section-heading">
          <span className="eyebrow">HOW WE CREATE VALUE</span>
          <h2>
            From discovery to <em>opportunity.</em>
          </h2>
          <p>
            Our approach focuses on making service connections
            easier and more accessible.
          </p>
        </div>

        <div className="three-card-grid">
          {steps.map(({ icon: Icon, number, title, text }) => (
            <article className="info-card" key={number}>
              <Icon size={28} />
              <span className="eyebrow">{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section narrow-cta">
        <span className="eyebrow">THE MADATNIS APPROACH</span>
        <h2>Better connections. More possibilities.</h2>
        <p>
          We are working towards a service ecosystem where
          people and opportunities can connect more easily.
        </p>
        <a className="text-link" href="/contact">
          Connect with us <ArrowRight size={17} />
        </a>
      </section>
    </main>
  );
}
