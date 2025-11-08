import { useSeismicCharts } from "~/hooks/useSeismicCharts";
import { SparkLineChart } from "@mui/x-charts/SparkLineChart";
import { useEffect, useState } from "react";
import type { Earthquake } from "~/types";
import Box from "@mui/material/Box";

export default function RealTimeEvents({ events }: { events: Earthquake[] }) {
  const { byTime } = useSeismicCharts(events);

  const [chartData, setChartData] = useState<{
    dataset: number[];
  }>({ dataset: [] });

  useEffect(() => {
    const update = () => {
      // const now = new Date();
      // Filter for last 10 minutes
      // const tenMinutesAgo = new Date(now.getTime() - 10 * 60 * 1000);
      // const newData = byTime
      //   .filter((d) => new Date(d.time) >= tenMinutesAgo)
      //   .map((d) => d.count);

      // const tenMinutesAgo = new Date(now.getTime() - 10 * 60 * 1000);
      const newData = byTime
        // .filter((d) => new Date(d.time) >= tenMinutesAgo)
        .map((d) => d.count);

      setChartData({
        dataset: newData,
      });
    };

    update(); // initial update
    const interval = setInterval(update, 60 * 1000); // every minute

    return () => clearInterval(interval);
  }, [byTime]);

  return (
    <div className="relative overflow-hidden h-full">
      <div className="absolute">
        <SparkLineChart data={chartData.dataset} height={30} width={300} />
      </div>
    </div>
  );
}
