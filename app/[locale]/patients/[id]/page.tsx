import { DataTable } from "@/components/data-table";
import { PatientBanner } from "@/components/patient-banner";
import { getObservations } from "@/lib/data/observations";
import { getPatientById, getPatients } from "@/lib/data/patients";
import { toObservationRow } from "@/lib/fhir-helpers";
import { notFound } from "next/navigation";
import { columns } from "../observations-columns";
import HeartRateChart from "@/components/HeartRateChart";
import { getHeartRateSeries } from "@/lib/vitals";

type PageProps = {
  params: Promise<{ id: string }>;
};
export default async function Page({ params }: PageProps) {
  const { id } = await params;
  const [patient, observations] = await Promise.all([
    getPatientById(id),
    getObservations(id),
  ]);
  const rows = observations.map(toObservationRow);
  if (!patient) notFound();
  const heartRateData = getHeartRateSeries(observations);
  return (
    <div className="flex flex-col px-4 gap-3">
      <PatientBanner patient={patient} />
      <DataTable columns={columns} data={rows} />
      <div className="">
        <h2 className="text-lg font-semibold mb-2">Heart Rate Chart</h2>
        <div className="mx-auto max-w-4xl my-4">
          <HeartRateChart data={heartRateData} />
        </div>
      </div>
    </div>
  );
}
