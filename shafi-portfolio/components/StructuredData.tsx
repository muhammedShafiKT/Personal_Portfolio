import { capabilities, faqItems, profile, projects } from "@/lib/data";

function toSlug(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function StructuredData() {
  const baseUrl = profile.portfolioUrl.replace(/\/$/, "");
  const personId = `${baseUrl}/#person`;
  const websiteId = `${baseUrl}/#website`;
  const profilePageId = `${baseUrl}/#profilepage`;
  const faqId = `${baseUrl}/#faq`;
  const projectsListId = `${baseUrl}/#projects`;

  const knowsAbout = Array.from(
    new Set(capabilities.flatMap((group) => group.items))
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        alternateName: ["Shafi", "Muhammed Shafi"],
        jobTitle: profile.title,
        description: profile.role,
        url: baseUrl,
        email: `mailto:${profile.email}`,
        telephone: profile.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Calicut",
          addressRegion: "Kerala",
          addressCountry: "IN",
        },
        worksFor: {
          "@type": "Organization",
          name: "Bridgeon Solutions",
          address: {
            "@type": "PostalAddress",
            addressRegion: "Kerala",
            addressCountry: "IN",
          },
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Sree Narayana Guru Open University (SGOU)",
          address: {
            "@type": "PostalAddress",
            addressRegion: "Kerala",
            addressCountry: "IN",
          },
        },
        sameAs: [profile.github, profile.linkedin],
        knowsAbout,
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: baseUrl,
        name: `${profile.name} — Portfolio`,
        description: `Official developer portfolio of ${profile.name}, ${profile.title} based in ${profile.location}.`,
        inLanguage: "en",
        author: { "@id": personId },
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": profilePageId,
        url: baseUrl,
        name: `${profile.name} | ${profile.title}`,
        description: profile.role,
        inLanguage: "en",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        about: { "@id": personId },
        dateModified: "2026-12-29",
        hasPart: [{ "@id": faqId }, { "@id": projectsListId }],
      },
      {
        "@type": "ItemList",
        "@id": projectsListId,
        name: `Featured Projects by ${profile.name}`,
        numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareSourceCode",
            name: project.name,
            description: project.overview ?? project.tagline,
            url: project.liveUrl ?? `${baseUrl}/#project-${toSlug(project.name)}`,
            codeRepository: project.githubUrl,
            author: { "@id": personId },
            dateCreated: project.year,
            programmingLanguage: project.stack,
            keywords: project.stack.join(", "),
            applicationCategory: "WebApplication",
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
