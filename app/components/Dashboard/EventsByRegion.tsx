import { BarChart, type BarChartProps } from "@mui/x-charts/BarChart";
import React, { useEffect, useState } from "react";
import CONSTANTS from "~/Constants";
import ChartActions from "./ChartActions";
import { chartsGridClasses } from "@mui/x-charts/ChartsGrid";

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
    if (!data || data.length === 0) {
      setChartData({
        series: [],
        dataset: [],
        xAxis: [],
        yAxis: [],
      });
      return;
    }
    const top5Regions = data.slice(0, 5);
    const totalMagnitude = top5Regions.map((region) => region.totalMagnitude);
    const avgTotalMagnitude =
      totalMagnitude.reduce((sum, n) => sum + n, 0) / totalMagnitude.length;
    const limitedData = top5Regions.map((d) => ({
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
          label: "",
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
        <div className="py-4">
          <div className="flex items-center justify-between px-4">
            <div className="text-lg font-semibold">Top 5 Active Regions</div>
            <ChartActions />
          </div>
          <BarChart
            xAxis={chartData.xAxis}
            yAxis={chartData.yAxis}
            series={chartData.series}
            dataset={chartData.dataset}
            height={400}
            borderRadius={4}
            colors={CONSTANTS.COLOR_PALLETTE}
            margin={{ top: 20, left: 40, right: 40, bottom: 55 }}
            slotProps={{
              legend: {
                position: { vertical: "bottom", horizontal: "left" }, // move to bottom
                labelStyle: {
                  fontSize: 12, // smaller font
                },
                itemMarkWidth: 10, // smaller mark
                itemMarkHeight: 10, // smaller mark
              },
            }}
            sx={{
              // Make legend markers circular instead of squares:
              "& .MuiChartsLegend-mark": {
                rx: 5,
                ry: 5,
              },
              [`& .${chartsGridClasses.line}`]: {
                strokeDasharray: "4 4",
                stroke: "#e0e0e0",
              },
            }}
            grid={{ horizontal: true }}
            data-testid="events-by-region"
          />
        </div>
      ) : (
        <div>No data available for Events by Region</div>
      )}
    </div>
  );
});
