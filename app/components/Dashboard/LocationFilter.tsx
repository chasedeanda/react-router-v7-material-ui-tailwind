import { useEffect, useState } from "react";
import Button from "@mui/material/Button";
import ButtonGroup from "@mui/material/ButtonGroup";
import RoomIcon from "@mui/icons-material/Room";
import PublicIcon from "@mui/icons-material/Public";

export default function LocationFilter({
  location,
  onChange,
}: {
  location: string;
  onChange: (period: string) => void;
}) {
  const [coords, setCoords] = useState<{
    latitude: number;
    longitude: number;
    accuracy: number;
  } | null>(null);
  useEffect(() => {
    if (!("geolocation" in navigator)) {
      console.warn("Geolocation not available");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        });
      },
      (error) => {
        console.error("Error getting geolocation:", error);
      }
    );
  }, []);

  const handleLocationChange = (e: "near" | "global") => {
    onChange(
      e === "near" ? `${coords?.latitude},${coords?.longitude}` : "global"
    );
  };

  return (
    <div className="flex items-center gap-4">
      <ButtonGroup variant="outlined" aria-label="Location">
        <Button
          className={
            location && location !== "global"
              ? "bg-blue-500! text-white!"
              : "bg-white!"
          }
          onClick={() => handleLocationChange("near")}
          data-testid="location-near"
        >
          <RoomIcon className="mr-1" />
          <span className="hidden md:block whitespace-nowrap">Near Me</span>
        </Button>
        <Button
          className={
            !location || location === "global"
              ? "bg-blue-500! text-white!"
              : "bg-white!"
          }
          onClick={() => handleLocationChange("global")}
          data-testid="location-global"
        >
          <PublicIcon className="mr-1" />
          <span className="hidden md:block">Global</span>
        </Button>
      </ButtonGroup>
    </div>
  );
}
