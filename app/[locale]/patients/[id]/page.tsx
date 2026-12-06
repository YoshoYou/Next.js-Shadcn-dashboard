import { DataTable } from "@/components/data-table";
import { PatientBanner } from "@/components/patient-banner";
import { getObservations } from "@/lib/data/observations";
import { getPatientById, getPatients } from "@/lib/data/patients";
import { toObservationRow } from "@/lib/fhir-helpers";
import { notFound } from "next/navigation";
import { columns } from "../observations-columns";
import { getObsSeries } from "@/lib/vitals";
import { CODES } from "@/lib/codes";
import VitalChart from "@/components/VitalChart";
import ObservationsTable from "@/components/ObservationsTable";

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
  const heartRateData = getObsSeries(observations, CODES.heartRate);
  const temperatureData = getObsSeries(observations, CODES.temperature);
  return (
    <div className="flex flex-col px-4 gap-3">
      <PatientBanner patient={patient} />
      <ObservationsTable rows={rows} />
      <VitalChart
        data={heartRateData}
        title="Heart Rate"
        label="heartRate"
        color="var(--chart-1)"
      />

      <VitalChart
        data={temperatureData}
        title="Temperature Range"
        label="bodyTemperature"
        color="var(--chart-3)"
      />
    </div>
  );
}
