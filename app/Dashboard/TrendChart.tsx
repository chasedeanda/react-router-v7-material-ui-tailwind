import { SparkLineChart } from "@mui/x-charts/SparkLineChart";

export default function TrendChart({ data }: { data: number[] }) {
  return (
    <div className="relative overflow-hidden h-full">
      <div className="absolute">
        <SparkLineChart data={data} height={30} width={300} />
      </div>
    </div>
  );
}
