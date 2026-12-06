import { DataTable } from "@/components/data-table";
import { getPatients } from "@/lib/data/patients";

import { toPatientRow } from "@/lib/fhir-helpers";
import { columns } from "./columns";
import { getTranslations } from "next-intl/server";
import PatientsTable from "@/components/PatientsTable";

export default async function PatientsPage() {
  const patients = await getPatients();
  const t = await getTranslations('Patients')
  const rows=patients.map(toPatientRow)

  return (
    <div className="">
      <h1 className="text-xl font-semibold mb-4">{t('title')}</h1>
      <div className="flex mx-10"></div>
      {/* <DataTable columns={columns} data={rows} basePath="/patients" /> */}
      <PatientsTable  rows={rows}  />
    </div>
  );
}
