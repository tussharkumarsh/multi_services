import { ServicePage, serviceMeta } from "@/components/service-page";
import { ScoreTool } from "@/components/tools/score";

export const metadata = serviceMeta("live-score");

export default function Page() {
  return <ServicePage slug="live-score"><ScoreTool /></ServicePage>;
}
