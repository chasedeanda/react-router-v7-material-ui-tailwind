import { BarChart, type BarChartProps } from "@mui/x-charts/BarChart";
import React, { useEffect, useState } from "react";
import CONSTANTS from "~/Constants";

export default React.memo(function EventsByRegion({
  data,
}: {
  data: {
    region: string;
    avgMagnitude: number;
    totalMagnitude: number;
    count: number;
  }[];
}) {
  const [chartData, setChartData] = useState<BarChartProps>({
    series: [],
    dataset: [],
    xAxis: [],
  });
  useEffect(() => {
    const totalMagnitude = data.map((region) => region.totalMagnitude);
    const avgTotalMagnitude =
      totalMagnitude.reduce((sum, n) => sum + n, 0) / totalMagnitude.length;
    const limitedData = data.map((d) => ({
      ...d,
      totalMagnitude: Math.min(d.totalMagnitude, avgTotalMagnitude),
      avgMagnitude: Math.min(d.avgMagnitude, avgTotalMagnitude),
      count: Math.min(d.count, avgTotalMagnitude),
    }));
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
          label: "Top 5 Active Regions",
        },
      ],
      yAxis: [
        {
          min: 0,
          max: avgTotalMagnitude,
        },
      ],
      dataset: limitedData,
    });
  }, [data]);
  return (
    <div>
      {chartData.dataset && chartData.dataset.length > 0 ? (
        <div>
          <BarChart
            xAxis={chartData.xAxis}
            yAxis={chartData.yAxis}
            series={chartData.series}
            dataset={chartData.dataset}
            height={400}
            borderRadius={4}
            colors={CONSTANTS.COLOR_PALLETTE}
          />
        </div>
      ) : (
        <div>No data available for Events by Region</div>
      )}
    </div>
  );
});
