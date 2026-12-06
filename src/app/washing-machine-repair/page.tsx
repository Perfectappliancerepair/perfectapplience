import type { Metadata } from "next";
import ServicePageView from "@/components/ServicePageView";
import { buildServiceMetadata } from "@/lib/serviceMetadata";
import { SERVICE_PAGES } from "@/lib/servicePages";

export const metadata: Metadata = buildServiceMetadata("washing-machine-repair");

export default function WashingMachineRepairPage() {
  return <ServicePageView data={SERVICE_PAGES["washing-machine-repair"]} />;
}
