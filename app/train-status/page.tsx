import { ServicePage, serviceMeta } from "@/components/service-page";
import { TrainTool } from "@/components/tools/train";

export const metadata = serviceMeta("train-status");

export default function Page() {
  return <ServicePage slug="train-status"><TrainTool /></ServicePage>;
}
