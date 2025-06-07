"use client";

import { ArrowRightLeft, BookOpenText, Home, Sheet, Timer } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUser } from "@stackframe/stack";

// Menu items.
const items = [
  {
    title: "Home",
    url: "/",
    icon: Home,
  },
  {
    title: "My Cookbook",
    url: "/my-cookbook",
    icon: BookOpenText,
  },
  {
    title: "Converters",
    url: "/converters",
    icon: ArrowRightLeft,
  },
  {
    title: "Timer",
    url: "/timer",
    icon: Timer,
  },
  {
    title: "Cheat Sheet",
    url: "/cheat-sheet",
    icon: Sheet,
  },
];

export function AppSidebar() {
  const pathname = usePathname();
  const user = useUser();
  if (!user) {
    items.splice(1, 1);
  }
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={pathname === item.url}>
                    <Link href={item.url}>
                      <item.icon
                        className={pathname === item.url ? "text-main" : ""}
                      />
                      <span
                        className={pathname === item.url ? "text-main" : ""}
                      >
                        {item.title}
                      </span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
