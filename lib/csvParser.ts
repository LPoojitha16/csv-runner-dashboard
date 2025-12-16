import Papa from "papaparse";
import { RunnerRow } from "@/types/runner";

const REQUIRED_HEADERS = ["date", "person", "miles"];

export function parseCsv(
  file: File
): Promise<{ data?: RunnerRow[]; error?: string }> {
  return new Promise((resolve) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const headers = results.meta.fields || [];

        const missingHeaders = REQUIRED_HEADERS.filter(
          (h) => !headers.includes(h)
        );

        if (missingHeaders.length > 0) {
          resolve({
            error: `Missing columns: ${missingHeaders.join(", ")}`
          });
          return;
        }

        const rows: RunnerRow[] = [];

        for (const row of results.data as any[]) {
          const miles = Number(row.miles);

          if (!row.date || !row.person || isNaN(miles)) {
            resolve({ error: "Invalid data found in CSV rows" });
            return;
          }

          rows.push({
            date: row.date,
            person: row.person,
            miles,
          });
        }

        resolve({ data: rows });
      },
    });
  });
}
