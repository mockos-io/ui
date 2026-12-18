"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useCallback, useState } from "react";
import Button from "@/components/Button";
import Divider from "@/components/Divider";
import TextInput from "@/components/TextInput";
import useDebouncedState from "@/hooks/useDebouncedState";
import CreateEndpointDialog from "../CreateEndpointDialog";

export default function EndpointsList() {
  const t = useTranslations();

  const [searchText, setSearchText] = useState("");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const updateSearch = useCallback((value: string) => {
    setSearchText(value);
  }, []);

  const [searchValue, setSearchValue] = useDebouncedState(
    searchText,
    updateSearch,
    300,
  );

  return (
    <aside className="h-full flex flex-col w-[20rem] max-w-full shrink-0 border-r border-(--border-color) p-4 text-(--primary-color)">
      <div className="flex w-full items-center justify-between">
        <h2 className="text-[1rem] text-(--primary-color)">
          {t("ENDPOINTS.TITLE")}
        </h2>

        <div className="flex items-center gap-3">
          <Button
            variant="secondary"
            className="size-10.5 shrink-0 rounded-none! p-0!"
          >
            <Image
              className="size-5"
              src="/import.svg"
              alt="import swagger"
              width={20}
              height={20}
            />
          </Button>

          <Button
            variant="secondary"
            className="size-10.5 shrink-0 rounded-none! p-0!"
            onClick={() => {
              setIsCreateDialogOpen(true);
            }}
          >
            <Image
              className="size-5"
              src="/add.svg"
              alt="add route"
              width={20}
              height={20}
            />
          </Button>
        </div>
      </div>
      <div className="flex w-full pt-1">
        <TextInput
          name="project-search"
          placeholder={t("ENDPOINTS.FILTER")}
          icon="/search.svg"
          value={searchValue}
          onChange={setSearchValue}
        />
      </div>
      <Divider className="my-4" />
      <div className="flex w-full grow overflow-auto flex-col"></div>
      {isCreateDialogOpen && (
        <CreateEndpointDialog
          onClose={() => {
            setIsCreateDialogOpen(false);
          }}
        />
      )}
    </aside>
  );
}
