import { MenuItem, Select, type SelectChangeEvent } from "@mui/material";
import { useSearchParams } from "react-router";

export default function Dashboard() {
  const [searchParams, setSearchParams] = useSearchParams();

  const period = parseInt(searchParams.get("period") || "7", 10);

  const handlePeriodChange = (e: SelectChangeEvent<number>) => {
    setSearchParams((prev) => {
      prev.set("period", e.target.value.toString());
      return prev;
    });
  };

  return (
    <Select
      size="small"
      value={period}
      onChange={handlePeriodChange}
      className="rounded-lg bg-white"
    >
      <MenuItem value="1">Past 24 Hours</MenuItem>
      <MenuItem value="7">Past 7 Days</MenuItem>
      <MenuItem value="30">Past 30 Days</MenuItem>
    </Select>
  );
}
