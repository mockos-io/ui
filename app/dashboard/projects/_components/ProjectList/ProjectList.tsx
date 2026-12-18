"use client";

import { useTranslations } from "next-intl";
import { useMemo } from "react";
import { useGetProjectsInfinite } from "@/api/projects";
import ProjectListItem from "@/app/dashboard/projects/_components/ProjectListItem";
import { useProjects } from "@/app/dashboard/projects/_context/ProjectsContext";
import useInfiniteScroll from "@/hooks/useInfiniteScroll";

export default function ProjectList() {
  const t = useTranslations();
  const { searchText } = useProjects();

  const {
    data,
    isLoading,
    isError,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = useGetProjectsInfinite(
    { search: searchText, pageSize: 20 },
    {
      query: {
        initialPageParam: 0,
        getNextPageParam: (lastPage, pages) => {
          if (lastPage.status !== 200) return undefined;
          const loaded = pages.reduce(
            (count, page) =>
              count + (page.status === 200 ? page.data.projects.length : 0),
            0,
          );
          return loaded < lastPage.data.total ? pages.length : undefined;
        },
      },
    },
  );

  const projects = useMemo(
    () =>
      data?.pages.flatMap((page) =>
        page.status === 200 ? page.data.projects : [],
      ) ?? [],
    [data],
  );

  const sentinelRef = useInfiniteScroll({
    enabled: hasNextPage && !isFetchingNextPage,
    onLoadMore: fetchNextPage,
  });

  if (isLoading) return <ProjectGridSkeleton />;
  if (isError)
    return (
      <p role="alert" className="text-(--primary-color-low)">
        {t("COMMON.ERROR")}
      </p>
    );
  if (projects.length === 0)
    return (
      <p className="text-(--primary-color-low)">{t("PROJECTS.NO_PROJECTS")}</p>
    );

  return (
    <div className="grow overflow-y-auto">
      <div
        className="grid gap-4"
        style={{
          gridTemplateColumns: "repeat(auto-fill, minmax(18.75rem, 1fr))",
        }}
      >
        {projects.map((project) => (
          <ProjectListItem key={project.id} project={project} />
        ))}
        {isFetchingNextPage && <ProjectGridSkeletonCards />}
      </div>
      <div ref={sentinelRef} className="h-1" aria-hidden="true" />
    </div>
  );
}

function ProjectGridSkeleton() {
  return (
    <div
      className="grow overflow-y-auto"
      role="status"
      aria-busy="true"
      aria-label="Loading projects"
    >
      <ProjectGridSkeletonCards />
    </div>
  );
}

function ProjectGridSkeletonCards() {
  return (
    <div
      className="grid gap-4"
      style={{
        gridTemplateColumns: "repeat(auto-fill, minmax(18.75rem, 1fr))",
      }}
      aria-hidden="true"
    >
      {Array.from({ length: 6 }, (_, index) => index + 1).map((slot) => (
        <div
          key={`project-skeleton-${slot}`}
          className="min-h-40 animate-pulse rounded-lg border border-(--border-color) bg-(--sidenav-background) p-5 flex flex-col gap-4"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="h-5 w-2/3 rounded bg-(--background-color-light)" />
            <div className="h-6 w-14 rounded-full bg-(--background-color-light)" />
          </div>
          <div className="flex flex-col gap-2">
            <div className="h-3 w-full rounded bg-(--background-color-light)" />
            <div className="h-3 w-4/5 rounded bg-(--background-color-light)" />
          </div>
          <div className="mt-auto h-3 w-1/3 rounded bg-(--background-color-light)" />
        </div>
      ))}
    </div>
  );
}
