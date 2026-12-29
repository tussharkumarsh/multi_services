import { ServicePage, serviceMeta } from "@/components/service-page";
import { RadioTool } from "@/components/tools/radio";

export const metadata = serviceMeta("radio");

export default function Page() {
  return <ServicePage slug="radio"><RadioTool /></ServicePage>;
}
