import { ServicePage, serviceMeta } from "@/components/service-page";
import { WikipediaTool } from "@/components/tools/wikipedia";

export const metadata = serviceMeta("wikipedia");

export default function Page() {
  return <ServicePage slug="wikipedia"><WikipediaTool /></ServicePage>;
}
