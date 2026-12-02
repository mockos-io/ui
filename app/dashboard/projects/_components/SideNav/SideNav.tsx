"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useProjects } from "@/app/dashboard/projects/context/ProjectsContext";
import Button from "@/components/Button";
import { projectsSidenavFilters } from "@/constants/projects.constans";

export default function SideNav() {
  const t = useTranslations();
  const router = useRouter();
  const { selectedSidenavFilter, setSelectedSidenavFilter } = useProjects();

  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`h-full flex flex-col px-4 py-6 ${collapsed ? "w-15" : "w-[20rem]"} d-flex bg-(--sidenav-background) border border-(--border-color)`}
    >
      <Image
        className="h-10 w-10"
        src="/mockos-logo.svg"
        alt="Mockos"
        width={40}
        height={40}
        onClick={() => router.push("/")}
      />

      <div className="w-full grow overflow-auto flex flex-col gap-2 pt-10 text-[1rem] text-(--secondary-color-light)">
        {projectsSidenavFilters.map((filter) => (
          <button
            key={filter.id}
            type="button"
            className={`w-full pl-4 pr-2 h-10 flex gap-4 items-center ${filter.id === selectedSidenavFilter ? "border-r-4 rounded-sm bg-(--sidenav-selected-background)" : ""}`}
            onClick={() => setSelectedSidenavFilter(filter.id)}
          >
            <Image
              className="h-5 w-5"
              src={filter.icon}
              alt="Mockos"
              width={5}
              height={5}
            />
            <span>{t(filter.title)}</span>
          </button>
        ))}
      </div>

      <div className="w-full px-2 flex justify-center items-center">
        <Button className="w-full" variant="primary-light">
          {t("PROJECTS.NEW_PROJECT")}
        </Button>
      </div>
    </aside>
  );
}
