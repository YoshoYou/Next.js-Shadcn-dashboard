export const CODES={
    heartRate:"8867-4",
    temperature:"8310-5",
} as const

export type ObsCode=(typeof CODES)[keyof typeof CODES]