import { DataTable } from "@/components/data-table";
import { PatientBanner } from "@/components/patient-banner";
import { getObservations } from "@/lib/data/observations";
import { getPatientById, getPatients } from "@/lib/data/patients";
import { toObservationRow } from "@/lib/fhir-helpers";
import { notFound } from "next/navigation";
import { columns } from "../observations-columns";

type PageProps = {
  params: Promise<{ id: string }>;
};
export default async function Page({ params }: PageProps) {
  const { id } = await params;
  const [patient, observations] = await Promise.all([
    getPatientById(id),
    getObservations(id),
  ]);
  console.log("patients data",patient)
  console.log("observation data",observations)
  const rows = observations.map(toObservationRow);
  if (!patient) notFound();
  return (
    <div>
      <PatientBanner patient={patient} />
      <DataTable columns={columns} data={rows} />
    </div>
  );
}
