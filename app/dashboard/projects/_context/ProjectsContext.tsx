"use client";

import type { Dispatch, ReactNode, SetStateAction } from "react";
import { createContext, useContext, useState } from "react";
import { ProjectSidenavFiltersEnum } from "@/enums/projects.enum";

type ProjectsContextValue = {
  selectedProjectId: number | null;
  setSelectedProjectId: Dispatch<SetStateAction<number | null>>;
  selectedSidenavFilter: ProjectSidenavFiltersEnum;
  setSelectedSidenavFilter: Dispatch<SetStateAction<ProjectSidenavFiltersEnum>>;
};

const ProjectsContext = createContext<ProjectsContextValue | null>(null);

export function ProjectsProvider({ children }: { children: ReactNode }) {
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(
    null,
  );

  const [selectedSidenavFilter, setSelectedSidenavFilter] =
    useState<ProjectSidenavFiltersEnum>(ProjectSidenavFiltersEnum.ALL);

  return (
    <ProjectsContext.Provider
      value={{
        selectedProjectId,
        setSelectedProjectId,
        selectedSidenavFilter,
        setSelectedSidenavFilter,
      }}
    >
      {children}
    </ProjectsContext.Provider>
  );
}

export function useProjects() {
  const context = useContext(ProjectsContext);

  if (!context) {
    throw new Error("useProjects must be used within a ProjectsProvider");
  }

  return context;
}
