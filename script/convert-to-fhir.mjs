// scripts/convert-to-fhir.mjs  (one-time use)
import { readFileSync, writeFileSync } from "node:fs";

const rows = JSON.parse(readFileSync("data/patients.json", "utf8"));

function toFhirPatient(row) {
  const parts = row.name.trim().split(/\s+/);
  const family = parts.length > 1 ? parts[parts.length - 1] : undefined;
  const given = parts.length > 1 ? parts.slice(0, -1) : parts;

  return {
    resourceType: "Patient",
    id: row.id,
    active: row.status === "active",
    name: [{ use: "official", family, given }],
    telecom: row.phone
      ? [{ system: "phone", value: row.phone, use: "mobile" }]
      : undefined,
    gender: row.gender,
    birthDate: row.birthDate,
  };
}

const bundle = {
  resourceType: "Bundle",
  type: "searchset",
  total: rows.length,
  entry: rows.map((row) => {
    const resource = toFhirPatient(row);
    return { fullUrl: `Patient/${resource.id}`, resource };
  }),
};

writeFileSync("data/fhir-patients.json", JSON.stringify(bundle, null, 2), "utf8");
console.log(`Done: ${rows.length} patients -> data/fhir-patients.json`);