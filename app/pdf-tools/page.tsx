import { ServicePage, serviceMeta } from "@/components/service-page";
import { PdfTool } from "@/components/tools/pdf";

export const metadata = serviceMeta("pdf-tools");

export default function Page() {
  return <ServicePage slug="pdf-tools"><PdfTool /></ServicePage>;
}
