import { AUTHOR_FULL_NAME, SITE_NAME, SITE_URL, SOCIAL_LINKS } from "@/lib/seo";
import type { Project } from "@/data/projects";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export const PERSON_SCHEMA = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: SITE_NAME,
  alternateName: [AUTHOR_FULL_NAME, "sazzitt"],
  url: SITE_URL,
  image: `${SITE_URL}/images/hero-portrait.jpg`,
  jobTitle: "BE Computer Engineering (AI & ML) Student & Aspiring AI/ML Software Developer",
  description:
    "Sajit Thakur is a BE Computer Engineering (AI & ML) student at VIVA Institute of Technology and an aspiring AI Engineer and Software Developer building AI systems, LLM pipelines, and Next.js web applications.",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "VIVA Institute of Technology",
  },
  email: "mailto:thakursajit482@gmail.com",
  telephone: "+91-9372537903",
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
  },
  sameAs: [SOCIAL_LINKS.github, SOCIAL_LINKS.linkedin, SOCIAL_LINKS.instagram],
  knowsAbout: [
    "Artificial Intelligence",
    "Machine Learning",
    "Large Language Models",
    "Software Development",
    "Full-Stack Web Development",
    "Next.js",
    "TypeScript",
    "Python",
  ],
};

export function HomeStructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      PERSON_SCHEMA,
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Sajit Thakur Portfolio",
        alternateName: ["Sajit Thakur", "Sajit Developer", `${AUTHOR_FULL_NAME} Portfolio`],
        url: SITE_URL,
        description:
          "Official portfolio of Sajit Thakur — BE Computer Engineering (AI & ML) student, aspiring AI Engineer and Software Developer showcasing BriefReady, SkillMate, and PaisaPlot.",
        publisher: { "@id": `${SITE_URL}/#person` },
        inLanguage: "en-US",
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: "Sajit Thakur — Portfolio | AI/ML & Software Developer",
        mainEntity: { "@id": `${SITE_URL}/#person` },
        about: { "@id": `${SITE_URL}/#person` },
      },
    ],
  };

  return <JsonLd data={graph} />;
}

export function AboutStructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/about#profilepage`,
    url: `${SITE_URL}/about`,
    name: "About Sajit Thakur — Computer Science Engineering Student & AI/ML Developer",
    mainEntity: PERSON_SCHEMA,
  };

  return <JsonLd data={schema} />;
}

export function WorkCollectionStructuredData({ projects }: { projects: Project[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/work#collection`,
    url: `${SITE_URL}/work`,
    name: "AI/ML & Software Development Projects by Sajit Thakur",
    description:
      "Featured AI/ML and full-stack software development projects built by Sajit Thakur, including BriefReady, SkillMate, and PaisaPlot.",
    author: { "@id": `${SITE_URL}/#person` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${SITE_URL}/work/${project.slug}`,
        name: project.title,
      })),
    },
  };

  return <JsonLd data={schema} />;
}

export function ProjectStructuredData({ project }: { project: Project }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    applicationCategory: project.category,
    operatingSystem: "Web",
    url: `${SITE_URL}/work/${project.slug}`,
    sameAs: [project.liveUrl, project.githubUrl],
    image: `${SITE_URL}${project.image}`,
    description: project.description,
    author: PERSON_SCHEMA,
    keywords: project.stack.join(", "),
  };

  return <JsonLd data={schema} />;
}
