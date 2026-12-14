"use client";

import { useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { MemberRole } from "@/api/model/memberRole";
import type { ProjectListItem as ProjectListItemType } from "@/api/model/projectListItem";
import {
  getGetProjectsInfiniteQueryKey,
  useDeleteProjectsProjectId,
} from "@/api/projects";
import { ProjectActionEnum } from "@/app/dashboard/projects/_enum/projects.enum";
import ConfirmationDialog from "@/components/ConfirmationDialog";
import Divider from "@/components/Divider";
import Menu from "@/components/Menu";
import { useToast } from "@/components/Toast/ToastProvider";
import { ToastType } from "@/components/Toast/ToastType";
import { useProjects } from "../../_context/ProjectsContext";
import EditProjectDialog from "../EditProjectDialog";

export default function ProjectListItem({
  project,
}: {
  project: ProjectListItemType;
}) {
  const t = useTranslations();

  return (
    <div className="rounded-lg border border-(--border-color) bg-(--card-background) p-4 flex flex-col gap-4">
      <div className="flex items-start gap-2">
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="wrap-anywhere text-(--primary-color) text-2xl">
            {project.name}
          </span>
          <span className="text-(--primary-color-low) text-[0.75rem]">
            {project.role}
          </span>
        </div>
        <ProjectActions project={project} />
      </div>

      {project.forkedFromId && (
        <div className="w-fit flex items-center gap-1 rounded-sm border border-[#C0C1FF33] bg-[#C0C1FF1A] px-1 font-(family-name:--font-jetbrains-mono) text-[#C0C1FF] text-[11px]">
          <Image
            className="h-3 w-3"
            src="/fork-right.svg"
            alt="Fork"
            width={8}
            height={8}
          />
          {project.forkedFromName}
        </div>
      )}

      <div className="flex grow w-full">
        {project.description && (
          <span className="text-(--primary-color-low) text-sm">
            {project.description}
          </span>
        )}
      </div>

      <div className="flex w-full flex-col gap-2">
        <Divider />
        <div className="w-full flex items-center gap-1">
          <Image
            className="h-4 w-4"
            src="/route.svg"
            alt="Roue"
            width={16}
            height={16}
          />
          <span className="text-(--primary-color-low) text-sm ">
            {project.routesCount}
          </span>
          <span className="text-(--primary-color-low) text-sm ">
            {t("PROJECTS.ROUTES")}
          </span>
        </div>
      </div>
    </div>
  );
}

function ProjectActions({ project }: { project: ProjectListItemType }) {
  const t = useTranslations();
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const { setSelectedProjectId } = useProjects();
  const [activeDialog, setActiveDialog] = useState<ProjectActionEnum | null>(
    null,
  );

  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const canEdit = project.role === MemberRole.ADMIN;

  const { mutate: deleteProject, isPending } = useDeleteProjectsProjectId({
    mutation: {
      onSuccess: (response) => {
        if (response.status !== 200) {
          showToast(
            t("PROJECTS.DELETE_ERROR"),
            5000,
            "/error.svg",
            ToastType.ERROR,
          );
          return;
        }

        setSelectedProjectId((id) => (id === project.id ? null : id));
        queryClient.invalidateQueries({
          queryKey: getGetProjectsInfiniteQueryKey(),
        });

        showToast(t("PROJECTS.DELETE_SUCCESS"), 5000, "/success.svg");
        closeDialog();
      },
      onError: (error) => {
        showToast(
          error?.message || t("PROJECTS.DELETE_ERROR"),
          5000,
          "/error.svg",
          ToastType.ERROR,
        );
      },
    },
  });

  function closeDialog() {
    setActiveDialog(null);
    menuButtonRef.current?.focus();
  }

  return (
    <>
      <Menu
        triggerLabel={t("PROJECTS.ACTIONS", { project: project.name })}
        trigger={<Image src="/more.svg" alt="" width={18} height={18} />}
        triggerRef={menuButtonRef}
        items={[
          {
            id: ProjectActionEnum.EDIT,
            label: t("PROJECTS.EDIT"),
            icon: <Image src="/edit.svg" alt="" width={18} height={18} />,
            disabled: !canEdit,
            title: canEdit ? undefined : t("PROJECTS.EDIT_ADMIN_ONLY"),
            opensDialog: true,
            onSelect: () => setActiveDialog(ProjectActionEnum.EDIT),
          },
          {
            id: ProjectActionEnum.DELETE,
            label: t("PROJECTS.DELETE"),
            icon: <Image src="/delete.svg" alt="" width={18} height={18} />,
            opensDialog: true,
            onSelect: () => setActiveDialog(ProjectActionEnum.DELETE),
          },
        ]}
      />
      {activeDialog === ProjectActionEnum.EDIT && (
        <EditProjectDialog project={project} onClose={closeDialog} />
      )}
      {activeDialog === ProjectActionEnum.DELETE && (
        <ConfirmationDialog
          open={true}
          variant="alert"
          title={t("PROJECTS.DELETE_TITLE")}
          message={t("PROJECTS.DELETE_CONFIRMATION", { project: project.name })}
          additionalInfo={t("PROJECTS.DELETE_ADDITIONAL_INFO")}
          cancelLabel={t("PROJECTS.CANCEL")}
          confirmLabel={t(
            isPending ? "PROJECTS.DELETING" : "PROJECTS.DELETE_ACTION",
          )}
          closeLabel={t("PROJECTS.CLOSE_DIALOG")}
          isLoading={isPending}
          onCancel={closeDialog}
          onConfirm={() => deleteProject({ projectId: project.id })}
        />
      )}
    </>
  );
}
