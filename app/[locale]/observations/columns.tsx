"use client";

import { createColumnHelper } from "@tanstack/react-table";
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
import { ObservationRow } from "@/types/observation";
import { useTranslations } from "next-intl";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.

const columnHelper = createColumnHelper<DataTableFeatures, ObservationRow>();

export const getColumns = (t: ReturnType<typeof useTranslations>) =>
  columnHelper.columns([
    columnHelper.accessor("name", {
      header: () => <div className="pl-2">{t("name")}</div>,
      cell: ({ row }) => {
        return <div className="pl-2">{row.getValue("name")}</div>;
      },
    }),
    columnHelper.accessor("result", {
      header: () => <div className="">{t("result")}</div>,
      cell: ({ row }) => {
        return <div>{row.getValue("result")}</div>;
      },
    }),
    columnHelper.accessor("date", {
      header: () => <div className="">{t("date")}</div>,
      cell: ({ row }) => {
        return <div>{row.getValue("date")}</div>;
      },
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
