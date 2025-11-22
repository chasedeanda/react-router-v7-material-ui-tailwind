import TerrainOutlinedIcon from "@mui/icons-material/TerrainOutlined";
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <div
      className={`text-gray-900 text-2xl font-semibold flex items-center gap-3 ${className}`}
    >
      <div className="rounded-lg bg-blue-500 w-8 h-8 flex items-center justify-center text-white">
        <TerrainOutlinedIcon />
      </div>
      Seismic Activity
    </div>
  );
}
