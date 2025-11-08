import { useSeismicCharts } from "~/hooks/useSeismicCharts";
import { BarChart, type BarChartProps } from "@mui/x-charts/BarChart";
import { useEffect, useState } from "react";
import type { AxisConfig, DatasetElementType } from "@mui/x-charts/internals";
import type { Earthquake } from "~/types";

export default function EventsByTime({ events }: { events: Earthquake[] }) {
  const { byTime } = useSeismicCharts(events);

  const [chartData, setChartData] = useState<{
    series: BarChartProps.Series<DatasetElementType<string | number>>[];
    dataset: DatasetElementType<string | number>[];
    xAxis: AxisConfig<"band">[];
  }>({ series: [], dataset: [], xAxis: [] });
  useEffect(() => {
    setChartData({
      series: [{ dataKey: "count", label: "Total Events" }],
      xAxis: [
        {
          id: "time",
          dataKey: "time",
          scaleType: "band",
          label: "Time",
        } as AxisConfig<"band">,
      ],
      dataset: byTime,
    });
  }, [byTime]);
  console.log(byTime);
  return (
    <div className="bg-white p-8 rounded-lg border border-gray-200">
      <BarChart
        xAxis={chartData.xAxis}
        series={chartData.series}
        height={400}
        dataset={chartData.dataset}
      />
    </div>
  );
}
