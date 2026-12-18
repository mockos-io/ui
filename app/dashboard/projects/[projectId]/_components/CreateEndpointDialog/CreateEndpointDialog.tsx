"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { useId } from "react";
import { useController, useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { getGetProjectsInfiniteQueryKey } from "@/api/projects";
import {
  getGetProjectsProjectIdRoutesQueryKey,
  usePostProjectsProjectIdRoutes,
} from "@/api/routes";
import { methodOptions } from "@/app/dashboard/projects/[projectId]/_constants/endpoint-methods.constants";
import { EndpointMethod } from "@/app/dashboard/projects/[projectId]/_enum/endpoint-methods.enum";
import Button from "@/components/Button";
import Dialog from "@/components/Dialog";
import Select from "@/components/Select";
import TextInput from "@/components/TextInput";
import { useToast } from "@/components/Toast/ToastProvider";
import { ToastType } from "@/components/Toast/ToastType";
import Toggle from "@/components/Toggle";
import { InputVariant } from "@/enums/input-variant.enum";
import { useProject } from "../../_context/ProjectContext";

const endpointPathPattern = /^\/[a-zA-Z0-9{}_-]*(?:\/[a-zA-Z0-9{}_-]+)*$/;

type CreateEndpointDialogProps = {
  onClose: () => void;
};

export default function CreateEndpointDialog({
  onClose,
}: CreateEndpointDialogProps) {
  const t = useTranslations();
  const { projectId } = useProject();
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const enabledLabelId = useId();
  const enabledDescriptionId = `${enabledLabelId}-description`;

  const schema = z.discriminatedUnion("folder", [
    z.object({
      folder: z.literal(false),
      name: z.string().trim().min(1, t("COMMON.REQUIRED")),
      method: z.enum(Object.values(EndpointMethod)),
      endpoint: z
        .string()
        .trim()
        .min(1, t("COMMON.REQUIRED"))
        .regex(endpointPathPattern, t("ENDPOINTS.INVALID_PATH")),
      enabled: z.boolean(),
    }),
    z.object({
      folder: z.literal(true),
      name: z.string().trim().min(1, t("COMMON.REQUIRED")),
    }),
  ]);

  const { mutate: createEndpoint, isPending } = usePostProjectsProjectIdRoutes({
    mutation: {
      onSuccess: async (_response, { data }) => {
        await Promise.all([
          queryClient.invalidateQueries({
            queryKey: getGetProjectsProjectIdRoutesQueryKey(projectId),
          }),
          queryClient.invalidateQueries({
            queryKey: getGetProjectsInfiniteQueryKey(),
          }),
        ]);
        showToast(
          t(
            data.folder
              ? "ENDPOINTS.FOLDER_CREATED"
              : "ENDPOINTS.ROUTE_CREATED",
          ),
          5000,
          "/success.svg",
        );
        onClose();
      },
      onError: (error) => {
        showToast(
          error?.message || t("ENDPOINTS.CREATE_ERROR"),
          5000,
          "/error.svg",
          ToastType.ERROR,
        );
      },
    },
  });

  const {
    control,
    getFieldState,
    handleSubmit,
    register,
    formState: { errors, isValid },
  } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: {
      folder: false,
      name: "",
      method: EndpointMethod.GET,
      endpoint: "",
      enabled: true,
    },
  });

  const { field: folderField } = useController({ control, name: "folder" });
  const { field: methodField } = useController({ control, name: "method" });

  const isRoute = !folderField.value;
  const enabled = useWatch({ control, name: "enabled" });
  const endpointError = getFieldState("endpoint").error;

  function submitEndpoint(data: z.infer<typeof schema>) {
    if (isPending) return;

    createEndpoint({ projectId, data });
  }

  return (
    <Dialog
      open
      onClose={() => {
        if (!isPending) onClose();
      }}
      title={t("ENDPOINTS.CREATE_TITLE")}
      closeLabel={t("PROJECTS.CLOSE_DIALOG")}
    >
      <form
        className="flex w-120 flex-col"
        onSubmit={handleSubmit(submitEndpoint)}
        noValidate
      >
        <div className="flex flex-col gap-6 p-6">
          <Toggle
            label={t("ENDPOINTS.TYPE")}
            options={[
              { label: t("ENDPOINTS.ROUTE"), value: false },
              { label: t("ENDPOINTS.FOLDER"), value: true },
            ]}
            name={folderField.name}
            value={folderField.value}
            onBlur={folderField.onBlur}
            onChange={folderField.onChange}
            disabled={isPending}
          />

          <TextInput
            title={t(isRoute ? "ENDPOINTS.NAME" : "ENDPOINTS.FOLDER_NAME")}
            name="name"
            placeholder={t(
              isRoute
                ? "ENDPOINTS.NAME_PLACEHOLDER"
                : "ENDPOINTS.FOLDER_NAME_PLACEHOLDER",
            )}
            variant={InputVariant.PAGE}
            inputProps={{ ...register("name") }}
            error={errors.name?.message}
            disabled={isPending}
          />

          {isRoute && (
            <>
              <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] items-start gap-3">
                <Select
                  label={t("ENDPOINTS.METHOD")}
                  options={methodOptions}
                  name={methodField.name}
                  value={methodField.value}
                  onBlur={methodField.onBlur}
                  onChange={methodField.onChange}
                  disabled={isPending}
                />
                <TextInput
                  title={t("ENDPOINTS.PATH")}
                  name="endpoint"
                  variant={InputVariant.PAGE}
                  placeholder={t("ENDPOINTS.PATH_PLACEHOLDER")}
                  inputProps={{
                    ...register("endpoint"),
                  }}
                  error={endpointError?.message}
                  disabled={isPending}
                />
              </div>

              <label className="flex h-15 cursor-pointer items-center justify-between gap-4 rounded-md border border-(--border-color) bg-(--sidenav-background) px-3 text-(--primary-color) has-disabled:cursor-not-allowed">
                <span className="flex h-full flex-col justify-center">
                  <span
                    id={enabledLabelId}
                    className="text-[0.875rem] text-(--primary-color)"
                  >
                    {t("ENDPOINTS.ENABLED")}
                  </span>
                  <span
                    id={enabledDescriptionId}
                    className="text-[0.75rem] text-(--primary-color-low)"
                  >
                    {t("ENDPOINTS.ENABLED_SUBTITLE")}
                  </span>
                </span>
                <span className="flex shrink-0">
                  <input
                    type="checkbox"
                    role="switch"
                    aria-checked={enabled}
                    aria-labelledby={enabledLabelId}
                    aria-describedby={enabledDescriptionId}
                    className="peer sr-only"
                    disabled={isPending}
                    {...register("enabled")}
                  />
                  <span
                    aria-hidden="true"
                    className="relative h-6 w-11 rounded-full border border-(--border-color) bg-(--background-color) transition-colors before:absolute before:top-0.5 before:left-0.5 before:size-4.5 before:rounded-full before:bg-(--primary-color) before:transition-transform peer-checked:bg-(--secondary-color) peer-checked:before:translate-x-5 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-(--button-focus) peer-disabled:opacity-50"
                  />
                </span>
              </label>
            </>
          )}
        </div>

        <div className="flex justify-end gap-3 border-t border-(--border-color) px-6 py-4">
          <Button variant="ghost" onClick={onClose} disabled={isPending}>
            {t("PROJECTS.CANCEL")}
          </Button>
          <Button
            type="submit"
            variant="primary-light"
            disabled={!isValid || isPending}
          >
            {t(isPending ? "ENDPOINTS.CREATING" : "ENDPOINTS.CREATE_ACTION")}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
