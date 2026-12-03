
import PageHero from "../components/PageHero";

const CONTACT_EMAIL = "bilwalrohit10@gmail.com";

export default function Legal({
  type,
}: {
  type: "privacy" | "terms";
}) {
  const privacy = type === "privacy";

  return (
    <main>
      <PageHero
        eyebrow="LEGAL INFORMATION"
        title={privacy ? "Privacy Policy" : "Terms & Conditions"}
        description="Important information about privacy, responsibilities and the use of the MADATNIS corporate website."
      />

      <section className="section prose legal-copy">
        <p>
          <strong>Important notice:</strong> This is a preliminary
          website policy draft for MADATNIS. It is not legal advice
          or a final legal document. It must be reviewed and approved
          for the actual business, website functionality and
          applicable laws before publication.
        </p>

        {privacy ? (
          <>
            <h2>1. Introduction</h2>
            <p>
              MADATNIS respects the privacy of individuals who visit
              our website or contact us. This policy explains the
              types of information that may be provided to us and
              how we intend to handle that information.
            </p>

            <h2>2. Information You Provide</h2>
            <p>
              When you contact MADATNIS, you may provide information
              such as your name, email address, phone number and
              the contents of your enquiry.
            </p>
            <p>
              Please avoid including sensitive personal information
              unless it is genuinely necessary for your enquiry.
            </p>

            <h2>3. How Information May Be Used</h2>
            <p>
              Information provided through communication with us
              may be used to:
            </p>
            <ul>
              <li>Respond to enquiries and requests.</li>
              <li>Communicate about potential partnerships.</li>
              <li>Respond to career-related enquiries.</li>
              <li>Improve our website and communication.</li>
            </ul>

            <h2>4. Website Forms and Email</h2>
            <p>
              The current contact form prepares an email using the
              visitor's default email application. It does not
              directly submit information to a MADATNIS server.
              Information is shared if the visitor chooses to
              send that email.
            </p>

            <h2>5. Information Sharing</h2>
            <p>
              We do not intend to sell personal information.
              Information may be shared where necessary for
              legitimate business operations, with appropriate
              service providers, or where legally required.
              The final sharing practices must be confirmed
              before this policy is published.
            </p>

            <h2>6. Data Security and Retention</h2>
            <p>
              Appropriate security and retention practices should
              be established for information handled by MADATNIS.
              Actual retention periods and security measures will
              be documented after the relevant systems and
              processes are finalised.
            </p>

            <h2>7. External Websites</h2>
            <p>
              Our website may contain links to external websites.
              MADATNIS does not control the privacy practices
              of those websites. Visitors should review their
              respective privacy policies.
            </p>

            <h2>8. Your Privacy Rights</h2>
            <p>
              Requests concerning personal information may be
              sent to our contact email. Applicable rights,
              procedures and response timelines must be
              confirmed through legal review.
            </p>

            <h2>9. Policy Updates</h2>
            <p>
              This policy may be updated as our website,
              business operations and applicable requirements
              develop. The updated version should be published
              on this page.
            </p>

            <h2>10. Contact</h2>
            <p>
              For privacy-related enquiries, contact:
            </p>
            <p>
              <strong>MADATNIS</strong>
              <br />
              Email:{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </p>
          </>
        ) : (
          <>
            <h2>1. Website Purpose</h2>
            <p>
              The MADATNIS corporate website provides general
              information about the company, its vision,
              planned services and business activities.
            </p>

            <h2>2. Use of Website</h2>
            <p>
              Visitors agree to use this website responsibly
              and not to:
            </p>
            <ul>
              <li>Use the website for unlawful purposes.</li>
              <li>Attempt unauthorised access to website systems.</li>
              <li>Distribute malicious software or harmful content.</li>
              <li>Misuse website content or contact facilities.</li>
            </ul>

            <h2>3. Marketplace Business Model</h2>
            <p>
              MADATNIS is being developed as a technology-enabled
              service marketplace intended to facilitate discovery
              and connections between customers and independent
              service providers.
            </p>
            <p>
              Service providers are expected to remain independent
              and responsible for delivering their own services.
              Their tools, equipment, vehicles, materials and
              other resources are not represented as assets
              owned by MADATNIS.
            </p>

            <h2>4. Independent Service Providers</h2>
            <p>
              Information about independent providers and their
              services may be presented through the platform
              as its functionality develops. Customers should
              assess relevant service details and arrangements
              before proceeding.
            </p>
            <p>
              The precise responsibilities, verification
              procedures and relationship between platform
              participants must be defined in the final
              marketplace terms before launch.
            </p>

            <h2>5. No Guarantee of Availability</h2>
            <p>
              Website descriptions of planned services and
              categories do not guarantee that a particular
              service or provider is currently available.
              Availability may depend on location, platform
              launch and operational readiness.
            </p>

            <h2>6. Website Content and Intellectual Property</h2>
            <p>
              Website text, branding, design elements, logos
              and other materials may be protected by applicable
              intellectual property laws. They must not be
              reproduced or used without appropriate permission.
            </p>

            <h2>7. Third-Party Links</h2>
            <p>
              External links are provided for convenience.
              MADATNIS does not control or guarantee the
              content, availability or policies of external
              websites.
            </p>

            <h2>8. Limitation of Information</h2>
            <p>
              Website content is provided for general
              informational purposes. We aim to keep it
              accurate and current, but information may change
              as the company and its services develop.
            </p>

            <h2>9. Changes to These Terms</h2>
            <p>
              These terms may be revised as website functionality,
              business operations and applicable legal
              requirements develop. The final version should
              include its effective date.
            </p>

            <h2>10. Governing Law and Contact</h2>
            <p>
              The governing law, jurisdiction and dispute
              resolution provisions must be confirmed by
              qualified legal counsel before publication.
            </p>
            <p>
              For general enquiries:
              <br />
              <strong>MADATNIS</strong>
              <br />
              Email:{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </p>
          </>
        )}
      </section>
    </main>
  );
}
