"use client";

import {
  createContext,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
  useContext,
  useState,
} from "react";
import type { Project } from "@/api/model/project";
import { useGetProjects } from "@/api/projects";
import { ProjectSidenavFiltersEnum } from "@/enums/projects.enum";

type ProjectsContextValue = {
  projects: Project[];
  isLoading: boolean;
  isError: boolean;
  searchText: string;
  setSearchText: Dispatch<SetStateAction<string>>;
  page: number;
  setPage: Dispatch<SetStateAction<number>>;
  selectedProjectId: number | null;
  setSelectedProjectId: Dispatch<SetStateAction<number | null>>;
  selectedSidenavFilter: ProjectSidenavFiltersEnum;
  setSelectedSidenavFilter: Dispatch<SetStateAction<ProjectSidenavFiltersEnum>>;
};

const ProjectsContext = createContext<ProjectsContextValue | null>(null);

export function ProjectsProvider({ children }: { children: ReactNode }) {
  const [searchText, setSearchText] = useState("");
  const [page, setPage] = useState(0);
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(
    null,
  );
  const [selectedSidenavFilter, setSelectedSidenavFilter] =
    useState<ProjectSidenavFiltersEnum>(ProjectSidenavFiltersEnum.ALL);

  const { data, isLoading, isError } = useGetProjects({
    search: searchText,
    page,
    pageSize: 20,
  });

  const projects = data?.status === 200 ? data.data.projects : [];

  return (
    <ProjectsContext.Provider
      value={{
        projects,
        isLoading,
        isError,
        searchText,
        setSearchText,
        page,
        setPage,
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
