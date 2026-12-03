
import PageHero from "../components/PageHero";
import {
  BriefcaseBusiness,
  Send,
  Lightbulb,
  Users,
  Leaf,
  HeartHandshake,
} from "lucide-react";

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    text: "Explore ideas, learn continuously and contribute to meaningful technology solutions.",
  },
  {
    icon: Users,
    title: "Collaboration",
    text: "Believe in teamwork, knowledge sharing and building better things together.",
  },
  {
    icon: Leaf,
    title: "Responsible Growth",
    text: "Support a vision that values people, progress and respect for nature.",
  },
  {
    icon: HeartHandshake,
    title: "Opportunity",
    text: "Create possibilities for people with different skills, experiences and perspectives.",
  },
];

export default function Careers() {
  return (
    <main>
      <PageHero
        eyebrow="CAREERS AT MADATNIS"
        title="Grow with a purpose."
        description="We believe in curiosity, learning and people who want to build useful things that create meaningful connections."
      />

      <section className="section">
        <div className="section-heading">
          <span className="eyebrow">OUR WORK CULTURE</span>
          <h2>
            Building together. <em>Growing together.</em>
          </h2>
          <p>
            We aim to create an environment that values fresh
            thinking, collaboration, responsibility and continuous
            learning.
          </p>
        </div>

        <div className="three-card-grid">
          {values.map(({ icon: Icon, title, text }) => (
            <article className="info-card" key={title}>
              <Icon size={30} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section soft-section">
        <div className="narrow-cta">
          <BriefcaseBusiness size={36} />
          <span className="eyebrow">CAREER OPPORTUNITIES</span>
          <h2>Be part of our journey.</h2>
          <p>
            There are no verified open positions published at
            this time. Future opportunities will be announced
            through our official communication channels.
          </p>

          <a
            className="button button-primary"
            href="mailto:bilwalrohit10@gmail.com?subject=MADATNIS%20Career%20Enquiry"
          >
            Send a career enquiry <Send size={16} />
          </a>

          <small className="muted">
            Please include your name, skills and a brief
            introduction in your email.
          </small>
        </div>
      </section>

      <section className="section narrow-cta">
        <h2>People. Progress. Planet.</h2>
        <p>
          Let's build a future where talent, technology
          and meaningful opportunities grow together.
        </p>
      </section>
    </main>
  );
}
