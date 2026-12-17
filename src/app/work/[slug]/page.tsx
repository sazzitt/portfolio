import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DEPLOYED_PROJECTS, getProjectBySlug } from "@/data/projects";
import { buildPageMetadata } from "@/lib/seo";
import { ProjectStructuredData } from "@/components/seo/StructuredData";
import CaseStudyClient from "@/components/pages/CaseStudyClient";

export function generateStaticParams() {
  return DEPLOYED_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return buildPageMetadata({
      title: "Project Not Found",
      description: "Project case study by Sajit Thakur.",
      path: `/work/${slug}`,
    });
  }

  return buildPageMetadata({
    title: `${project.title} — ${project.category}`,
    description: `${project.title} built by Sajit Thakur (${project.role}): ${project.description}`,
    path: `/work/${project.slug}`,
    image: project.image,
    keywords: [project.title, ...project.stack, project.category],
  });
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <ProjectStructuredData project={project} />
      <CaseStudyClient />
    </>
  );
}
