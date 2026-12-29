import { ServicePage, serviceMeta } from "@/components/service-page";
import { DictionaryTool } from "@/components/tools/dictionary";

export const metadata = serviceMeta("dictionary");

export default function Page() {
  return <ServicePage slug="dictionary"><DictionaryTool /></ServicePage>;
}
