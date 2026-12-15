import type { Bundle, Patient } from "fhir/r4";
import bundleData from "@/data/fhir-patients.json";
import { cache } from "react";

export async function getPatients(): Promise<Patient[]> {
  const bundle = bundleData as unknown as Bundle;

  return (bundle.entry ?? [])
    .map((e) => e.resource)
    .filter((r): r is Patient => r?.resourceType === "Patient");
}

export const  getPatientById= cache( async(id: string): Promise<Patient | undefined> => {
  const patients = await getPatients();
  return patients.find((p) => p.id === id);
});
