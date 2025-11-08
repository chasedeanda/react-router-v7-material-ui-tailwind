export type User = { id: number; name: string; authToken: string };
export type Earthquake = {
  id: string;
  magnitude: number;
  depth: number;
  region: string;
  time: Date;
  latitude: number;
  longitude: number;
};
