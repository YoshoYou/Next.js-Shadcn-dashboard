import type { Observation } from "fhir/r4";
import { formatDate } from "./fhir-helpers";
import { CODES, ObsCode } from "./codes";

export type ObsPoint = {
  value: number;
  time: string;
  date: string;
  unit?: string;
};
export type PressurePoint = {
  time: string;
  date: string;
  unit?:string;
  systolic: number;
  diastolic: number;
};

export function getObsSeries(
  obs: Observation[],
  code: ObsCode,
  componentCode?: ObsCode,
) {
  const filtered = obs.filter((f) =>
    f.code?.coding?.some((m) => m?.code === code),
  );
  const valueArray: ObsPoint[] = [];
  filtered.forEach((m) => {
    const componentQuantity = m.component?.find((f) =>
      f.code?.coding?.some((s) => s.code === componentCode),
    )?.valueQuantity;
    const quantity =
      code === CODES.bloodPressure ? componentQuantity : m.valueQuantity;

    const obsDate = m.effectiveDateTime ?? "";
    if (quantity?.value !== undefined && obsDate)
      valueArray.push({
        value: quantity?.value,
        time: obsDate,
        date: formatDate(obsDate),
        unit: quantity?.unit,
      });
  });
  return valueArray.sort(
    (a, b) => new Date(a.time).getTime() - new Date(b.time).getTime(),
  );
}

export const getBloodPressureSeries = (obs: Observation[]) => {
  const systolicSeries = getObsSeries(
    obs,
    CODES.bloodPressure,
    CODES.systolicPressure,
  );
  const diastolicSeries = getObsSeries(
    obs,
    CODES.bloodPressure,
    CODES.diastolicPressure,
  );
  const valueArray: PressurePoint[] = [];
  systolicSeries.forEach((f) => {
    const chosen = diastolicSeries.find((e) => f.time === e.time);
    if (!chosen) return;
    valueArray.push({
      time: f.time,
      date: f.date,
      unit:f.unit,
      diastolic: chosen?.value,
      systolic: f.value,
    });
  });
  return valueArray;
};
