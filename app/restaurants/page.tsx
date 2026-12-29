import { ServicePage, serviceMeta } from "@/components/service-page";
import { RestaurantsTool } from "@/components/tools/restaurants";

export const metadata = serviceMeta("restaurants");

export default function Page() {
  return <ServicePage slug="restaurants"><RestaurantsTool /></ServicePage>;
}
