import ConverterForm from "@/components/converter-form";
import Heading from "@/components/heading";

export default function Page() {
  return (
    <div className="p-2">
      <Heading>Converters</Heading>
      <ConverterForm/>
    </div>
  );
}
