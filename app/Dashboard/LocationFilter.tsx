import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import Button from "@mui/material/Button";
import ButtonGroup from "@mui/material/ButtonGroup";
import RoomIcon from "@mui/icons-material/Room";
import PublicIcon from "@mui/icons-material/Public";

export default function LocationFilter() {
  const [coords, setCoords] = useState<{
    latitude: number;
    longitude: number;
    accuracy: number;
  } | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();

  const location = searchParams.get("location");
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
    setSearchParams((prev) => {
      prev.set(
        "location",
        e === "near" ? `${coords?.latitude},${coords?.longitude}` : "global"
      );
      return prev;
    });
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
        >
          <RoomIcon className="mr-1" />
          Near Me
        </Button>
        <Button
          className={
            !location || location === "global"
              ? "bg-blue-500! text-white!"
              : "bg-white!"
          }
          onClick={() => handleLocationChange("global")}
        >
          <PublicIcon className="mr-1" />
          Global
        </Button>
      </ButtonGroup>
    </div>
  );
}
