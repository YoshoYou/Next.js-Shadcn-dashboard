import { getPatients } from "@/lib/data/patients";
import { DataTable } from "../../components/data-table";
import { columns } from "./columns";
import { toPatientRow } from "@/lib/fhir-helpers";

export default async function PatientsPage() {
  const patients = await getPatients();
  const rows=patients.map(toPatientRow)

  return (
    <div className="">
      <h1 className="text-xl font-semibold mb-4">Patients</h1>
      <div className="flex mx-10"></div>
      <DataTable columns={columns} data={rows} basePath="/patients" />
    </div>
  );
}
