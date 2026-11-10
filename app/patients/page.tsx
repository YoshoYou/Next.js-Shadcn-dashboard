import { getPatients } from "@/lib/data/patients";
import { DataTable } from "../../components/data-table";
import { columns } from "./columns";

export default async function PatientsPage() {
  const data = await getPatients();

  return (
    <div className="">
      <h1 className="text-xl font-semibold mb-4">Patients</h1>
      <div className="flex mx-10"></div>
      <DataTable columns={columns} data={data} />
    </div>
  );
}
