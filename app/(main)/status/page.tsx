"use client";

import { useEffect, useState } from "react";
import PrinterCard from "../components/statusCard";

interface Printer {
  id: string;
  name: string;
}

export default function Home() {
  const [printers, setPrinters] = useState<Printer[]>([]);

  useEffect(() => {
    async function loadPrinters() {
      try {
        const response = await fetch("/api/printers", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();

        setPrinters(data);
      } catch (error) {
        console.error("Failed to load printers:", error);
      }
    }

    void loadPrinters();
  }, []);

  return (
    <main className="dashboard-container">
      <div className="printer-grid">
        {printers.map((printer) => (
          <PrinterCard
            key={printer.id}
            id={printer.id}
            name={printer.name}
            apiEndpoint={`/api/printers/${encodeURIComponent(printer.id)}`}
          />
        ))}
      </div>
    </main>
  );
}
