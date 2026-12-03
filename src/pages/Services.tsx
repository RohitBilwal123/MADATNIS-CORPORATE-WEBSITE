
import PageHero from "../components/PageHero";
import {
  Wrench,
  Home,
  BriefcaseBusiness,
  GraduationCap,
  Car,
  Sprout,
  ArrowUpRight,
  Heart,
  Building2,
  Sparkles,
} from "lucide-react";

const items = [
  {
    icon: Home,
    title: "Home & Property Services",
    text: "Discover independent professionals for home cleaning, plumbing, electrical work, painting, carpentry and everyday property needs.",
  },
  {
    icon: Wrench,
    title: "Repair & Maintenance",
    text: "Connect with service providers for appliance repair, installation, maintenance and technical support.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Business & Professional Services",
    text: "Explore professional support for offices, businesses, factories and organisations.",
  },
  {
    icon: GraduationCap,
    title: "Education & Training",
    text: "Discover opportunities for tutoring, coaching, professional training and skill development.",
  },
  {
    icon: Car,
    title: "Transport & Local Services",
    text: "Find independent providers for selected transport, driving, delivery and local assistance needs.",
  },
  {
    icon: Sprout,
    title: "Agriculture & Farm Services",
    text: "Connect with professionals offering agricultural support and farm-related services.",
  },
  {
    icon: Heart,
    title: "Personal & Lifestyle Services",
    text: "Explore services that support everyday personal needs, wellness and lifestyle requirements.",
  },
  {
    icon: Building2,
    title: "Industrial & Commercial Services",
    text: "Discover service professionals for selected industrial, commercial and workplace requirements.",
  },
  {
    icon: Sparkles,
    title: "Events & Creative Services",
    text: "Find independent professionals for event support, photography, design and creative requirements.",
  },
];

export default function Services() {
  return (
    <main>
      <PageHero
        eyebrow="OUR SERVICES"
        title="Services that bring people together."
        description="MADATNIS aims to make service discovery easier by connecting customers, independent professionals and businesses through technology."
      />

      <section className="section">
        <div className="section-heading">
          <span className="eyebrow">OUR SERVICE ECOSYSTEM</span>
          <h2>
            Discover the right <em>connection.</em>
          </h2>
          <p>
            A growing range of service categories designed to support
            individuals, households, businesses and organisations.
          </p>
        </div>

        <div className="service-grid">
          {items.map(({ icon: Icon, title, text }) => (
            <article className="service-card" key={title}>
              <span className="service-icon">
                <Icon size={27} />
              </span>

              <h3>{title}</h3>
              <p>{text}</p>

              <span className="service-arrow" aria-hidden="true">
                <ArrowUpRight size={18} />
              </span>
            </article>
          ))}
        </div>
      </section>

      <section className="section soft-section">
        <div className="section-heading">
          <span className="eyebrow">HOW IT WORKS</span>
          <h2>Simple connections. Meaningful opportunities.</h2>
        </div>

        <div className="three-card-grid">
          <article className="info-card">
            <span className="eyebrow">01</span>
            <h3>Discover</h3>
            <p>
              Customers explore relevant service categories and
              discover independent service professionals.
            </p>
          </article>

          <article className="info-card">
            <span className="eyebrow">02</span>
            <h3>Connect</h3>
            <p>
              Customers and providers can connect around their
              service requirements and availability.
            </p>
          </article>

          <article className="info-card">
            <span className="eyebrow">03</span>
            <h3>Grow Together</h3>
            <p>
              Meaningful service connections can create opportunities
              for customers, professionals and businesses.
            </p>
          </article>
        </div>
      </section>

      <section className="section narrow-cta">
        <h2>Every connection creates an opportunity.</h2>
        <p>
          We are working towards a more accessible and connected
          service ecosystem.
        </p>
      </section>
    </main>
  );
}
