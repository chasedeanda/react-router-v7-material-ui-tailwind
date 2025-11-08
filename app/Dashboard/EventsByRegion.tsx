import { useSeismicCharts } from "~/hooks/useSeismicCharts";
import { BarChart, type BarChartProps } from "@mui/x-charts/BarChart";
import { useEffect, useState } from "react";
import type { AxisConfig, DatasetElementType } from "@mui/x-charts/internals";
import type { Earthquake } from "~/types";

export default function EventsByRegion({ events }: { events: Earthquake[] }) {
  const { byRegion } = useSeismicCharts(events);

  const [chartData, setChartData] = useState<{
    series: BarChartProps.Series<DatasetElementType<string | number>>[];
    dataset: DatasetElementType<string | number>[];
    xAxis: AxisConfig<"band">[];
  }>({ series: [], dataset: [], xAxis: [] });
  useEffect(() => {
    setChartData({
      series: [
        { dataKey: "avgMagnitude", label: "Average Magnitude" },
        { dataKey: "totalMagnitude", label: "Total Magnitude" },
        { dataKey: "count", label: "Total Events" },
      ],
      xAxis: [
        {
          id: "region",
          dataKey: "region",
          scaleType: "band",
          label: "Region",
        } as AxisConfig<"band">,
      ],
      dataset: byRegion,
    });
  }, [byRegion]);
  return (
    <div>
      {chartData.dataset.length > 0 ? (
        <div className="bg-white p-8 border border-gray-200 rounded-lg">
          <BarChart
            xAxis={chartData.xAxis}
            series={chartData.series}
            dataset={chartData.dataset}
            height={400}
          />
        </div>
      ) : (
        <div>No data available for Events by Region</div>
      )}
    </div>
  );
}
