"use client";

import {
  createContext,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
  useContext,
  useMemo,
  useState,
} from "react";
import type { ProjectListItem } from "@/api/model/projectListItem";
import { useGetProjectsInfinite } from "@/api/projects";
import { ProjectSidenavFiltersEnum } from "@/enums/projects.enum";

type ProjectsContextValue = {
  projects: ProjectListItem[];
  isLoading: boolean;
  isError: boolean;
  isFetchingNextPage: boolean;
  hasNextPage: boolean;
  fetchNextPage: () => void;
  searchText: string;
  setSearchText: Dispatch<SetStateAction<string>>;
  selectedProjectId: number | null;
  setSelectedProjectId: Dispatch<SetStateAction<number | null>>;
  selectedSidenavFilter: ProjectSidenavFiltersEnum;
  setSelectedSidenavFilter: Dispatch<SetStateAction<ProjectSidenavFiltersEnum>>;
};

const ProjectsContext = createContext<ProjectsContextValue | null>(null);

export function ProjectsProvider({ children }: { children: ReactNode }) {
  const [searchText, setSearchText] = useState("");
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(
    null,
  );
  const [selectedSidenavFilter, setSelectedSidenavFilter] =
    useState<ProjectSidenavFiltersEnum>(ProjectSidenavFiltersEnum.ALL);

  const {
    data,
    isLoading,
    isError,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = useGetProjectsInfinite(
    { search: searchText, pageSize: 20 },
    {
      query: {
        initialPageParam: 0,
        getNextPageParam: (lastPage, pages) => {
          if (lastPage.status !== 200) return undefined;
          const loaded = pages.reduce(
            (count, page) =>
              count + (page.status === 200 ? page.data.projects.length : 0),
            0,
          );
          return loaded < lastPage.data.total ? pages.length : undefined;
        },
      },
    },
  );

  const projects = useMemo(
    () =>
      data?.pages.flatMap((page) =>
        page.status === 200 ? page.data.projects : [],
      ) ?? [],
    [data],
  );

  return (
    <ProjectsContext.Provider
      value={{
        projects,
        isLoading,
        isError,
        isFetchingNextPage,
        hasNextPage: Boolean(hasNextPage),
        fetchNextPage,
        searchText,
        setSearchText,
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
