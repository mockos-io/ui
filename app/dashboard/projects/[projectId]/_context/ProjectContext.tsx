"use client";

import { createContext, type ReactNode, useContext } from "react";
import type { ProjectDetail } from "@/api/model/projectDetail";
import { useGetProjectsProjectId } from "@/api/projects";

type ProjectContextValue = {
  projectId: number;
  project: ProjectDetail | null;
  isLoading: boolean;
  isError: boolean;
};

const ProjectContext = createContext<ProjectContextValue | null>(null);

export function ProjectProvider({
  children,
  projectId,
}: {
  children: ReactNode;
  projectId: number;
}) {
  const { data, isLoading, isError } = useGetProjectsProjectId(projectId);

  const project = data?.status === 200 ? data.data : null;

  return (
    <ProjectContext.Provider value={{ projectId, project, isLoading, isError }}>
      {children}
    </ProjectContext.Provider>
  );
}

export function useProject() {
  const context = useContext(ProjectContext);

  if (!context) {
    throw new Error("useProject must be used within a ProjectProvider");
  }

  return context;
}
