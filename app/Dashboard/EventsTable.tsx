import type { Earthquake } from "~/types";
import { DataGrid, type GridRowsProp, type GridColDef } from "@mui/x-data-grid";
import React from "react";

export default React.memo(function EventsTable({
  events,
}: {
  events: Earthquake[];
}) {
  const eventColumns: Record<keyof Earthquake, string> = {
    id: "ID",
    time: "Event Time",
    latitude: "Latitude",
    longitude: "Longitude",
    magnitude: "Magnitude",
    depth: "Depth",
    region: "Region",
  };

  const columnDef: GridColDef[] = Object.entries(eventColumns).map(
    ([key, label]) => ({
      field: key,
      headerName: label,
      flex: 1,
    })
  );

  const byColumn: GridRowsProp = events;

  return (
    <div>
      <DataGrid
        rows={byColumn}
        columns={columnDef}
        sx={{ border: 0 }}
        initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
        pageSizeOptions={[10, 25, 50, 100]}
      />
    </div>
  );
});
