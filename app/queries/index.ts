import type { Earthquake } from "~/types";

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
  const start = new Date();
  start.setDate(end.getDate() - parseInt(period));
  requestURL.searchParams.append("start", start.toISOString());
  requestURL.searchParams.append("end", end.toISOString());

  if (location && location !== "global") {
    const [lat, lon] = location.split(",").map(Number);
    requestURL.searchParams.append("lat", lat.toString());
    requestURL.searchParams.append("lon", lon.toString());

    requestURL.searchParams.append("maxradius", "5");
    requestURL.searchParams.append("minradius", "0.1");
  }

  type Feature = {
    id: string;
    properties: {
      depth: number;
      mag: number;
      flynn_region: string;
      lastupdate: string;
      lat: number;
      lon: number;
      time: string;
      unid: string;
    };
  };
  type ResponseData = {
    features: Feature[];
    metadata: { count: number };
    type: string;
  };
  const response = await fetch(requestURL.toString());
  if (!response.json) return [];
  const data: ResponseData = await response.json();

  return data.features.map((feature) => ({
    id: feature.id,
    magnitude: feature.properties.mag,
    depth: feature.properties.depth,
    region: feature.properties.flynn_region,
    time: new Date(feature.properties.time),
    latitude: feature.properties.lat,
    longitude: feature.properties.lon,
  })) as Earthquake[];
};
