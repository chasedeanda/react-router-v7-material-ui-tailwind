import type { Earthquake } from '~/types';

export const fetchSeismicData = async (): Promise<Earthquake[]> => {
  const response = await fetch(
    'https://www.seismicportal.eu/testimonies-ws/api/search?&format=text&includeTestimonies=false&downloadAsFile=false&orderby=time-desc&offset=1&limit=10'
  );
  const rawResults: string = await response.text();
  const data = parseCSVData(rawResults);

  console.log(data);
  return data;
};

const parseCSVData = (csvData: string): Earthquake[] => {
  // Separate header from row data
  const [headerString, ...rowData] = csvData.split('\n');
  // Clean header titles
  const headers = headerString.replace(/#/, '').split('|');
  return rowData.reduce((dataArr: Earthquake[], row) => {
    const columns = row.split('|');
    const rowResults = headers.map((header, i) => [header, columns[i]]);
    dataArr.push(Object.fromEntries(rowResults));
    return dataArr;
  }, []);
};
