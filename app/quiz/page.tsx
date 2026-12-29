import { ServicePage, serviceMeta } from "@/components/service-page";
import { QuizTool } from "@/components/tools/quiz";

export const metadata = serviceMeta("quiz");

export default function Page() {
  return <ServicePage slug="quiz"><QuizTool /></ServicePage>;
}
