import { ProjectSidenavFiltersEnum } from "@/enums/projects.enum";
import type { ProjectSidenavFilters } from "@/types/projects.types";

export const projectsSidenavFilters: ProjectSidenavFilters[] = [
  {
    id: ProjectSidenavFiltersEnum.ALL,
    icon: "/folder.svg",
    title: "PROJECTS.TITLE",
  },
  {
    id: ProjectSidenavFiltersEnum.RECENT,
    icon: "/recent.svg",
    title: "PROJECTS.RECENT",
  },
  {
    id: ProjectSidenavFiltersEnum.STARRED,
    icon: "/star.svg",
    title: "PROJECTS.RECENT",
  },
  {
    id: ProjectSidenavFiltersEnum.FORKED,
    icon: "/fork.svg",
    title: "PROJECTS.FORKED",
  },
];
