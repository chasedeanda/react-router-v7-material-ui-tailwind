import type { Earthquake } from "~/types";
import { DataGrid, type GridRowsProp, type GridColDef } from "@mui/x-data-grid";

export default function EventsTable({ events }: { events: Earthquake[] }) {
  const eventColumns: Record<keyof Earthquake, string> = {
    ev_unid: "ID",
    ev_event_time: "Event Time",
    ev_latitude: "Latitude",
    ev_longitude: "Longitude",
    ev_mag_type: "Type",
    ev_mag_value: "Magnitude",
    ev_depth: "Depth",
    ev_region: "Region",
    ev_nbtestimonies: "Testimonies Count",
  };

  const columnDef: GridColDef[] = Object.entries(eventColumns).map(
    ([key, label]) => ({
      field: key,
      headerName: label,
      flex: 1,
    })
  );

  const byColumn: GridRowsProp = events.map((event: Earthquake, i) => ({
    id: i,
    ...event,
  }));

  return (
    <div>
      <DataGrid rows={byColumn} columns={columnDef} sx={{ border: 0 }} />
    </div>
  );
}
