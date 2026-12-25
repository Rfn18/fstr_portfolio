import { heroContent } from "@/data/hero";

const BASE_URL = "https://www.fstrzcode.my.id";

export function WebSiteSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "FstrzCode",
    description:
      "Jasa pembuatan website profesional untuk UMKM, company profile, hotel, dan villa. Web development Indonesia dengan teknologi modern.",
    url: BASE_URL,
    author: {
      "@type": "Person",
      name: heroContent.name,
      url: BASE_URL,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${BASE_URL}/?s={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function PersonSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: heroContent.name,
    url: BASE_URL,
    jobTitle: "Full-stack Developer & Software Engineer",
    description:
      "Full-stack developer dan software engineer yang fokus pada web development, computer vision, dan solusi digital untuk bisnis.",
    sameAs: heroContent.socialLinks.map((link) => link.href),
    knowsAbout: [
      "Web Development",
      "Full-stack Development",
      "Computer Vision",
      "Next.js",
      "Laravel",
      "TypeScript",
      "Python",
      "React",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BreadcrumbSchema({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function CreativeWorkSchema({
  title,
  description,
  image,
  slug,
  techStack,
  category,
}: {
  title: string;
  description: string;
  image: string;
  slug: string;
  techStack: string[];
  category: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: title,
    description: description,
    image: `${BASE_URL}${image}`,
    url: `${BASE_URL}/project/${slug}`,
    author: {
      "@type": "Person",
      name: heroContent.name,
    },
    genre: category,
    keywords: techStack.join(", "),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ServiceSchema({
  name,
  description,
}: {
  name: string;
  description: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: name,
    provider: {
      "@type": "Person",
      name: heroContent.name,
      url: BASE_URL,
    },
    description: description,
    areaServed: {
      "@type": "Country",
      name: "Indonesia",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
