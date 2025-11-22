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
  const menuItemClasses = `rounded-lg p-2 flex items-center gap-2 text-sm w-full cursor-pointer text-gray-600 hover:text-gray-700 hover:bg-gray-100`;

  return (
    <Select
      size="small"
      value={period}
      onChange={(e) => handlePeriodChange(e)}
      className="rounded-lg bg-white"
      data-testid="period-select"
    >
      <MenuItem value="1" className={menuItemClasses}>
        Past Hour
      </MenuItem>
      <MenuItem value="24" className={menuItemClasses}>
        Past 24 Hours
      </MenuItem>
      <MenuItem value="168" className={menuItemClasses}>
        Past 7 Days
      </MenuItem>
      <MenuItem value="720" className={menuItemClasses}>
        Past 30 Days
      </MenuItem>
    </Select>
  );
}
