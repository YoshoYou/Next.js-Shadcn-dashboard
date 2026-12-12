// import { DataTable } from "@/components/data-table";
// import { columns } from "./columns";
// import { getAllObservations, } from "@/lib/data/observations";
// import { toObservationRow } from "@/lib/fhir-helpers";
// import { Suspense } from "react";

// async function ObservationsContent(){
//   const observations = await getAllObservations();
//   const row = observations.map(toObservationRow);

//   return(
//     <div>
//       <DataTable columns={columns} data={row} />
//     </div>
//   )
// }

// export default async function Page() {


//   return (
// <Suspense fallback={<div>Loading....</div>}>
//   <ObservationsContent/>
// </Suspense>
//   );
// }
