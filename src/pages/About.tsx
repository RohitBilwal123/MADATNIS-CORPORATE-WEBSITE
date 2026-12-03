
import PageHero from "../components/PageHero";
import {
  HeartHandshake,
  Target,
  Eye,
  Leaf,
  Users,
  ShieldCheck,
  Lightbulb,
} from "lucide-react";

export default function About() {
  return (
    <main>
      <PageHero
        eyebrow="ABOUT MADATNIS"
        title="A company built around connection."
        description="We are building a technology-enabled ecosystem that brings people, independent professionals and businesses closer through meaningful service connections."
      />

      <section className="section content-layout">
        <div>
          <span className="eyebrow">OUR STORY</span>
          <h2>
            Creating connections that{" "}
            <em>create possibilities.</em>
          </h2>
        </div>

        <div className="prose">
          <p>
            MADATNIS is being developed as a technology-enabled
            service marketplace designed to make service discovery
            and connections simpler.
          </p>

          <p>
            Our platform aims to connect customers with independent
            service providers and help professionals discover
            opportunities, build relationships and grow their work.
          </p>

          <p>
            We believe technology should serve people. Our approach
            is centred on accessibility, trust, meaningful
            partnerships and responsible progress.
          </p>

          <p>
            As MADATNIS grows, we aim to create opportunities for
            individuals, professionals, businesses and communities
            while keeping respect for nature in our vision.
          </p>
        </div>
      </section>

      <section className="section soft-section">
        <div className="section-heading">
          <span className="eyebrow">WHAT GUIDES US</span>
          <h2>Our mission, vision and values.</h2>
          <p>
            The principles that shape our direction and the way
            we want to build MADATNIS.
          </p>
        </div>

        <div className="three-card-grid">
          <article className="info-card">
            <Target />
            <span className="eyebrow">OUR MISSION</span>
            <h3>Make service connections simpler.</h3>
            <p>
              Build an accessible platform that helps customers
              discover services and enables independent
              professionals to connect with opportunities.
            </p>
          </article>

          <article className="info-card">
            <Eye />
            <span className="eyebrow">OUR VISION</span>
            <h3>A more connected service ecosystem.</h3>
            <p>
              Work towards a future where technology creates
              meaningful connections and helps people,
              professionals and businesses grow together.
            </p>
          </article>

          <article className="info-card">
            <HeartHandshake />
            <span className="eyebrow">OUR VALUES</span>
            <h3>People, integrity and responsibility.</h3>
            <p>
              Put people first, communicate transparently,
              respect every partnership and pursue progress
              responsibly.
            </p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <span className="eyebrow">OUR PRINCIPLES</span>
          <h2>What matters to us.</h2>
        </div>

        <div className="three-card-grid">
          <article className="info-card">
            <Users />
            <h3>People First</h3>
            <p>
              We believe every individual deserves access to
              opportunities, services and meaningful connections.
            </p>
          </article>

          <article className="info-card">
            <ShieldCheck />
            <h3>Trust & Responsibility</h3>
            <p>
              We aim to build relationships through transparency,
              accountability and respect.
            </p>
          </article>

          <article className="info-card">
            <Lightbulb />
            <h3>Innovation with Purpose</h3>
            <p>
              We want technology to solve real problems and make
              everyday experiences more accessible.
            </p>
          </article>
        </div>
      </section>

      <section className="section narrow-cta">
        <Leaf />
        <h2>People. Progress. Planet.</h2>
        <p>
          Our guiding idea for building a connected company
          that values people, meaningful progress and respect
          for our planet.
        </p>
      </section>
    </main>
  );
}
