"use client";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "./ui/chart";
import { PressurePoint } from "@/lib/vitals";
import { useTranslations } from "next-intl";

type VitalChartProps = {
  data: PressurePoint[];
  title: string;
};

const PressureChart = ({ data, title }: VitalChartProps) => {
  const t = useTranslations("Columns");
  const chartConfig = {
    systolic: {
      label: t("systolic"),
      color: "var(--chart-3)",
    },
    diastolic: {
      label: t("diastolic"),
      color: "var(--chart-4)",
    },
  };
  const valueUnit = data[0]?.unit ?? "unknown";

  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">{title}</h2>
      <div className="mx-auto max-w-5xl my-4">
        <ChartContainer config={chartConfig} className="mt-6">
          <LineChart
            accessibilityLayer
            data={data}
            margin={{ left: 12, right: 12 }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={true}
              tickMargin={8}
              height={50}
            />
            <YAxis
              tickLine={false}
              axisLine={true}
              tickMargin={8}
              width={90}
              label={{ value: valueUnit, angle: -90, position: "insideLeft" }}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Line
              dataKey="systolic"
              type="monotone"
              stroke="var(--color-systolic)"
              strokeWidth={2}
              dot={true}
            />
            <Line
              dataKey="diastolic"
              type="monotone"
              stroke="var(--color-diastolic)"
              strokeWidth={2}
              dot={true}
            />
          </LineChart>
        </ChartContainer>
      </div>
    </div>
  );
};

export default PressureChart;
