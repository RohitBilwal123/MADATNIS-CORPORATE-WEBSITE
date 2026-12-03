
import { useState, type FormEvent } from "react";
import PageHero from "../components/PageHero";
import {
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  Phone,
  Globe,
} from "lucide-react";

const CONTACT_EMAIL = "bilwalrohit10@gmail.com";
const CONTACT_PHONE = "+918262824082";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const body = `Name: ${form.name}
Email: ${form.email}
Subject: ${form.subject}

Message:
${form.message}`;

    const mailtoLink = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      form.subject || "MADATNIS Website Enquiry"
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
    setSubmitted(true);
  }

  return (
    <main>
      <PageHero
        eyebrow="CONTACT MADATNIS"
        title="Let's start a conversation."
        description="Have a question, partnership idea or business enquiry? We would be glad to hear from you."
      />

      <section className="section contact-layout">
        <div className="contact-info">
          <span className="eyebrow">GET IN TOUCH</span>

          <h2>
            We're here to <em>connect.</em>
          </h2>

          <p>
            Whether you are an individual, service provider,
            business or potential partner, we welcome your
            questions and enquiries.
          </p>

          <div className="contact-detail">
            <Mail />
            <div>
              <strong>Email</strong>
              <a href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>

          <div className="contact-detail">
            <Phone />
            <div>
              <strong>Phone</strong>
              <a href={`tel:${CONTACT_PHONE}`}>
                +91 82628 24082
              </a>
            </div>
          </div>

          <div className="contact-detail">
            <MapPin />
            <div>
              <strong>Location</strong>
              <span>India</span>
            </div>
          </div>

          <div className="contact-detail">
            <Globe />
            <div>
              <strong>Company</strong>
              <span>MADATNIS</span>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h3>Send an enquiry</h3>

          <label>
            Your name
            <input
              required
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              placeholder="Enter your full name"
            />
          </label>

          <label>
            Email address
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              placeholder="you@example.com"
            />
          </label>

          <label>
            Subject
            <input
              required
              value={form.subject}
              onChange={(e) =>
                setForm({ ...form, subject: e.target.value })
              }
              placeholder="How can we help?"
            />
          </label>

          <label>
            Message
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={(e) =>
                setForm({ ...form, message: e.target.value })
              }
              placeholder="Write your message..."
            />
          </label>

          <button className="button button-primary" type="submit">
            Prepare email <Send size={16} />
          </button>

          {submitted && (
            <p className="form-note">
              <CheckCircle2 size={16} />
              Your email app should open with your enquiry details.
              Please send the email from your email application.
            </p>
          )}
        </form>
      </section>

      <section className="section soft-section narrow-cta">
        <h2>Every great connection starts with a conversation.</h2>
        <p>
          Let's work towards a more connected future.
        </p>
      </section>
    </main>
  );
}
