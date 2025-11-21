import { BarChart, type BarChartProps } from "@mui/x-charts/BarChart";
import React, { useEffect, useState } from "react";
import CONSTANTS from "~/Constants";
import ChartActions from "./ChartActions";
import { ChartsGrid } from "@mui/x-charts";

export default React.memo(function EventsByTime({
  data,
}: {
  data: { time: string; count: number }[];
}) {
  const [chartData, setChartData] = useState<BarChartProps>({
    series: [],
    dataset: [],
    xAxis: [],
  });
  useEffect(() => {
    setChartData({
      series: [{ dataKey: "count", label: "Events Per Hour" }],
      xAxis: [
        {
          id: "time",
          dataKey: "time",
          scaleType: "band",
          label: "",
        },
      ],
      dataset: data,
    });
  }, [data]);
  return (
    <div className="py-4">
      <div className="flex items-center justify-between px-4">
        <div className="text-lg font-semibold">Events Per Hour</div>
        <ChartActions />
      </div>
      <BarChart
        xAxis={chartData.xAxis}
        series={chartData.series}
        height={400}
        dataset={chartData.dataset}
        borderRadius={4}
        margin={{ top: 20, left: 40, right: 40, bottom: 40 }}
        colors={CONSTANTS.COLOR_PALLETTE}
        slotProps={{ legend: { hidden: true } }}
      >
        <ChartsGrid horizontal stroke="#e0e0e0" strokeDasharray="4 4" behind />
      </BarChart>
    </div>
  );
});
