"use client";

import { Upload, FileText } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { parseCsv } from "@/lib/csvParser";

export default function CsvUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return;

    setLoading(true);
    setError(null);

    const result = await parseCsv(file);

    if (result.error) {
      setError(result.error);
      setLoading(false);
      return;
    }

    if (result.data) {
      // Store data for dashboard
      localStorage.setItem("runnerData", JSON.stringify(result.data));

      // Navigate to dashboard
      window.location.href = "/dashboard";
    }

    setLoading(false);
  };

  return (
    <Card className="max-w-xl mx-auto mt-12 p-10 border-dashed border-2 bg-white text-center">
      <div className="flex flex-col items-center gap-5">
        <div className="h-14 w-14 flex items-center justify-center rounded-full bg-indigo-50">
          <Upload className="h-7 w-7 text-indigo-600" />
        </div>

        <h2 className="text-xl font-semibold">
          Upload your CSV file
        </h2>

        <p className="text-sm text-muted-foreground">
          Required columns: <b>date</b>, <b>person</b>, <b>miles</b>
        </p>

        <label className="w-full">
          <input
            type="file"
            accept=".csv"
            className="hidden"
            onChange={(e) => {
              setError(null);
              setFile(e.target.files?.[0] || null);
            }}
          />
          <div className="cursor-pointer border rounded-lg py-4 px-6 flex items-center justify-center gap-2 hover:bg-gray-50 transition">
            <FileText className="h-5 w-5" />
            <span>
              {file ? file.name : "Select CSV file"}
            </span>
          </div>
        </label>

        <Button
          className="w-full"
          disabled={!file || loading}
          onClick={handleUpload}
        >
          {loading ? "Analyzing..." : "Upload & Analyze"}
        </Button>

        {error && (
          <p className="text-sm text-red-600">
            {error}
          </p>
        )}
      </div>
    </Card>
  );
}
