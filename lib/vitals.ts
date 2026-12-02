import type { Observation } from "fhir/r4";
import { formatDate } from "./fhir-helpers";
import { ObsCode } from "./codes";

export type ObsPoint = {
  value: number;
  time: string;
  date: string;
  unit?:string
};

export function getObsSeries(obs: Observation[],code:ObsCode) {
  const filtered = obs.filter((f) =>
    f.code?.coding?.some((m) => m?.code === code),
  );
  const valueArray: ObsPoint[] = [];
  filtered.forEach((m) => {
    const obsValue = m.valueQuantity?.value ?? undefined;
    const obsDate = m.effectiveDateTime ?? "";
    if (obsValue !== undefined && obsDate)
      valueArray.push({
        value: obsValue,
        time: obsDate,
        date: formatDate(obsDate),
        unit:m.valueQuantity?.unit ?? undefined
      });
  });
  return valueArray.sort(
    (a, b) => new Date(a.time).getTime() - new Date(b.time).getTime(),
  );
}
