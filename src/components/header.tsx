import { UserButton } from "@stackframe/stack";
import Link from "next/link";
import AppSearch from "./app-search";
import { ThemeToggle } from "./theme-toggle";
import { SidebarTrigger } from "./ui/sidebar";

export default function Header() {
  return (
    <div className="bg-background sticky top-0 flex w-full items-center justify-between p-2 z-10">
      <SidebarTrigger />
      <Link href="/">
        <h1 className="text-2xl text-main hover:text-main/80 transition-colors ease-in-out duration-200">Meg-a-Bite</h1>
      </Link>
      <div className="flex gap-4">
        <AppSearch />
        <ThemeToggle />
        <UserButton />
      </div>
    </div>
  );
}
