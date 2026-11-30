# Patient Dashboard (FHIR)

A Next.js dashboard that displays patients and their observations using HL7 FHIR R4 resources.

![screenshot](./docs/patients.png)
![screenshot](./docs/patient-detail.png)

## Features
- Patient list with row navigation
- Patient page with banner (name, age, gender, status)
- Observations table (vital signs), newest first
- Handles missing / partial FHIR data safely

## Tech stack
Next.js (App Router), TypeScript, shadcn/ui, TanStack Table, @types/fhir

## Architecture
FHIR Bundle (JSON) -> lib/fhir.ts -> lib/fhir-helpers.ts (mappers) -> UI
The data layer is isolated, so switching to a real FHIR server (HAPI) only changes lib/fhir.ts.

## Run locally
pnpm install
pnpm dev

## Roadmap
- Connect to a HAPI FHIR server
- Vital signs charts
- Authentication and a backend API