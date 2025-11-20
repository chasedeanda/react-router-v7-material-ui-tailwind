import { BarChart, type BarChartProps } from "@mui/x-charts/BarChart";
import React, { useEffect, useState } from "react";
import CONSTANTS from "~/Constants";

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
          label: "Time of Day",
        },
      ],
      dataset: data,
    });
  }, [data]);
  return (
    <div>
      <BarChart
        xAxis={chartData.xAxis}
        series={chartData.series}
        height={400}
        dataset={chartData.dataset}
        borderRadius={4}
        colors={CONSTANTS.COLOR_PALLETTE}
      />
    </div>
  );
});
