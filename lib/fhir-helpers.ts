import type { Patient } from "fhir/r4";
import type { PatientRow } from "@/types/patient";

export function getDisplayName(p: Patient): string {
  const name = p.name?.[0];
  if (name) {
    const firstName = name.given?.join(" ");
    const familyName = name.family;  
    const fullName = [firstName, familyName].filter(Boolean).join(" ");
    if (fullName) {
      return fullName;
    }
  }
  return "unknown";
}

export function toPatientRow(p:Patient): PatientRow {
    return {
        id:p.id ?? "",
        name:getDisplayName(p),
        birthDate:p.birthDate ?? "",
        gender: p.gender ?? "unknown",
        phone:p.telecom?.find(t => t.system ==="phone")?.value,
        status:p.active ? "active" :"inactive"
    }
}