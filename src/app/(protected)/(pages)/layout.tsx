import React from "react";
import { redirect } from "next/navigation";
import { onAuthenticateUser } from "@/actions/user";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "@/components/ui/global/app-sidebar";
import { getRecentProjects } from "@/actions/project";
import UpperInfoBar from "@/components/ui/global/upper-info-bar";

//We have removed the layoput.tsx that outside pages folder

type Props = { children: React.ReactNode };

const Layout = async ({ children }: Props) => {
  const recentProjects = await getRecentProjects();
  const checkUser = await onAuthenticateUser();

  if (!checkUser.user) redirect("/sign-in");

  return (
    <SidebarProvider>
      <AppSidebar
        user={checkUser.user}
        recentProjects={recentProjects.data || []}
      />
      <SidebarInset>
        <UpperInfoBar user={checkUser.user} children={children} />
        <div className="p-4">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default Layout;
