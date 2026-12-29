import { ServicePage, serviceMeta } from "@/components/service-page";
import { PhotoTool } from "@/components/tools/photo";

export const metadata = serviceMeta("photo-resize");

export default function Page() {
  return <ServicePage slug="photo-resize"><PhotoTool /></ServicePage>;
}
