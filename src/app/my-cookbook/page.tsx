import Heading from "@/components/heading";
import { stackServerApp } from "@/stack";

export default async function Page() {
  const app = stackServerApp;
  const user = await app.getUser();

  if (!user) {
    return (
      <div className="p-2">
        <h1>Not signed in</h1>
      </div>
    );
  }
  return (
    <div className="p-2">
      <Heading>My Cookbook</Heading>
    </div>
  );
}
