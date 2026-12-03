
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const seoPages: Record<
  string,
  { title: string; description: string }
> = {
  "/": {
    title: "MADATNIS | People. Progress. Planet.",
    description:
      "Discover MADATNIS, a technology-enabled service marketplace being developed to connect people, independent professionals and businesses.",
  },
  "/about": {
    title: "About MADATNIS | Our Story, Mission & Vision",
    description:
      "Learn about MADATNIS, our story, mission, vision and commitment to people, meaningful connections and responsible progress.",
  },
  "/services": {
    title: "Services | MADATNIS",
    description:
      "Explore MADATNIS service categories for individuals, households, businesses and communities.",
  },
  "/solutions": {
    title: "Solutions | MADATNIS",
    description:
      "Discover how MADATNIS aims to connect customers, independent service providers, businesses and communities.",
  },
  "/team": {
    title: "Leadership & Founder | MADATNIS",
    description:
      "Meet Rohit Dilip Bilwal, Chairman, CEO and Founder of MADATNIS, and learn about the company's vision.",
  },
  "/green-initiative": {
    title: "Green Initiative | MADATNIS",
    description:
      "Explore the MADATNIS green vision, environmental awareness and aspirations for responsible growth.",
  },
  "/documents": {
    title: "Corporate Documents | MADATNIS",
    description:
      "Find corporate information, policies, disclosures and official MADATNIS documents as they become available.",
  },
  "/careers": {
    title: "Careers | MADATNIS",
    description:
      "Discover career information and future opportunities at MADATNIS.",
  },
  "/contact": {
    title: "Contact MADATNIS | Get in Touch",
    description:
      "Contact MADATNIS for general enquiries, business discussions and potential partnerships.",
  },
  "/privacy": {
    title: "Privacy Policy | MADATNIS",
    description:
      "Read the MADATNIS website privacy information and details about how enquiries may be handled.",
  },
  "/terms": {
    title: "Terms & Conditions | MADATNIS",
    description:
      "Review the terms and conditions for using the MADATNIS corporate website.",
  },
};

export default function SEOManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = seoPages[pathname] ?? {
      title: "Page Not Found | MADATNIS",
      description:
        "The requested page could not be found on the MADATNIS website.",
    };

    document.title = page.title;

    const updateMeta = (
      attribute: "name" | "property",
      key: string,
      content: string
    ) => {
      let element = document.head.querySelector<HTMLMetaElement>(
        `meta[${attribute}="${key}"]`
      );

      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }

      element.setAttribute("content", content);
    };

    updateMeta("name", "description", page.description);
    updateMeta("property", "og:title", page.title);
    updateMeta("property", "og:description", page.description);
    updateMeta("name", "twitter:title", page.title);
    updateMeta("name", "twitter:description", page.description);
  }, [pathname]);

  return null;
}
