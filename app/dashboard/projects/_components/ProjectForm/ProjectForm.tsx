"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { type ReactNode, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import type { CreateProjectRequest } from "@/api/model/createProjectRequest";
import type { Project } from "@/api/model/project";
import Button from "@/components/Button";
import TextArea from "@/components/TextArea";
import TextInput from "@/components/TextInput";
import { InputVariant } from "@/enums/input-variant.enum";

type ProjectFormProps = {
  initialValues?: Pick<Project, "name" | "description">;
  isPending: boolean;
  submitLabel: string;
  onCancel: () => void;
  onSubmit: (data: CreateProjectRequest) => void;
  children?: ReactNode;
};

export default function ProjectForm({
  initialValues,
  isPending,
  submitLabel,
  onCancel,
  onSubmit,
  children,
}: ProjectFormProps) {
  const t = useTranslations();
  const schema = z.object({
    name: z.string().trim().min(1, t("COMMON.REQUIRED")).max(50),
    description: z.string().trim().max(500).optional(),
  });

  const {
    register,
    handleSubmit,
    setFocus,
    formState: { errors, isValid },
  } = useForm<CreateProjectRequest>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: {
      name: initialValues?.name ?? "",
      description: initialValues?.description ?? "",
    },
  });

  useEffect(() => {
    setFocus("name");
  }, [setFocus]);

  function submitProject({ name, description }: CreateProjectRequest) {
    if (isPending) return;
    onSubmit({ name, description: description || undefined });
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
          variant={InputVariant.PAGE}
          placeholder={t("PROJECTS.PROJECT_NAME_PLACEHOLDER")}
          inputProps={{ ...register("name"), maxLength: 100 }}
          error={errors.name?.message}
          disabled={isPending}
        />
        <TextArea
          title={t("PROJECTS.PROJECT_DESCRIPTION")}
          name="description"
          variant={InputVariant.PAGE}
          placeholder={t("PROJECTS.PROJECT_DESCRIPTION_PLACEHOLDER")}
          inputProps={{ ...register("description"), maxLength: 500 }}
          error={errors.description?.message}
          disabled={isPending}
        />
      </div>
      {children}
      <div className="flex justify-end gap-3 border-t border-(--border-color) px-6 py-4">
        <Button variant="ghost" onClick={onCancel} disabled={isPending}>
          {t("PROJECTS.CANCEL")}
        </Button>
        <Button
          type="submit"
          variant="primary-light"
          disabled={!isValid || isPending}
        >
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
