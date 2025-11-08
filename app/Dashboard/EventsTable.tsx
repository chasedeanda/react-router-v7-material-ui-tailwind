import type { Earthquake } from "~/types";
import { DataGrid, type GridRowsProp, type GridColDef } from "@mui/x-data-grid";

export default function EventsTable({ events }: { events: Earthquake[] }) {
  const columnDef: GridColDef[] = [
    { field: "unid", headerName: "Event ID" },
    { field: "time", headerName: "Time" },
  ];

  const byColumn: GridRowsProp = events.map((value: Earthquake, i) => ({
    id: i,
    unid: value.ev_unid,
    time: value.ev_event_time,
  }));

  return (
    <div className="bg-white p-8 rounded-lg border border-gray-200">
      <h3 className="text-lg font-medium mb-4">Events Table</h3>
      <DataGrid rows={byColumn} columns={columnDef} />
    </div>
  );
}
