"use client";

import { createColumnHelper } from "@tanstack/react-table";
import { cn } from "cn";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import { DataTableFeatures } from "../../../components/data-table-features";
import type { PatientRow } from "@/types/patient";
import Link from "next/link";
import { useTranslations } from "next-intl";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
type Patients = PatientRow;

const columnHelper = createColumnHelper<DataTableFeatures, Patients>();

export const getColumns =(t: ReturnType<typeof useTranslations>) => columnHelper.columns([
  columnHelper.accessor("id", {
    header: "ID",
  }),
  columnHelper.accessor("name", {
    header: () => <div className="pl-2">{t("name")}</div>,
    cell: ({ row }) => {
      return (
        <div className="pl-2">
          <Link href={`/patients/${row.original.id}`}>
            {row.getValue("name")}
          </Link>
        </div>
      );
    },
  }),
  columnHelper.accessor("status", {
    header: () => <div className="">{t("status")}</div>,
    cell: ({ row }) => {
      const status = row.getValue("status");
      return (
        <div
          className={cn(
            "font-medium w-fit px-4 flex! justify-center! items-center! text-center!",
            status === "inactive" &&
              "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border border-red-200 dark:border-red-800",
            status === "active" &&
              "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border border-green-200 dark:border-green-800",
          )}
        >
          {row.getValue("status")}
        </div>
      );
    },
  }),
  columnHelper.accessor("gender", {
    header: () => <div className="">{t("gender")}</div>,
    cell: ({ row }) => {
      const gender = row.getValue("gender");
      return (
        <div
          className={cn(
            "font-medium w-fit px-4",
            gender === "female" &&
              "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400 border border-pink-200 dark:border-pink-800",
            gender === "male" &&
              "bg-gray-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border border-blue-200 dark:border-blue-800"
          )}
        >
          {row.getValue("gender")}
        </div>
      );
    },
  }),
  columnHelper.accessor("phone", {
    header: () => <div className="">{t("phone")}</div>,
  }),

  columnHelper.display({
    id: "actions",
    cell: ({ row }) => {
      const payment = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger>
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="h-4 w-4 cursor-pointer" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(payment.id)}
            >
              Copy payment ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>View customer</DropdownMenuItem>
            <DropdownMenuItem>View payment details</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  }),
]);
