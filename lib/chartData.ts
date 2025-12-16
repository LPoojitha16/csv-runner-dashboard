import { RunnerRow } from "@/types/runner";

// Person-wise total miles
export function getMilesByPerson(data: RunnerRow[]) {
  const map: Record<string, number> = {};

  data.forEach((d) => {
    map[d.person] = (map[d.person] || 0) + d.miles;
  });

  return Object.entries(map).map(([person, miles]) => ({
    person,
    miles,
  }));
}

// Date-wise miles
export function getMilesByDate(data: RunnerRow[]) {
  return data.map((d) => ({
    date: d.date,
    miles: d.miles,
  }));
}
