import { PatientBanner } from "@/components/patient-banner";
import { getPatientById, getPatients } from "@/lib/data/patients";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ id: string }>;
};
export default async function Page({ params }: PageProps) {
  const { id } = await params;
  const patient = await getPatientById(id);
  if (!patient) notFound();
  return (
    <div>
      <PatientBanner patient={patient} />
    </div>
  );
}
