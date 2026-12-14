import CityPage, { cityMetadata } from "@/components/CityPage";

export const metadata = cityMetadata("fairlawn-oh");

export default function Page() {
  return <CityPage slug="fairlawn-oh" />;
}
