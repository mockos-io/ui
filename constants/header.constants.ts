import type { HeaderButtonType } from "@/types/header.types";

export const PROJECTS_HEADER_BUTTON: HeaderButtonType = {
  title: "PROJECTS",
  route: "/dashboard/projects",
};

export const PROJECT_HEADER_BUTTONS: HeaderButtonType[] = [
  {
    title: "ENDPOINTS",
    route: "endpoints",
  },
  {
    title: "TOKENS",
    route: "tokens",
  },
  {
    title: "MEMBERS",
    route: "members",
  },
];
