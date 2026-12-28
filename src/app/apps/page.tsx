import { ServicePage, serviceMetadata } from "@/components/service-page";
import { apps } from "@/content/services";

export const metadata = serviceMetadata(apps);

export default function Apps() {
  return <ServicePage content={apps} />;
}
