import { Button } from "@mui/material";
import {
  DataGrid,
  type GridRowsProp,
  type GridColDef,
  type GridRenderCellParams,
} from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import { useUserContext } from "~/context";
import type { User } from "~/types";

export default function AdminSettings() {
  const user = useUserContext();

  const [users, setUsers] = useState<User[]>([]);

  const userColumns: Partial<Record<keyof User | "actions", string>> = {
    id: "ID",
    name: "Name",
    email: "Email",
    actions: "",
  };

  const columnDef: GridColDef[] = Object.entries(userColumns).map(
    ([key, label]) => {
      if (key === "actions") {
        return {
          field: key,
          headerName: label,
          flex: 1,
          sortable: false,
          filterable: false,
          renderCell: ActionsCell,
        };
      }

      return {
        field: key,
        headerName: label,
        flex: 1,
      };
    }
  );

  const byColumn: GridRowsProp = users;
  useEffect(() => {
    if (user) {
      setUsers([user]);
    }
  }, [user]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Users</h1>
        <Button variant="contained">+ Add User</Button>
      </div>
      <DataGrid rows={byColumn} columns={columnDef} />
    </div>
  );
}

function ActionsCell(params: GridRenderCellParams) {
  return (
    <div className="flex gap-2 items-center justify-end mt-2">
      <Button onClick={() => console.log("Edit", params.row)}>Edit</Button>
      <div className="border-r border-blue-200 w-1 h-5"></div>
      <Button onClick={() => console.log("Delete", params.row)}>Delete</Button>
    </div>
  );
}
