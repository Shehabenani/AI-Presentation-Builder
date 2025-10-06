import { Clock, Sidebar } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../../sidebar";
import { usePathname } from "next/navigation";

type Props = {};

const NavMain = ({
  items,
}: {
  items: {
    title: string;
    url: string;
    icon: React.FC<React.SVGProps<SVGSVGElement>>;
    isActive?: boolean;
    items?: {
      title: string;
      url: string;
    }[];
  }[];
}) => {
  const [pathname, setPathname] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setPathname(window.location.pathname);
  }, []);

  return (
    <SidebarGroup className="p-0">
      <SidebarMenu>
        {items.map((item) => (
          <SidebarMenuItem key={item.title}>
            <SidebarMenuButton
              asChild
              tooltip={item.title}
              className={`${pathname.includes(item.url) ? "bg-accent" : ""}`}
            >
              <Link
                href={item.url}
                className={`flex items-center gap-2 text-lg ${
                  pathname.includes(item.url)
                    ? "text-foreground font-medium"
                    : "text-muted-foreground"
                }`}
              >
                {React.createElement(item.icon, {
                  className: "h-5 w-5",
                  "aria-hidden": "true",
                })}
                <span>{item.title}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
};

export default NavMain;
