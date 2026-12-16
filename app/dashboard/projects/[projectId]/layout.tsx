import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ProjectProvider } from "./_context/ProjectContext";

export default async function ProjectLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;

  const id = Number(projectId);

  if (!/^\d+$/.test(projectId) || !Number.isSafeInteger(id) || id < 1) {
    notFound();
  }

  return <ProjectProvider projectId={id}>{children}</ProjectProvider>;
}
