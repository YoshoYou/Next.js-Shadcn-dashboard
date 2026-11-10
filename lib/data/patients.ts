import type { Patient } from "@/types/patient";
import data from "@/data/patients.json";

const patients = data as Patient[];

export async function getPatients(): Promise<Patient[]> {
  return patients;
}

export async function getPatientById(id: string): Promise<Patient | undefined> {
  return patients.find((p) => p.id === id);
}