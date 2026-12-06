import type { Metadata } from "next";
import ServicePageView from "@/components/ServicePageView";
import { buildServiceMetadata } from "@/lib/serviceMetadata";
import { SERVICE_PAGES } from "@/lib/servicePages";

export const metadata: Metadata = buildServiceMetadata(
  "front-load-washing-machine-repair"
);

export default function FrontLoadWashingMachineRepairPage() {
  return (
    <ServicePageView data={SERVICE_PAGES["front-load-washing-machine-repair"]} />
  );
}
