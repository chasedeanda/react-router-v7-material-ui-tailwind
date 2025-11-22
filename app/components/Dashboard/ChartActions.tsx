import { ButtonGroup, Button } from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import PrintIcon from "@mui/icons-material/Print";
import StarBorderIcon from "@mui/icons-material/StarBorder";

export default function ChartActions() {
  return (
    <ButtonGroup
      variant="text"
      aria-label="Chart Actions"
      size="small"
      sx={{
        "& .MuiButton-root": {
          minWidth: 0,
          lineHeight: 1,
        },
        "& .MuiSvgIcon-root": {
          fontSize: "1rem",
        },
      }}
    >
      <Button>
        <DownloadIcon />
      </Button>
      <Button>
        <PrintIcon />
      </Button>
      <Button>
        <StarBorderIcon />
      </Button>
    </ButtonGroup>
  );
}
