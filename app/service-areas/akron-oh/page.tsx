import CityPage, { cityMetadata } from "@/components/CityPage";

export const metadata = cityMetadata("akron-oh");

export default function Page() {
  return <CityPage slug="akron-oh" />;
}
