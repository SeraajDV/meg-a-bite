"use client";

import { useRouter } from "next/navigation";
import { Button } from "./ui/button";
import { MoveLeft } from "lucide-react";

export default function BackButton() {
  const router = useRouter();
  return (
    <Button className="cursor-pointer" onClick={() => router.back()}><MoveLeft/> Go back</Button>
  )
}
