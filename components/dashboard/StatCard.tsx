import { Card } from "@/components/ui/card";

export default function StatCard({
  title,
  value,
}: {
  title: string;
  value: number;
}) {
  return (
    <Card className="p-6 text-center">
      <p className="text-sm text-muted-foreground">{title}</p>
      <h2 className="text-3xl font-bold mt-2">{value}</h2>
    </Card>
  );
}
