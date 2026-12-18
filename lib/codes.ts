export const CODES = {
  heartRate: "8867-4",
  temperature: "8310-5",
  weight: "29463-7",
  bloodPressure:"85354-9",
  systolicPressure:"8480-6",
  diastolicPressure:"8462-4",

} as const;

export type ObsCode = (typeof CODES)[keyof typeof CODES];
