import { Card } from "@/components/ui/card";

type PersonMetric = {
  person: string;
  total: number;
  avg: number;
  max: number;
  min: number;
};

export default function PersonMetricsTable({
  data,
}: {
  data: PersonMetric[];
}) {
  return (
    <Card className="p-6">
      <h2 className="text-lg font-semibold mb-4">Per-Person Metrics</h2>

      <table className="w-full text-sm">
        <thead className="border-b">
          <tr className="text-left">
            <th className="py-2">Person</th>
            <th>Total</th>
            <th>Avg</th>
            <th>Max</th>
            <th>Min</th>
          </tr>
        </thead>
        <tbody>
          {data.map((p) => (
            <tr key={p.person} className="border-b last:border-0">
              <td className="py-2">{p.person}</td>
              <td>{p.total}</td>
              <td>{p.avg}</td>
              <td>{p.max}</td>
              <td>{p.min}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
