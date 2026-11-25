// types/patient.ts
export type Gender = "male" | "female" | "other" | "unknown";
export type Status = "active" | "inactive" | "unknown";
export type PatientRow = {
  id: string;
  name: string;
  birthDate: string;
  gender: Gender;
  phone?: string;
  status: Status;
};
