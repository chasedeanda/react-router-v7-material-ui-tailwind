import { LineChart } from '@mui/x-charts/LineChart';

export function Welcome() {
  return (
    <main>
      <h1>Seismic Activity Tracker</h1>
      <LineChart
        xAxis={[{ data: [1, 2, 3, 5, 8, 10] }]}
        series={[
          {
            data: [2, 5.5, 2, 8.5, 1.5, 5],
          },
        ]}
        height={300}
      />
    </main>
  );
}
