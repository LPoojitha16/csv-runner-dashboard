"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card } from "@/components/ui/card";

export default function PersonBarChart({ data }: { data: any[] }) {
  return (
    <Card className="p-6 h-80">
      <h3 className="font-semibold mb-4">Miles by Person</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="person" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="miles" fill="#6366f1" />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
