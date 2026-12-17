"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { HEADER_BUTTONS } from "@/constants/header.constants";
import styles from "./Header.module.css";

export default function Header() {
  const t = useTranslations();
  const router = useRouter();
  const pathname = usePathname();
  const [hoveredRoute, setHoveredRoute] = useState<string | null>(null);

  const buttonClasses = useMemo(
    () =>
      HEADER_BUTTONS.map((headerButton) => {
        const isSelectedRoute =
          pathname === headerButton.route ||
          pathname.startsWith(`${headerButton.route}/`);
        const isActive =
          isSelectedRoute &&
          (!hoveredRoute || hoveredRoute === headerButton.route);

        return `${styles.button} ${isActive ? styles.active : ""}`;
      }),
    [hoveredRoute, pathname],
  );

  return (
    <header className="w-full h-16 flex pl-6 pr-6 items-center border-b border-(--border-color)">
      <Image
        className="h-10 w-10"
        src="/mockos-logo.svg"
        alt="Mockos"
        width={40}
        height={40}
        onClick={() => router.push("/")}
      />

      <div className="h-full flex grow overflow-hidden pl-10 pr-10 gap-6">
        {HEADER_BUTTONS.map((headerButton, index) => (
          <button
            key={headerButton.title}
            type="button"
            tabIndex={0}
            onClick={() => router.push(headerButton.route)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                router.push(headerButton.route);
              }
            }}
            onMouseEnter={() => setHoveredRoute(headerButton.route)}
            onMouseLeave={() => setHoveredRoute(null)}
            className={buttonClasses[index]}
          >
            {t(headerButton.title)}
          </button>
        ))}
      </div>

      <div className="h-full flex gap-4 items-center">
        <Image
          className="h-5 w-5"
          src="/notification.svg"
          alt="Notification icon"
          width={20}
          height={20}
        />

        <Image
          className="h-5 w-5"
          src="/help.svg"
          alt="Notification icon"
          width={20}
          height={20}
        />
      </div>
    </header>
  );
}
