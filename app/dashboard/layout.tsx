"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import Header from "@/components/Header";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const t = useTranslations();
  const router = useRouter();

  return (
    <div className="flex h-full w-full">
      <div className="flex w-[20rem] h-full"></div>
      <div className="flex grow overflow-hidden h-full">
        <div className="flex w-[24rem]">{children}</div>
      </div>
    </div>
  );
}
