import { MenuItem, Select, type SelectChangeEvent } from "@mui/material";

export default function PeriodFilter({
  period,
  onChange,
}: {
  period: string;
  onChange: (period: string) => void;
}) {
  const handlePeriodChange = (e: SelectChangeEvent<string>) => {
    onChange(e.target.value.toString());
  };

  return (
    <Select
      size="small"
      value={period}
      onChange={(e) => handlePeriodChange(e)}
      className="rounded-lg bg-white"
    >
      <MenuItem value="1">Past Hour</MenuItem>
      <MenuItem value="24">Past 24 Hours</MenuItem>
      <MenuItem value="168">Past 7 Days</MenuItem>
      <MenuItem value="720">Past 30 Days</MenuItem>
    </Select>
  );
}
