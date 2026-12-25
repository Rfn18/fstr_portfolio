import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { ProjectDetail } from "./project-detail";
import { Metadata } from "next";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} - ${project.category}`,
    description: project.desc,
    keywords: [
      ...project.techStack,
      project.category,
      "portfolio project",
      "web development",
    ],
    openGraph: {
      title: `${project.title} - ${project.category}`,
      description: project.desc,
      url: `https://www.fstrzcode.my.id/project/${slug}`,
      type: "article",
      images: [
        {
          url: project.images.main,
          width: 1200,
          height: 630,
          alt: `${project.title} preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} - ${project.category}`,
      description: project.desc,
      images: [project.images.main],
    },
    alternates: {
      canonical: `https://www.fstrzcode.my.id/project/${slug}`,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const showcase = projects.find((p) => p.slug === slug);

  if (!showcase) {
    notFound();
  }

  return <ProjectDetail showcase={showcase} />;
}