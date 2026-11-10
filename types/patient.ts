// types/patient.ts
export type Gender = "male" | "female";

export type Patient = {
  id: string;
  name: string;
  birthDate: string;
  gender: Gender;
  phone?: string; 
  status:string
};