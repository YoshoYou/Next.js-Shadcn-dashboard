import type { Observation, Patient } from "fhir/r4";
import type { PatientRow } from "@/types/patient";
import { ObservationRow } from "@/types/observation";
import { CODES } from "./codes";

export function getDisplayName(p: Patient): string {
  const name = p.name?.find((n) => n.use === "official") ?? p.name?.[0];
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

export function toPatientRow(p: Patient): PatientRow {
  return {
    id: p.id ?? "",
    name: getDisplayName(p),
    birthDate: p.birthDate ?? "",
    gender: p.gender ?? "unknown",
    phone: p.telecom?.find((t) => t.system === "phone")?.value,
    status:
      p.active === undefined ? "unknown" : p.active ? "active" : "inactive",
  };
}

export function getAge(birthDate?: string): number | undefined {
  if (!birthDate) {
    return undefined;
  }
  const birth = new Date(birthDate);
  if (Number.isNaN(birth.getTime())) return undefined;

  const today = new Date();
  let age = today.getFullYear() - birth.getUTCFullYear();

  const birthdayNotYet =
    today.getMonth() < birth.getUTCMonth() ||
    (today.getMonth() === birth.getUTCMonth() &&
      today.getDate() < birth.getUTCDate());

  if (birthdayNotYet) age -= 1;
  return age;
}

export function getInitials(name: string): string {
  const words = name?.split(" ").filter(Boolean).slice(0, 2);
  const initials = words.map((w) => w[0]).join("");
  return initials || "?";
}
///// Observations

export function getObservationName(o: Observation): string {
  const obsName = o?.code?.coding?.[0]?.display ?? o?.code?.text ?? "Unknown";
  return obsName;
}
export function formatDate(iso?: string): string {
  if (!iso) return "-";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleDateString("en-GB");
}
export function getObservationText(o: Observation): string {
  const valueQuantity = o?.valueQuantity;
  const valueBoolean = o?.valueBoolean;
  const valueString = o?.valueString;
  if (valueString) return valueString;
  if (valueBoolean!==undefined) return  valueBoolean=== true? "Yes":"No";
    if(valueQuantity!==undefined) {
      const value=valueQuantity?.value;
      const unit=valueQuantity?.unit;
      if(value !==undefined)
        return unit? `${value} ${unit}`: `${value}` 
    }
    return "Unknown"
}
export function toObservationRow(o: Observation): ObservationRow {
  return {
    id: o.id ?? "",
    date: formatDate(o.effectiveDateTime),
    name: getObservationName(o),
    result: getObservationText(o),
    time: o.effectiveDateTime ?? "", 
    codes: o?.code?.coding?.map((c) => c.code ?? "" ) ?? []
  };
}
