"use client";

import Nav from "@/components/nav";
import { Authenticated, Unauthenticated } from "convex/react";

export default function Home() {
  return (
    <>
      <main className="w-full flex flex-col">
        <Authenticated>
          <Nav />
          <h1>Welcome back!</h1>
        </Authenticated>
        <Unauthenticated>
          <h1>Welcome to Meg-a-bite!</h1>
          <p>Please sign in or sign up to view and share recipes.</p>
        </Unauthenticated>
      </main>
    </>
  );
}
