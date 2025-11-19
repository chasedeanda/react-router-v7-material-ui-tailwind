import type { Earthquake, ResponseData } from "~/types";

// www.seismicportal.eu/fdsnws/event/1/query?limit=10&start=start&end=end&lat=lat&lon=long&format=json

export const fetchSeismicData = async ({
  period,
  location,
}: {
  period: string;
  location?: string | null;
}): Promise<Earthquake[]> => {
  const requestURL = new URL(
    "https://www.seismicportal.eu/fdsnws/event/1/query"
  );
  requestURL.searchParams.append("format", "json");

  const end = new Date();
  const start = new Date(end.getTime() - parseInt(period) * 60 * 60 * 1000);
  requestURL.searchParams.append("start", start.toISOString());
  requestURL.searchParams.append("end", end.toISOString());
  if (location && location !== "global") {
    const [lat, lon] = location.split(",").map(Number);
    requestURL.searchParams.append("lat", lat.toString());
    requestURL.searchParams.append("lon", lon.toString());

    requestURL.searchParams.append("maxradius", "5");
    requestURL.searchParams.append("minradius", "0.1");
  }
  const response = await fetch(requestURL.toString());
  if (!response.json) return [];
  const data: ResponseData = await response.json();

  return data.features.map((feature) => ({
    id: feature.id,
    magnitude: feature.properties.mag,
    depth: feature.properties.depth,
    region: feature.properties.flynn_region,
    time: new Date(feature.properties.time).toISOString(),
    latitude: feature.properties.lat,
    longitude: feature.properties.lon,
  })) as Earthquake[];
};
