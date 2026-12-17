import type { ReactNode } from "react";
import { ProjectsProvider } from "./_context/ProjectsContext";

export default function ProjectsLayout({ children }: { children: ReactNode }) {
  return <ProjectsProvider>{children}</ProjectsProvider>;
}
