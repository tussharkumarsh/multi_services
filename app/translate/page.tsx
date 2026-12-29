import { ServicePage, serviceMeta } from "@/components/service-page";
import { TranslateTool } from "@/components/tools/translate";

export const metadata = serviceMeta("translate");

export default function Page() {
  return <ServicePage slug="translate"><TranslateTool /></ServicePage>;
}
