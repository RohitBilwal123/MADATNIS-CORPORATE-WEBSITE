import { Leaf } from "lucide-react";

export default function PageHero({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <section className="page-hero">
      <div className="page-hero-inner">
        <span className="eyebrow"><Leaf size={15} /> {eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <div className="page-hero-orb"><Leaf size={88} strokeWidth={1} /></div>
    </section>
  );
}