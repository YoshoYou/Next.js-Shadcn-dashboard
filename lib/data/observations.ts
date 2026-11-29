import type { Bundle, Observation } from "fhir/r4";
import obsData from "@/data/fhir-observations.json";
export async function getObservations(
  patientId: string,
): Promise<Observation[]> {
  const bundle = obsData as unknown as Bundle;
  return (bundle.entry ?? [])
    .map((m) => m.resource)
    .filter((f): f is Observation => f?.resourceType === "Observation")
    .filter((f) => f.subject?.reference?.trim() === `Patient/${patientId}`)
    .sort((a, b) =>
      (b.effectiveDateTime ?? "").localeCompare(a.effectiveDateTime ?? ""),
    );
}
export async function getAllObservations(
): Promise<Observation[]> {
  const bundle = obsData as unknown as Bundle;
  return (bundle.entry ?? [])
    .map((m) => m.resource)
    .filter((f): f is Observation => f?.resourceType === "Observation")
}
