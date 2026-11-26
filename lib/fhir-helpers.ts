import type { Patient } from "fhir/r4";
import type { PatientRow } from "@/types/patient";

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
