"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";
import type { ProjectListItem as ProjectListItemType } from "@/api/model/projectListItem";
import Divider from "@/components/Divider";

export default function ProjectListItem({
  project,
}: {
  project: ProjectListItemType;
}) {
  const t = useTranslations();

  return (
    <article className="rounded-lg border border-(--border-color) bg-(--card-background) p-4 flex flex-col gap-4">
      <div className="flex items-start gap-2">
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="wrap-anywhere text-(--primary-color) text-2xl">
            {project.name}
          </span>
          <span className="text-(--primary-color-low) text-[0.75rem]">
            {project.role}
          </span>
        </div>
        <ProjectActions projectName={project.name} />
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
    </article>
  );
}

function ProjectActions({ projectName }: { projectName: string }) {
  const t = useTranslations("PROJECTS");
  const menuId = useId();
  const menuContainerRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    function closeOnOutsideClick(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !menuContainerRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  return (
    <div className="relative shrink-0" ref={menuContainerRef}>
      <button
        type="button"
        aria-label={t("ACTIONS", { project: projectName })}
        aria-expanded={isOpen}
        aria-controls={menuId}
        className="flex size-7 cursor-pointer items-center justify-center rounded-sm hover:bg-(--background-color-light) focus-visible:outline-2 focus-visible:outline-(--secondary-color-light)"
        onClick={() => setIsOpen((open) => !open)}
      >
        <Image src="/more.svg" alt="" width={18} height={18} />
      </button>

      <ul
        id={menuId}
        hidden={!isOpen}
        className="absolute right-0 top-full z-10 mt-1 min-w-32 rounded-md border border-(--border-color) bg-(--background-color-light) p-1 text-sm text-(--primary-color) shadow-lg"
      >
        <li className="flex items-center gap-2 px-2 py-1.5">
          <Image src="/edit.svg" alt="" width={18} height={18} />
          <span>{t("EDIT")}</span>
        </li>
        <li className="flex items-center gap-2 px-2 py-1.5">
          <Image src="/delete.svg" alt="" width={18} height={18} />
          <span>{t("DELETE")}</span>
        </li>
      </ul>
    </div>
  );
}
