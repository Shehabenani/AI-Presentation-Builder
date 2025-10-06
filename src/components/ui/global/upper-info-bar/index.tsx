import { User } from "@prisma/client";
import React from "react";
import { SidebarTrigger } from "../../sidebar";
import { Separator } from "../../separator";
import SearchBar from "./upper-info-searchbar";
import ThemeSwitcher from "../mode-toggle";
import { Button } from "../../button";
import { Upload } from "lucide-react";
import NewProjectButton from "./new-project-button";

type Props = { user: User; children: React.ReactNode };

const UpperInfoBar = ({ user }: Props) => {
  return (
    <header className="sticky top-0 z-[10] flex shrink-0 items-center bg-background p-4">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="h-4" />
      </div>
      <div className="flex-1 flex items-center justify-between mx-4">
        <SearchBar />
        <ThemeSwitcher />
        <div className="flex flex-wrap gap-4 items-center justify-end">
          <Button className="bg-primary-80 rounded-lg hover:bg-background-80 text-primary font-semibold cursor-not-allowed">
            <Upload />
            Import
          </Button>
          <NewProjectButton user={user} />
        </div>
      </div>
    </header>
  );
};

export default UpperInfoBar;
