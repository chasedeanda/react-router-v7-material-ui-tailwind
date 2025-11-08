export default function StatisticCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-gray-200 py-4 px-6 bg-white flex flex-col gap-4">
      <div className="text-gray-500 text-sm">{label}</div>
      <div className="flex items-center justify-between gap-8">
        <div className="flex items-center gap-2">
          <div className="text-2xl font-bold">{value}</div>
          <div className="text-gray-400">{icon}</div>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <div className="rounded-lg p-1 bg-green-100 text-green-600 font-semibold">
            +20%
          </div>
          <div className="text-gray-500">vs previous period</div>
        </div>
      </div>
    </div>
  );
}
