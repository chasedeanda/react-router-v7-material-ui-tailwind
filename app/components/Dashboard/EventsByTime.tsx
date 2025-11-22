import { BarChart, type BarChartProps } from "@mui/x-charts/BarChart";
import React, { useEffect, useState } from "react";
import CONSTANTS from "~/Constants";
import ChartActions from "./ChartActions";
import { chartsGridClasses } from "@mui/x-charts/ChartsGrid";

export default React.memo(function EventsByTime({
  data,
}: {
  data: { time: string; count: number }[];
}) {
  const [chartData, setChartData] = useState<BarChartProps>({
    series: [],
    dataset: [],
    xAxis: [],
    yAxis: [],
  });
  useEffect(() => {
    const max = data.reduce((max, e) => {
      if (e.count > max) {
        max = e.count;
      }
      return max;
    }, 0);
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
      yAxis: [{ min: 0, max: max + 2 }],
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
        yAxis={chartData.yAxis}
        series={chartData.series}
        height={400}
        dataset={chartData.dataset}
        borderRadius={4}
        margin={{ top: 20, left: 40, right: 40, bottom: 40 }}
        colors={CONSTANTS.COLOR_PALLETTE}
        slotProps={{ legend: { hidden: true } }}
        grid={{ horizontal: true }}
        sx={{
          [`& .${chartsGridClasses.line}`]: {
            strokeDasharray: "4 4",
            stroke: "#e0e0e0",
          },
        }}
        data-testid="events-by-time"
      />
    </div>
  );
});
