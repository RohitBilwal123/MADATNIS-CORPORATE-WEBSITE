
import PageHero from "../components/PageHero";
import {
  TreePine,
  Recycle,
  Droplets,
  Sprout,
  Leaf,
  Globe2,
  Sun,
  HeartHandshake,
} from "lucide-react";

const ideas = [
  {
    icon: TreePine,
    title: "Greener Communities",
    text: "Explore community-led tree planting and tree-care initiatives as local resources and partnerships become available.",
  },
  {
    icon: Recycle,
    title: "Waste Awareness",
    text: "Encourage responsible waste practices, recycling awareness and reducing unnecessary single-use plastics.",
  },
  {
    icon: Droplets,
    title: "Water Conservation",
    text: "Promote awareness of water-saving habits and support local water conservation efforts.",
  },
  {
    icon: Sprout,
    title: "Responsible Growth",
    text: "Encourage thoughtful choices and environmental responsibility as MADATNIS develops.",
  },
];

export default function GreenInitiative() {
  return (
    <main>
      <PageHero
        eyebrow="PEOPLE. PROGRESS. PLANET."
        title="A greener future begins with responsible choices."
        description="Nature matters. Our aspiration is to grow a business that respects the environment and encourages positive community action."
      />

      <section className="section">
        <div className="section-heading">
          <span className="eyebrow">OUR GREEN VISION</span>
          <h2>
            Progress that leaves room for <em>nature.</em>
          </h2>
          <p>
            We believe responsible progress should consider
            people, communities and the natural environment.
            Our Green Initiative is a planned area of focus
            as MADATNIS grows.
          </p>
        </div>

        <div className="initiative-grid">
          {ideas.map(({ icon: Icon, title, text }) => (
            <article className="initiative-card" key={title}>
              <Icon size={32} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section soft-section">
        <div className="section-heading">
          <span className="eyebrow">OUR ENVIRONMENTAL PRINCIPLES</span>
          <h2>Small choices. Responsible progress.</h2>
          <p>
            The principles that will guide our environmental
            approach as our initiatives develop.
          </p>
        </div>

        <div className="three-card-grid">
          <article className="info-card">
            <Globe2 size={30} />
            <h3>Think Globally</h3>
            <p>
              Recognise that environmental responsibility
              connects local actions with a wider future.
            </p>
          </article>

          <article className="info-card">
            <Sun size={30} />
            <h3>Act Responsibly</h3>
            <p>
              Encourage practical awareness and thoughtful
              choices in everyday activities.
            </p>
          </article>

          <article className="info-card">
            <HeartHandshake size={30} />
            <h3>Grow Together</h3>
            <p>
              Explore collaboration with communities and
              partners for positive environmental action.
            </p>
          </article>
        </div>
      </section>

      <section className="section narrow-cta">
        <Leaf size={34} />
        <h2>People. Progress. Planet.</h2>
        <p>
          Building a future where progress and respect for
          nature move forward together.
        </p>
      </section>

      <section className="section">
        <div className="notice">
          <strong>Our commitment to honesty:</strong>
          <p>
            Environmental activities, partnerships, achievements
            and impact figures will be published only after they
            have been carried out and verified. Our current
            Green Initiative represents our vision and planned
            areas of focus.
          </p>
        </div>
      </section>
    </main>
  );
}
