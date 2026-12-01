import type { Observation } from "fhir/r4";
import { formatDate } from "./fhir-helpers";

export type HeartRatePoint = {
  value: number;
  time: string;
  date: string;
};

export function getHeartRateSeries(obs: Observation[]) {
  const heartRateCode = "8867-4";
  const obsHeartRate = obs.filter((f) =>
    f.code?.coding?.some((m) => m?.code === heartRateCode),
  );
  const heartRate: HeartRatePoint[] = [];
  obsHeartRate.forEach((m) => {
    const heartValue = m.valueQuantity?.value ?? undefined;
    const heartDate = m.effectiveDateTime ?? "";
    if (heartValue !== undefined && heartDate)
      heartRate.push({
        value: heartValue,
        time: heartDate,
        date: formatDate(heartDate),
      });
  });
  return heartRate.sort(
    (a, b) => new Date(a.time).getTime() - new Date(b.time).getTime(),
  );
}
