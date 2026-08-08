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
    fetch("/api/printers")
      .then((res) => res.json())
      .then((data) => {
        console.log("Printers:", data);
        setPrinters(data);
      })
      .catch((error) => {
        console.error("Failed to load printers:", error);
      });
  }, []);

  return (
    <main>
      <div className="printer-grid">
        {printers.map((printer) => (
          <PrinterCard
            key={printer.id}
            name={printer.name}
            apiEndpoint={`/api/printers/${encodeURIComponent(printer.id)}`}
            img={`/printers/${printer.id}.png`}
          />
        ))}
      </div>
    </main>
  );
}
