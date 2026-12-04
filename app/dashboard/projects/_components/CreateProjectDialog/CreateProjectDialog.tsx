"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { z } from "zod";
import type { CreateProjectRequest } from "@/api/model/createProjectRequest";
import {
  getGetProjectsInfiniteQueryKey,
  usePostProjects,
} from "@/api/projects";
import Button from "@/components/Button";
import TextArea from "@/components/TextArea";
import TextInput from "@/components/TextInput";
import { useToast } from "@/components/Toast/ToastProvider";
import { ToastType } from "@/components/Toast/ToastType";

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

  const createProjectSchema = z.object({
    name: z.string().trim().min(1, t("COMMON.REQUIRED")).max(50),
    description: z.string().trim().max(500).optional(),
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<CreateProjectRequest>({
    resolver: zodResolver(createProjectSchema),
    mode: "onTouched",
    defaultValues: { name: "", description: "" },
  });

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
          error.message || t("COMMON.ERROR"),
          5000,
          "/error.svg",
          ToastType.ERROR,
        );
      },
    },
  });

  function submitProject(values: CreateProjectRequest) {
    createProject({
      data: {
        name: values.name,
        ...(values.description ? { description: values.description } : {}),
      },
    });
  }

  return (
    <form
      onSubmit={handleSubmit(submitProject)}
      className="box-border h-auto w-120 max-w-[calc(100vw-2rem)] flex flex-col"
      noValidate
    >
      <div className="flex flex-col gap-6 p-6">
        <TextInput
          title={t("PROJECTS.PROJECT_NAME")}
          name="name"
          placeholder={t("PROJECTS.PROJECT_NAME_PLACEHOLDER")}
          inputProps={{ ...register("name"), maxLength: 100 }}
          error={errors.name?.message}
          disabled={isPending}
        />
        <TextArea
          title={t("PROJECTS.PROJECT_DESCRIPTION")}
          name="description"
          placeholder={t("PROJECTS.PROJECT_DESCRIPTION_PLACEHOLDER")}
          inputProps={{ ...register("description"), maxLength: 500 }}
          error={errors.description?.message}
          disabled={isPending}
        />
      </div>
      <div className="flex justify-end gap-3 border-t border-(--border-color) px-6 py-4">
        <Button variant="ghost" onClick={onCancel}>
          {t("PROJECTS.CANCEL")}
        </Button>
        <Button
          type="submit"
          variant="primary-light"
          disabled={!isValid || isPending}
        >
          {isPending ? t("PROJECTS.CREATING") : t("PROJECTS.CREATE_ACTION")}
        </Button>
      </div>
    </form>
  );
}
