import { DataTable } from "@/components/data-table";
import { columns } from "./columns";
import { getObservations } from "@/lib/data/observations";
import { toObservationRow } from "@/lib/fhir-helpers";

type pageProps = {
  params: Promise<{ id: string }>;
};
export default async function Page({ params }: pageProps) {
  const { id } = await params;

  const observations = await getObservations(id);
  const row = observations.map(toObservationRow);
  return (
    <div>
      <DataTable columns={columns} data={row} />
    </div>
  );
}
