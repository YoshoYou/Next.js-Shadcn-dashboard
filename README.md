# Patient Dashboard (FHIR)

A Next.js dashboard that displays patients and their clinical observations using HL7 FHIR R4 resources, with vital-sign charts, filters, and an Arabic/English interface.

[Live demo](https://fhir-dashboard-khaki.vercel.app/en) · Runs on bundled sample data (no real patient data).

## Screenshots

| Patients list | Patient detail |
| --- | --- |
| ![Patients list](./docs/patients.png) | ![Patient detail](./docs/patient-detail.png) |
| ![Vital-sign charts](./docs/vital-chart.png) | ![Patient detail in Arabic (RTL)](./docs/patient-detail-ar.png) |

## Features

- Patient list with row navigation
- Patient page with a banner (name, age, gender, status)
- Observations table, newest first, with two filters: vital-sign type and date range
- Vital-sign charts (heart rate, body temperature); units are read from the data itself
- Loading, error, and not-found states
- Arabic / English interface with RTL support (in progress: some screens are still being translated)
- Handles missing or partial FHIR data safely

## Tech stack

Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, TanStack Table, Recharts, next-intl, `@types/fhir`.

## Architecture

```
FHIR Bundle (JSON)  or  FHIR server (HAPI)
              |
        lib/data/*            patients.ts, observations.ts, fhir-fetch.ts
              |
  lib/fhir-helpers.ts, lib/vitals.ts      mappers: FHIR resources -> UI rows / chart points
              |
              UI                app/[locale]/..., components/
```

The data layer is isolated. By default it reads the sample Bundles in `data/`. If `FHIR_BASE_URL` is set, the same functions fetch from that FHIR server instead, so switching to a real server does not touch the pages or components.

Observation types are identified by LOINC code (`lib/codes.ts`), so adding a new vital sign means adding one code and reusing the existing chart and filter components.

## Getting started

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

### Optional: use a FHIR server

Create `.env.local`:

```
FHIR_BASE_URL=http://localhost:8080/fhir
```

When this variable is not set, the app uses the bundled sample data. So far the app has only been tested against the sample Bundles, not a live HAPI server.

## Data

All patients and observations in this repository are synthetic sample data. Do not use the app with real patient data without adding authentication and a proper backend.

## Project structure

```
app/[locale]/patients/[id]/   patient page
components/                   UI and chart components
lib/data/                     data layer (sample Bundles or FHIR server)
lib/                          helpers: fhir-helpers, vitals, codes
messages/                     translations (English / Arabic)
types/                        shared types
data/                         sample FHIR Bundles
```

## Roadmap

- [ ] Connect to a HAPI FHIR server (Docker) and upload the sample Bundles
- [ ] Blood pressure chart (two components: systolic and diastolic)
- [ ] Complete Arabic translations and RTL polish
- [ ] Form to add a new observation
- [ ] Unit tests for the data and mapping functions
- [ ] Authentication and a backend API
