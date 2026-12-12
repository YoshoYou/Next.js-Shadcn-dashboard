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
import { getColumns } from "@/app/[locale]/patients/columns";
import { PatientRow } from "@/types/patient";
import { getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";

const PatientsTable = ({ rows }: { rows: PatientRow[] }) => {
  const [selected, setSelected] = useState("all");
  const [status, setStatus] = useState("all");
  const t = useTranslations("Columns");
  const options = [
    { label: t("all"), value: "all" },
    { label: t("female"), value: "female" },
    { label: t("male"), value: "male" },
  ];
  const statusOptions = [
    { label: t("all"), value: "all" },
    { label: t("active"), value: "active" },
    { label: t("inactive"), value: "inactive" },
  ];

  const filteredRows = rows.filter((row) => {
    const matchesGender = selected === "all" || row?.gender === selected;

    const matchStatus = row?.status === status || status === "all";

    return matchesGender && matchStatus;
  });
  const patientsColumns = useMemo(() => getColumns(t), [t]);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-row gap-4">
        <label htmlFor="">{t("gender")}</label>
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
        <label htmlFor="">{t("status")}</label>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="w-50">
            <SelectValue placeholder="Filter by type" />
          </SelectTrigger>
          <SelectContent position="popper" className="w-50">
            {statusOptions.map((o) => (
              <SelectItem key={o.value} value={o.value}>
                {o.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <DataTable
        columns={patientsColumns}
        data={filteredRows}
        basePath="/patients"
      />
    </div>
  );
};
export default PatientsTable;
