
import PageHero from "../components/PageHero";
import {
  FileText,
  ShieldCheck,
  FileCheck,
  Scale,
  LockKeyhole,
  Building2,
  ClipboardList,
} from "lucide-react";

const documentGroups = [
  {
    icon: Building2,
    title: "Company Information",
    description:
      "Company profile, verified registration details and official corporate information.",
    status: "To be published",
  },
  {
    icon: FileCheck,
    title: "Certificates & Registrations",
    description:
      "Applicable certificates, licences and registration documents, when available.",
    status: "To be published",
  },
  {
    icon: LockKeyhole,
    title: "Privacy & Data Protection",
    description:
      "Public privacy information explaining how personal information is handled.",
    status: "To be published",
  },
  {
    icon: Scale,
    title: "Terms & Conditions",
    description:
      "Applicable website terms, platform terms and other relevant legal information.",
    status: "To be published",
  },
  {
    icon: ClipboardList,
    title: "Policies & Disclosures",
    description:
      "Relevant corporate policies, disclosures and other approved public documents.",
    status: "To be published",
  },
];

export default function Documents() {
  return (
    <main>
      <PageHero
        eyebrow="CORPORATE INFORMATION"
        title="Company documents & disclosures."
        description="A central place for official MADATNIS company information, policies and documents."
      />

      <section className="section">
        <div className="notice">
          <ShieldCheck size={24} />
          <div>
            <strong>Transparency matters to us.</strong>
            <p>
              Only authentic, current documents approved for
              public sharing will be published on this page.
            </p>
          </div>
        </div>

        <div className="section-heading">
          <span className="eyebrow">DOCUMENT CENTRE</span>
          <h2>
            Official information, <em>clearly organised.</em>
          </h2>
          <p>
            Browse the categories below. Documents will be
            added when they are available and verified.
          </p>
        </div>

        <div className="document-grid">
          {documentGroups.map(({ icon: Icon, title, description, status }) => (
            <article className="document-placeholder" key={title}>
              <Icon size={30} />
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="eyebrow">{status}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section soft-section narrow-cta">
        <FileText size={34} />
        <h2>Accurate information. Responsible disclosure.</h2>
        <p>
          We aim to keep our public company information
          clear, relevant and up to date.
        </p>
      </section>
    </main>
  );
}
