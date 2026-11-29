// scripts/generate-observations.mjs  (one-time use)
import { readFileSync, writeFileSync } from "node:fs";

const patients = JSON.parse(readFileSync("data/fhir-patients.json", "utf8"))
  .entry.map((e) => e.resource)
  .slice(0, 30); // measurements for the first 30 patients

let seed = 42; // fixed seed: same output every run
const rand = () =>
  (seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296;
const between = (a, b) => Math.round(a + rand() * (b - a));

const LOINC = "http://loinc.org";
const UCUM = "http://unitsofmeasure.org";

function obs(id, patientId, code, date, extra) {
  return {
    resourceType: "Observation",
    id,
    status: "final",
    code: code,
    subject: { reference: ` Patient/${patientId}` },
    effectiveDateTime: date,
    ...extra,
  };
}

const heartRate = {
  coding: [{ system: LOINC, code: "8867-4", display: "Heart rate" }],
  text: "Heart rate",
};
const bodyTemp = {
  coding: [{ system: LOINC, code: "8310-5", display: "Body temperature" }],
  text: "Body temperature",
};

const list = [];
patients.forEach((p, i) => {
  for (let d = 0; d < 3; d++) {
    const date = `2026-11-${String(10 + d).padStart(2, "0")}T09:30:00Z`;
    list.push(
      obs(`hr-${p.id}-${d}`, p.id, heartRate, date, {
        valueQuantity: {
          value: between(55, 110),
          unit: "beats/minute",
          system: UCUM,
          code: "/min",
        },
      }),
    );
    list.push(
      obs(`temp-${p.id}-${d}`, p.id, bodyTemp, date, {
        valueQuantity: {
          value: between(360, 390) / 10,
          unit: "°C",
          system: UCUM,
          code: "Cel",
        },
      }),
    );
  }
});

// edge cases to test getObservationText
const first = patients[0].id,
  second = patients[1].id,
  third = patients[2].id;
list.push(
  obs("edge-zero", first, heartRate, "2026-11-13T09:30:00Z", {
    valueQuantity: {
      value: 0,
      unit: "beats/minute",
      system: UCUM,
      code: "/min",
    },
  }),
); // value 0
list.push(
  obs("edge-nounit", second, heartRate, "2026-11-13T09:30:00Z", {
    valueQuantity: { value: 80 },
  }),
); // no unit
list.push(
  obs("edge-novalue", third, heartRate, "2026-11-13T09:30:00Z", {
    valueQuantity: {},
  }),
); // no value
list.push(
  obs(
    "edge-string",
    first,
    { text: "Skin examination" },
    "2026-11-13T10:00:00Z",
    { valueString: "Mild redness on the left arm" },
  ),
); // valueString
list.push(
  obs("edge-bool", second, { text: "Fasting" }, "2026-11-13T10:00:00Z", {
    valueBoolean: false,
  }),
); // valueBoolean false

const bundle = {
  resourceType: "Bundle",
  type: "searchset",
  total: list.length,
  entry: list.map((resource) => ({
    fullUrl: `Observation/${resource.id}`,
    resource,
  })),
};

writeFileSync(
  "data/fhir-observations.json",
  JSON.stringify(bundle, null, 2),
  "utf8",
);
console.log(`Done:${list.length} observations`);
