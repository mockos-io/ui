"use client";

import { useTranslations } from "next-intl";
import { useCallback } from "react";
import ProjectList from "@/app/dashboard/projects/_components/ProjectList";
import SideNav from "@/app/dashboard/projects/_components/SideNav";
import { useProjects } from "@/app/dashboard/projects/_context/ProjectsContext";
import Divider from "@/components/Divider";
import TextInput from "@/components/TextInput";
import useDebouncedState from "@/hooks/useDebouncedState";

export default function Projects() {
  const t = useTranslations();
  const { searchText, setSearchText } = useProjects();

  const updateSearch = useCallback(
    (value: string) => {
      setSearchText(value);
    },
    [setSearchText],
  );

  const [searchValue, setSearchValue] = useDebouncedState(
    searchText,
    updateSearch,
    300,
  );

  return (
    <div className="flex h-full w-full">
      <SideNav />
      <div className="flex gap-4 flex-col grow overflow-hidden h-full p-10">
        <div className="flex w-full gap-x-2">
          <div className="grow flex flex-col gap-1">
            <span className="text-[3rem] text-(--primary-color)">
              {t("PROJECTS.TITLE")}
            </span>
            <span className="text-[1rem] text-(--primary-color-low)">
              {t("PROJECTS.SUBTITLE")}
            </span>
          </div>
          <div className="flex w-64 items-end">
            <TextInput
              name="project-search"
              placeholder={t("PROJECTS.SEARCH_PROJECTS")}
              icon="/search.svg"
              value={searchValue}
              onChange={setSearchValue}
            />
          </div>
        </div>
        <Divider className="mb-10" />
        <ProjectList />
      </div>
    </div>
  );
}
