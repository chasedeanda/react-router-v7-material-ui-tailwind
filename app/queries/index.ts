import type { Earthquake } from "~/types";

// www.seismicportal.eu/fdsnws/event/1/query?limit=10&start=start&end=end&lat=lat&lon=long&format=json

export const fetchSeismicData = async ({
  period,
}: {
  period: string;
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
