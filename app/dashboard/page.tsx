"use client";

import { useEffect, useState } from "react";
import { RunnerRow } from "@/types/runner";
import { calculateMetrics } from "@/lib/metrics";
import StatCard from "@/components/dashboard/StatCard";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

export default function DashboardPage() {
  const [data, setData] = useState<RunnerRow[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("runnerData");
    if (stored) {
      setData(JSON.parse(stored));
    }
  }, []);

  if (data.length === 0) {
    return (
      <div className="p-10">
        <h1 className="text-xl font-semibold">No data found</h1>
      </div>
    );
  }

  // OVERALL METRICS
  const metrics = calculateMetrics(data);

  // PER-PERSON AGGREGATION
  const milesByPerson = Object.values(
    data.reduce((acc: any, curr) => {
      if (!acc[curr.person]) {
        acc[curr.person] = { person: curr.person, miles: 0 };
      }
      acc[curr.person].miles += curr.miles;
      return acc;
    }, {})
  );

  // DATE WISE DATA
  const milesByDate = data.map((d) => ({
    date: d.date,
    miles: d.miles,
  }));

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p className="text-muted-foreground mb-6">
        Running data overview
      </p>

      {/* METRIC CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-10">
        <StatCard title="Total Miles" value={metrics.total} />
        <StatCard title="Average Miles" value={metrics.avg} />
        <StatCard title="Max Run" value={metrics.max} />
        <StatCard title="Min Run" value={metrics.min} />
      </div>

      {/* CHARTS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* BAR CHART */}
        <div className="bg-white p-6 rounded-xl border">
          <h2 className="font-semibold mb-4">Miles by Person</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={milesByPerson}>
              <XAxis dataKey="person" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="miles" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* LINE CHART */}
        <div className="bg-white p-6 rounded-xl border">
          <h2 className="font-semibold mb-4">Miles over Time</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={milesByDate}>
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="miles" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
