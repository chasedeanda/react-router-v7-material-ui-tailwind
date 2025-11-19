import { SparkLineChart } from "@mui/x-charts/SparkLineChart";
import CONSTANTS from "~/Constants";

export default function TrendChart({ data }: { data: number[] }) {
  return (
    <div className="relative overflow-hidden h-full">
      <div className="absolute">
        <SparkLineChart
          data={data}
          height={30}
          width={300}
          colors={CONSTANTS.COLOR_PALLETTE}
        />
      </div>
    </div>
  );
}
