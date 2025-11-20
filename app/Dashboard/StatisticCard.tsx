import React from "react";

export default React.memo(function StatisticCard({
  label,
  value,
  icon,
  chart,
  delta,
  deltaLabel = "vs previous",
}: {
  label: string;
  value?: string | number;
  icon?: React.ReactNode;
  chart?: React.ReactNode;
  delta?: number;
  deltaLabel?: string;
}) {
  const deltaSign = Number(delta) > 0 ? "+" : "-";
  const deltaValue = `${deltaSign}${Math.abs(Number(delta))}%`;
  const deltaClass =
    Number(delta) > 0
      ? "bg-green-100 text-green-600"
      : "bg-red-100 text-red-600";
  return (
    <div className="rounded-lg border border-gray-200 py-4 px-6 bg-white flex flex-col gap-4 overflow-hidden">
      <div className="text-gray-500 text-sm">{label}</div>
      <div className="flex items-center justify-between gap-8 h-full">
        <div className="flex items-center gap-2">
          <div className="text-2xl font-bold">
            {value?.toLocaleString("en-us")}
          </div>
          <div className="text-gray-400">{icon}</div>
        </div>
        {chart ? <div className="relative w-full h-8">{chart}</div> : null}
        {delta ? (
          <div className="flex items-center gap-2 text-xs">
            <div className={`rounded-lg p-1 font-semibold ${deltaClass}`}>
              {deltaValue}
            </div>
            <div className="text-gray-500 hidden md:block whitespace-nowrap">
              {deltaLabel}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
});
