import { ServicePage, serviceMetadata } from "@/components/service-page";
import { aiMarketing } from "@/content/services";

export const metadata = serviceMetadata(aiMarketing);

export default function AiMarketing() {
  return <ServicePage content={aiMarketing} />;
}
