import CsvUpload from "@/components/csv/CsvUpload";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <section className="text-center mt-20">
        <h2 className="text-3xl font-bold">
          Upload your running data
        </h2>
        <p className="text-muted-foreground mt-2">
          Visualize miles, averages and performance insights
        </p>
      </section>

      <CsvUpload />
    </main>
  );
}
