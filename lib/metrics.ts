import { RunnerRow } from "@/types/runner";

export function calculateMetrics(data: RunnerRow[]) {
  const miles = data.map((d) => d.miles);

  const total = miles.reduce((a, b) => a + b, 0);
  const avg = total / miles.length;
  const max = Math.max(...miles);
  const min = Math.min(...miles);

  return {
    total,
    avg: Number(avg.toFixed(2)),
    max,
    min,
  };
}

export function calculatePerPersonMetrics(data: RunnerRow[]) {
  const map: Record<
    string,
    { total: number; count: number; max: number; min: number }
  > = {};

  data.forEach(({ person, miles }) => {
    if (!map[person]) {
      map[person] = {
        total: miles,
        count: 1,
        max: miles,
        min: miles,
      };
    } else {
      map[person].total += miles;
      map[person].count += 1;
      map[person].max = Math.max(map[person].max, miles);
      map[person].min = Math.min(map[person].min, miles);
    }
  });

  return Object.entries(map).map(([person, v]) => ({
    person,
    total: v.total,
    avg: Number((v.total / v.count).toFixed(2)),
    max: v.max,
    min: v.min,
  }));
}
