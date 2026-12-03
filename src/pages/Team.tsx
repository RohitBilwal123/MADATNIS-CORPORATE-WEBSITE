
import PageHero from "../components/PageHero";
import {
  Leaf,
  HeartHandshake,
  Target,
  ShieldCheck,
} from "lucide-react";

export default function Team() {
  return (
    <main>
      <PageHero
        eyebrow="LEADERSHIP"
        title="Built with a people-first mindset."
        description="Meet the leadership and guiding principles behind the MADATNIS vision."
      />

      <section className="section content-layout">
        <div>
          <span className="eyebrow">FOUNDER & LEADERSHIP</span>
          <h2>
            Building with <em>purpose.</em>
          </h2>
          <p>
            A vision shaped by connection, opportunity and
            responsible progress.
          </p>
        </div>

        <article className="profile-card">
          <span className="profile-avatar">
            <img
              src="/images/founder-rohit.png"
              alt="Rohit Dilip Bilwal, Founder of MADATNIS"
            />
          </span>

          <div>
            <span className="eyebrow">FOUNDER</span>
            <h3>Rohit Dilip Bilwal</h3>
            <p>Chairman, CEO & Founder</p>
            <small>MADATNIS</small>
          </div>
        </article>
      </section>

      <section className="section soft-section">
        <div className="section-heading">
          <span className="eyebrow">A MESSAGE FROM THE FOUNDER</span>
          <h2>
            A vision for <em>meaningful progress.</em>
          </h2>
        </div>

        <div className="prose">
          <p>
            "My vision is to build a platform that connects people,
            creates opportunities, empowers professionals and
            businesses, and contributes to a greener and more
            sustainable future.
          </p>

          <p>
            I believe that progress is meaningful when we grow
            together with people and respect for our planet."
          </p>

          <p>
            <strong>— Rohit Dilip Bilwal</strong>
            <br />
            Chairman, CEO & Founder, MADATNIS
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <span className="eyebrow">OUR LEADERSHIP PRINCIPLES</span>
          <h2>Principles behind our direction.</h2>
        </div>

        <div className="three-card-grid">
          <article className="info-card">
            <HeartHandshake />
            <h3>People First</h3>
            <p>
              Building meaningful connections and creating
              opportunities for people.
            </p>
          </article>

          <article className="info-card">
            <Target />
            <h3>Purpose Driven</h3>
            <p>
              Focusing on practical solutions that address
              real-world service needs.
            </p>
          </article>

          <article className="info-card">
            <ShieldCheck />
            <h3>Responsible Growth</h3>
            <p>
              Pursuing progress with transparency, responsibility
              and respect for nature.
            </p>
          </article>
        </div>
      </section>

      <section className="section soft-section narrow-cta">
        <Leaf />
        <h2>People are at the heart of progress.</h2>
        <p>
          We believe meaningful work starts with collaboration,
          responsibility and trust.
        </p>
      </section>
    </main>
  );
}
