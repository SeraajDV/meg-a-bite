"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Search } from "lucide-react";
import AppSearchForm from "./app-search-form";
import { Button } from "./ui/button";

export default function AppSearch() {
  return (
    <Dialog>
      <DialogTrigger>
        <Button variant="ghost">
          <Search />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="mb-2">What&apos;s for dinner?</DialogTitle>
          <AppSearchForm />
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
