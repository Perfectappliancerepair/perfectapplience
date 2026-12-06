import type { Metadata } from "next";
import ServicePageView from "@/components/ServicePageView";
import { buildServiceMetadata } from "@/lib/serviceMetadata";
import { SERVICE_PAGES } from "@/lib/servicePages";

export const metadata: Metadata = buildServiceMetadata(
  "fully-automatic-semi-automatic-washing-machine-repair"
);

export default function FullyAutomaticSemiAutomaticWashingMachineRepairPage() {
  return (
    <ServicePageView
      data={
        SERVICE_PAGES["fully-automatic-semi-automatic-washing-machine-repair"]
      }
    />
  );
}
