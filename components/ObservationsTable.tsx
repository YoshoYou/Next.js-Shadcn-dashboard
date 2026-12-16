"use client";

import { CODES } from "@/lib/codes";
import { ObservationRow } from "@/types/observation";
import { useMemo, useState } from "react";
import { DataTable } from "./data-table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { DateRange } from "react-day-picker";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { format } from "date-fns";
import { useTranslations } from "next-intl";
import { getColumns } from "@/app/[locale]/observations/columns";



const ObservationsTable = ({ rows }: { rows: ObservationRow[] }) => {
  const [selected, setSelected] = useState("all");
  const t=useTranslations("Columns")
  const [range, setRange] = useState<DateRange | undefined>();
  const options = [
  { label: t("all_vital"), value: "all" },
  { label: t("heart_rate"), value: CODES.heartRate },
  { label: t("temperature"), value: CODES.temperature },
  { label: t("weight"), value: CODES.weight },
];

  const filteredRows = rows.filter((row) => {
    const matchesType =
      selected === "all" || row.codes.some((s) => s === selected);

    const rowDate = row.time.slice(0, 10); // "2026-12-06"

    const matchesFrom =
      !range?.from || rowDate >= format(range.from, "yyyy-MM-dd");

    const matchesTo = !range?.to || rowDate <= format(range.to, "yyyy-MM-dd");

    return matchesType && matchesFrom && matchesTo;
  });
  const observationColumns=useMemo( ()=> getColumns(t),[t]);
  const handleReset = () => {
    setRange(undefined);
  };
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-row gap-4">
        <Select value={selected} onValueChange={setSelected}>
          <SelectTrigger className="w-50">
            <SelectValue placeholder="Filter by type" />
          </SelectTrigger>
          <SelectContent position="popper" className="w-50">
            {options.map((o) => (
              <SelectItem key={o.value} value={o.value}>
                {o.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">{t("date")}</Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="range"
              selected={range}
              onSelect={setRange}
              numberOfMonths={2}
            />
          </PopoverContent>
        </Popover>
        <Button variant="outline" onClick={handleReset}>
         {t("reset_date")}
        </Button>
      </div>

      <DataTable columns={observationColumns} data={filteredRows} />
    </div>
  );
};
export default ObservationsTable;
