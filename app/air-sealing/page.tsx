import ServicePage, { serviceMetadata } from "@/components/ServicePage";

export const metadata = serviceMetadata("air-sealing");

export default function Page() {
  return <ServicePage slug="air-sealing" />;
}
