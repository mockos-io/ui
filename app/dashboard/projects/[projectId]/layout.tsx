import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import Header from "@/app/dashboard/projects/[projectId]/_components/Header";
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

  return (
    <ProjectProvider projectId={id}>
      <div className="h-full w-full flex flex-col">
        <Header />
        <div className="w-full grow overflow-hidden flex">{children}</div>
      </div>
    </ProjectProvider>
  );
}
