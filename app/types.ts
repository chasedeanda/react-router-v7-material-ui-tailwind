export type User = {
  id: number;
  name: string;
  email: string;
  authToken: string;
};
export type Earthquake = {
  id: string;
  magnitude: number;
  depth: number;
  region: string;
  time: string;
  latitude: number;
  longitude: number;
};
export type ResponseData = {
  features: Feature[];
  metadata: { count: number };
  type: string;
};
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
export type SocketResponse = {
  action: "create" | "update";
  data: Feature;
};
