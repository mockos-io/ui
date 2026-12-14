"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useAuth } from "@/app/dashboard/_context/AuthContext";
import CreateProjectDialog from "@/app/dashboard/projects/_components/CreateProjectDialog";
import { useProjects } from "@/app/dashboard/projects/_context/ProjectsContext";
import Avatar from "@/components/Avatar";
import Button from "@/components/Button";
import Dialog from "@/components/Dialog";
import Divider from "@/components/Divider";
import { projectsSidenavFilters } from "@/constants/projects.constans";

export default function SideNav() {
  const t = useTranslations();
  const router = useRouter();
  const { user, isLoading } = useAuth();
  const {
    selectedSidenavFilter,
    setSelectedSidenavFilter,
    setSelectedProjectId,
  } = useProjects();

  const [collapsed, setCollapsed] = useState(false);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  return (
    <aside
      className={`h-full flex flex-col gap-6 py-6 ${collapsed ? "w-16 px-2" : "w-[20rem] px-4"} d-flex bg-(--sidenav-background) border border-(--border-color)`}
    >
      <div
        className={`w-full flex ${collapsed ? "justify-center" : "justify-start"}`}
      >
        <Image
          className="h-10 w-10 cursor-pointer"
          src="/mockos-logo.svg"
          alt="Mockos"
          width={40}
          height={40}
          onClick={() => router.push("/")}
        />
      </div>

      <div className="w-full grow overflow-auto flex flex-col gap-2 pt-4 text-[1rem] text-(--secondary-color-light)">
        {projectsSidenavFilters.map((filter) => (
          <button
            key={filter.id}
            type="button"
            className={`group w-full min-h-10 ${collapsed ? "justify-center" : "pl-4 pr-2"} h-10 flex gap-4 items-center cursor-pointer border-r-4 ${filter.id === selectedSidenavFilter ? "border-(--secondary-color-light)" : "border-(--sidenav-background)"}`}
            onClick={() => setSelectedSidenavFilter(filter.id)}
          >
            <Image
              className="h-5 w-5"
              src={filter.icon}
              alt="Mockos"
              width={5}
              height={5}
            />
            {!collapsed && (
              <span className="group-hover:underline">{t(filter.title)}</span>
            )}
          </button>
        ))}
      </div>

      <div
        className={`w-full ${collapsed ? "px-0" : "px-2"} flex justify-center items-center`}
      >
        <Button
          className="w-full px-0!"
          variant="primary-light"
          onClick={() => setIsCreateDialogOpen(true)}
        >
          {!collapsed && t("PROJECTS.NEW_PROJECT")}

          {collapsed && (
            <Image
              className="h-6 w-6"
              src="/new-project.svg"
              alt="New project"
              width={24}
              height={24}
            />
          )}
        </Button>
      </div>

      <Dialog
        open={isCreateDialogOpen}
        onClose={() => setIsCreateDialogOpen(false)}
        title={t("PROJECTS.CREATE_TITLE")}
        closeLabel={t("PROJECTS.CLOSE_DIALOG")}
      >
        <CreateProjectDialog
          onCancel={() => setIsCreateDialogOpen(false)}
          onCreated={(projectId) => {
            setSelectedProjectId(projectId);
            setIsCreateDialogOpen(false);
          }}
        />
      </Dialog>

      {(isLoading || user) && (
        <div
          className={`w-full h-15 shrink-0 ${collapsed ? "px-0" : "px-2"} flex justify-center items-center`}
        >
          {isLoading && !user && (
            <div
              aria-hidden="true"
              className={`flex items-center motion-safe:animate-pulse ${collapsed ? "" : "h-full w-full gap-4 rounded-sm bg-(--avatar-card-background-transparent) p-2"}`}
            >
              <div className="size-8 shrink-0 rounded-xl bg-(--border-color)" />
              {!collapsed && (
                <div className="flex grow flex-col gap-1.5">
                  <div className="h-3 w-1/2 rounded bg-(--border-color)" />
                  <div className="h-2.5 w-3/4 rounded bg-(--border-color)" />
                </div>
              )}
            </div>
          )}

          {!isLoading && user && (
            <Avatar
              mode={collapsed ? "image" : "card"}
              title={user.name}
              subtitle={user.email}
              popoverPosition="right"
            />
          )}
        </div>
      )}

      <Divider />

      <div className="w-full px-2 flex flex-col gap-1 justify-center items-center">
        <button
          type="button"
          className={`group ${collapsed ? "px-0 flex justify-center items-center" : "px-2"} w-full h-7 flex gap-4 items-center cursor-pointer`}
        >
          <Image
            className="h-5 w-5"
            src="/docs.svg"
            alt="Docs"
            width={5}
            height={5}
          />
          {!collapsed && (
            <span className="text-[0.875rem] text-(--primary-color-low) group-hover:underline">
              {t("PROJECTS.DOCS")}
            </span>
          )}
        </button>

        <button
          type="button"
          className={`group ${collapsed ? "p-0 flex justify-center items-center" : "px-2"} w-full h-7 flex gap-4 items-center cursor-pointer`}
        >
          <Image
            className="h-5 w-5"
            src="/signal.svg"
            alt="API Status"
            width={5}
            height={5}
          />
          {!collapsed && (
            <span className="text-[0.875rem] text-(--primary-color-low) group-hover:underline">
              {t("PROJECTS.API_STATUS")}
            </span>
          )}
        </button>

        <button
          type="button"
          className={`group ${collapsed ? "px-0 flex justify-center items-center" : "px-2"} w-full h-7 flex gap-4 items-center cursor-pointer`}
          onClick={() => setCollapsed(!collapsed)}
        >
          <Image
            className="h-5 w-5"
            src={collapsed ? "/collapse-right.svg" : "/collapse-left.svg"}
            alt="API Status"
            width={5}
            height={5}
          />
          {!collapsed && (
            <span className="text-[0.875rem] text-(--primary-color-low) group-hover:underline">
              {t("PROJECTS.COLLAPSE")}
            </span>
          )}
        </button>
      </div>
    </aside>
  );
}
