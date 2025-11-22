import type { Earthquake } from "~/types";
import { DataGrid, type GridRowsProp, type GridColDef } from "@mui/x-data-grid";
import React from "react";
import { type ByRegion } from "~/hooks/useSeismicCharts";
import TrendChart from "./TrendChart";
import ChartActions from "./ChartActions";

export default React.memo(function TrendsByRegion({
  regions,
}: {
  regions: ByRegion[];
}) {
  const eventColumns: Partial<
    Record<keyof Earthquake | "events" | "trend", string>
  > = {
    region: "Region",
    events: "Total Events",
    trend: "",
  };

  const columnDef: GridColDef[] = Object.entries(eventColumns).map(
    ([key, label]) => {
      if (key === "trend") {
        return {
          field: key,
          headerName: label,
          flex: 1,
          sortable: false,
          filterable: false,
          renderCell: (params) => (
            <div style={{ width: "100%", height: "100%" }}>
              <TrendChart data={params.row.trend} />
              {params.row.trend}
            </div>
          ),
        };
      }
      return {
        field: key,
        headerName: label,
        flex: 1,
      };
    }
  );

  const byColumn: GridRowsProp = regions.map((region, i) => {
    return {
      id: i,
      region: region.region,
      events: region.count,
      trend: region.trend,
    };
  });

  return (
    <div className="h-full pb-8">
      <div className="flex items-center justify-between px-4">
        <h3 className="text-lg font-semibold">Regions</h3>
        <ChartActions />
      </div>
      <DataGrid
        rows={byColumn}
        columns={columnDef}
        sx={{
          border: 0,
          '& .MuiDataGrid-columnHeader[data-field="region"]': {
            pl: 2,
          },

          // body cell
          '& .MuiDataGrid-cell[data-field="region"]': {
            pl: 2,
          },
        }}
        initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
        pageSizeOptions={[10, 25, 50, 100]}
        data-testid="regions-table"
      />
    </div>
  );
});
