"use client";

import { CODES } from "@/lib/codes";
import { ObservationRow } from "@/types/observation";
import { useState } from "react";
import { DataTable } from "./data-table";
import { columns } from "@/app/[locale]/observations/columns";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

const options = [
  { label: "All", value: "all" },
  { label: "Heart Rate", value: CODES.heartRate },
  { label: "Temperature", value: CODES.temperature },
];

const ObservationsTable = ({ rows }: { rows: ObservationRow[] }) => {
  const [selected, setSelected] = useState("all");
  const filteredRows =
    selected === "all" ? rows : rows.filter((row) => row.codes.some((s)=>s ===selected));
    return (
    <div className="flex flex-col gap-3">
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

      <DataTable columns={columns} data={filteredRows} />
    </div>
  )
};
export default ObservationsTable;
