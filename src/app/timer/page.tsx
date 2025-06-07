import Heading from "@/components/heading";
import Timer from "@/components/timer";

export default function Page() {
  return (
    <div className="flex min-h-2/3 flex-col justify-between p-2 overflow-x-hidden">
      <Heading>Timer</Heading>
      <Timer />
    </div>
  );
}
