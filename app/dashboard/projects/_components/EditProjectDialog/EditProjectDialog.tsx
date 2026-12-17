"use client";

import { useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { Project } from "@/api/model/project";
import {
  getGetProjectsInfiniteQueryKey,
  usePutProjectsProjectId,
} from "@/api/projects";
import Dialog from "@/components/Dialog";
import { useToast } from "@/components/Toast/ToastProvider";
import { ToastType } from "@/components/Toast/ToastType";
import ProjectForm from "../ProjectForm";

type EditProjectDialogProps = {
  project: Pick<Project, "id" | "name" | "description">;
  onClose: () => void;
};

export default function EditProjectDialog({
  project,
  onClose,
}: EditProjectDialogProps) {
  const t = useTranslations();
  const queryClient = useQueryClient();

  const { showToast } = useToast();

  const { mutate: updateProject, isPending } = usePutProjectsProjectId({
    mutation: {
      onSuccess: (response) => {
        if (response.status !== 200) {
          showToast(
            t("PROJECTS.EDIT_ERROR"),
            5000,
            "/error.svg",
            ToastType.ERROR,
          );
          return;
        }

        queryClient.invalidateQueries({
          queryKey: getGetProjectsInfiniteQueryKey(),
        });
        showToast(t("PROJECTS.EDIT_SUCCESS"), 5000, "/success.svg");
        onClose();
      },
      onError: (error) => {
        showToast(
          error?.message || t("PROJECTS.EDIT_ERROR"),
          5000,
          "/error.svg",
          ToastType.ERROR,
        );
      },
    },
  });

  function closeDialog() {
    if (!isPending) onClose();
  }

  return (
    <Dialog
      open
      onClose={closeDialog}
      title={t("PROJECTS.EDIT_TITLE")}
      closeLabel={t("PROJECTS.CLOSE_DIALOG")}
    >
      <ProjectForm
        initialValues={project}
        isPending={isPending}
        submitLabel={t(isPending ? "PROJECTS.SAVING" : "PROJECTS.SAVE_CHANGES")}
        onCancel={closeDialog}
        onSubmit={(data) => updateProject({ projectId: project.id, data })}
      >
        <div className="w-full flex items-center gap-2 px-6 pb-6">
          <Image
            className="h-5 w-5"
            src="/info.svg"
            alt="Info"
            width={20}
            height={20}
          />
          <span className="text-[0.875rem] text-(--primary-color-low)">
            {t("PROJECTS.EDIT_INFO")}
          </span>
        </div>
      </ProjectForm>
    </Dialog>
  );
}
