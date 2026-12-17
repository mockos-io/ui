"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import {
  getGetProjectsInfiniteQueryKey,
  usePostProjects,
} from "@/api/projects";
import { useToast } from "@/components/Toast/ToastProvider";
import { ToastType } from "@/components/Toast/ToastType";
import ProjectForm from "../ProjectForm";

type CreateProjectDialogProps = {
  onCancel: () => void;
  onCreated: (projectId: number) => void;
};

export default function CreateProjectDialog({
  onCancel,
  onCreated,
}: CreateProjectDialogProps) {
  const t = useTranslations();
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  const { mutate: createProject, isPending } = usePostProjects({
    mutation: {
      onSuccess: async (response) => {
        if (response.status !== 200) {
          showToast(
            t("PROJECTS.CREATE_ERROR"),
            5000,
            "/error.svg",
            ToastType.ERROR,
          );
          return;
        }

        await queryClient.invalidateQueries({
          queryKey: getGetProjectsInfiniteQueryKey(),
        });

        showToast(t("PROJECTS.CREATE_SUCCESS"), 5000, "/success.svg");
        onCreated(response.data.id);
      },
      onError: (error) => {
        showToast(
          error?.message || t("COMMON.ERROR"),
          5000,
          "/error.svg",
          ToastType.ERROR,
        );
      },
    },
  });

  return (
    <ProjectForm
      isPending={isPending}
      submitLabel={t(
        isPending ? "PROJECTS.CREATING" : "PROJECTS.CREATE_ACTION",
      )}
      onCancel={onCancel}
      onSubmit={(data) => createProject({ data })}
    />
  );
}
