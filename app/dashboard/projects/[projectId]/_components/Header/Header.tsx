"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { useMemo } from "react";
import { useAuth } from "@/app/dashboard/_context/AuthContext";
import Avatar from "@/components/Avatar";
import {
  PROJECT_HEADER_BUTTONS,
  PROJECTS_HEADER_BUTTON,
} from "@/constants/header.constants";
import styles from "./Header.module.css";

export default function Header() {
  const t = useTranslations("HEADER");

  const { projectId } = useParams<{ projectId?: string }>();
  const { user } = useAuth();

  const pathname = usePathname();

  const buttons = useMemo(
    () =>
      projectId
        ? [
            PROJECTS_HEADER_BUTTON,
            ...PROJECT_HEADER_BUTTONS.map(({ title, route }) => ({
              title,
              route: `${PROJECTS_HEADER_BUTTON.route}/${projectId}/${route}`,
            })),
          ]
        : [PROJECTS_HEADER_BUTTON],
    [projectId],
  );

  return (
    <header className="w-full h-16 flex pl-6 pr-6 items-center border-b border-(--border-color)">
      <Link href="/dashboard/projects" className="shrink-0">
        <Image
          className="h-10 w-10"
          src="/mockos-logo.svg"
          alt="Mockos"
          width={40}
          height={40}
        />
      </Link>

      <nav className="h-full flex grow min-w-0 overflow-x-auto px-3 gap-3 sm:px-10 sm:gap-6">
        {buttons.map(({ title, route }) => {
          const isCurrentPage = pathname === route;
          const isActive =
            isCurrentPage ||
            (route !== PROJECTS_HEADER_BUTTON.route &&
              pathname.startsWith(`${route}/`));

          return (
            <Link
              key={route}
              href={route}
              aria-current={isCurrentPage ? "page" : undefined}
              className={`${styles.button} ${isActive ? styles.active : ""}`}
            >
              {t(title)}
            </Link>
          );
        })}
      </nav>

      <div className="h-full flex gap-3 items-center">
        <button
          type="button"
          className="h-full w-12 flex justify-center items-center cursor-pointer"
        >
          <Image
            className="h-5 w-5"
            src="/notification.svg"
            alt="Notification icon"
            width={20}
            height={20}
          />
        </button>

        <button
          type="button"
          className="h-full w-12 flex justify-center items-center cursor-pointer"
        >
          <Image
            className="h-5 w-5"
            src="/help.svg"
            alt="Notification icon"
            width={20}
            height={20}
          />
        </button>

        {user && (
          <div className="h-full w-12 flex justify-center items-center">
            <Avatar
              mode="image"
              title={user.name}
              subtitle={user.email}
              popoverPosition="bottom-end"
            />
          </div>
        )}
      </div>
    </header>
  );
}
