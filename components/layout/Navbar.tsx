import { Activity } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="w-full border-b bg-white">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-2">
        <Activity className="h-6 w-6 text-indigo-600" />
        <h1 className="text-lg font-semibold">CSV Runner Dashboard</h1>
      </div>
    </nav>
  );
}
