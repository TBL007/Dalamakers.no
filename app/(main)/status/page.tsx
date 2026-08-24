import PrinterCard from "../components/statusCard";
import { getMachines } from "@/app/lib/Machines";

export default function Home() {
  const printers = getMachines();

  return (
    <main className="dashboard-container">
      <div className="printer-grid">
        {printers.map((printer) => (
          <PrinterCard
            key={printer.id}
            printer={printer}
            apiEndpoint={`/api/printers/${encodeURIComponent(printer.id)}`}
          />
        ))}
      </div>
    </main>
  );
}
