import type { Earthquake } from "~/types";
import { DataGrid, type GridRowsProp, type GridColDef } from "@mui/x-data-grid";
import React from "react";
import ChartActions from "./ChartActions";

export default React.memo(function EventsTable({
  events,
}: {
  events: Earthquake[];
}) {
  const eventColumns: Partial<Record<keyof Earthquake, string>> = {
    time: "Event Time",
    region: "Region",
    magnitude: "Magnitude",
    depth: "Depth",
  };

  const columnDef: GridColDef[] = Object.entries(eventColumns).map(
    ([key, label]) => ({
      field: key,
      headerName: label,
      flex: 1,
    })
  );

  const byColumn: GridRowsProp = events.map((event) => {
    return {
      ...event,
      time: new Date(event.time).toLocaleString(),
    };
  });

  return (
    <div className="h-full pb-8">
      <div className="flex items-center justify-between px-4">
        <h3 className="text-lg font-semibold">Recent Events</h3>
        <ChartActions />
      </div>
      <DataGrid
        rows={byColumn}
        columns={columnDef}
        sx={{
          border: 0,
          '& .MuiDataGrid-columnHeader[data-field="time"]': {
            pl: 2, // padding-left: theme.spacing(2)
          },

          // body cell
          '& .MuiDataGrid-cell[data-field="time"]': {
            pl: 2,
          },
        }}
        initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
        pageSizeOptions={[10, 25, 50, 100]}
        data-testid="events-table"
      />
    </div>
  );
});
