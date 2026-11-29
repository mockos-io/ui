"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useProjects } from "@/app/dashboard/projects/context/ProjectsContext";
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

      <div className="w-full flex flex-col gap-2 pt-10">
        {projectsSidenavFilters.map((filter) => (
          <button
            key={filter.id}
            type="button"
            className="w-full h-10 flex gap-4 items-center border-r-4 "
            onClick={() => {}}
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
    </aside>
  );
}
