// no "use client": no hooks and no events, so it stays a Server Component
import type { Patient } from "fhir/r4";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { getDisplayName, getAge, getInitials, toPatientRow } from "@/lib/fhir-helpers";

export function PatientBanner({ patient }: { patient: Patient }) {
  const name = getDisplayName(patient);
  const age = getAge(patient.birthDate);
  const { status } = toPatientRow(patient);

  return (
    <div className="sticky top-0 z-10 flex items-center gap-4 rounded-lg border bg-background p-4">
      <Avatar>
        <AvatarFallback>{getInitials(name)}</AvatarFallback>
      </Avatar>

      <div className="flex-1">
        <h1 dir="auto" className="text-xl font-semibold w-fit">{name}</h1>
        <p dir="auto" className="text-sm text-muted-foreground w-fit">
          {patient.gender ?? "unknown"} · {age !== undefined ? `${age} y `: "age unknown"} · ID {patient.id}
        </p>
      </div>

      <Badge variant={status === "active" ? "default" : "secondary"}>{status}</Badge>
    </div>
  );
}