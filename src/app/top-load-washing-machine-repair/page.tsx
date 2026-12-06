import type { Metadata } from "next";
import ServicePageView from "@/components/ServicePageView";
import { buildServiceMetadata } from "@/lib/serviceMetadata";
import { SERVICE_PAGES } from "@/lib/servicePages";

export const metadata: Metadata = buildServiceMetadata(
  "top-load-washing-machine-repair"
);

export default function TopLoadWashingMachineRepairPage() {
  return (
    <ServicePageView data={SERVICE_PAGES["top-load-washing-machine-repair"]} />
  );
}
