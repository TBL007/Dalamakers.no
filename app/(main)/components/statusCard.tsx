"use client";

import { useCallback, useEffect, useState } from "react";
import "./styles/Printercard.css";

interface PrinterCardProps {
  name: string;
  apiEndpoint: string;
  img: string;
}

interface PrinterData {
  printer?: string;
  status?: string;
  progress?: number | null;
  filename?: string | null;
  nozzleTemp?: number | null;
  nozzleTarget?: number | null;
  bedTemp?: number | null;
  bedTarget?: number | null;
}

export default function PrinterCard({
  name,
  apiEndpoint,
  img,
}: PrinterCardProps) {
  const [data, setData] = useState<PrinterData>({
    status: "LOADING...",
  });

  const fetchStatus = useCallback(async () => {
    try {
      console.log("Fetching printer:", apiEndpoint);

      const response = await fetch(apiEndpoint, {
        cache: "no-store",
      });

      console.log("Printer API status:", response.status);

      if (!response.ok) {
        throw new Error(`API returned ${response.status}`);
      }

      const json = await response.json();

      console.log("Printer API data:", json);

      setData(json);
    } catch (error) {
      console.error("PrinterCard error:", error);

      setData({
        status: "ERROR",
      });
    }
  }, [apiEndpoint]);

  useEffect(() => {
    fetchStatus();

    const interval = setInterval(fetchStatus, 5000);

    return () => {
      clearInterval(interval);
    };
  }, [fetchStatus]);

  const status = (data.status || "UNKNOWN").toUpperCase();

  return (
    <div className="printer-card">
      <div className="printer-card-header">
        <div>
          <span
            className={`status-dot ${
              status === "PRINTING"
                ? "status-green"
                : status === "ERROR" || status === "OFFLINE"
                  ? "status-red"
                  : "status-amber"
            }`}
          />

          {name}
        </div>

        <strong>{status}</strong>
      </div>

      {img && <img src={img} alt={name} style={{ objectFit: "contain" }} />}

      {data.progress != null && (
        <div>Progress: {Math.round(data.progress)}%</div>
      )}

      {data.filename && <div>File: {data.filename}</div>}

      {data.nozzleTemp != null && (
        <div>
          Nozzle: {Math.round(data.nozzleTemp)}°C
          {data.nozzleTarget != null && ` / ${Math.round(data.nozzleTarget)}°C`}
        </div>
      )}

      {data.bedTemp != null && (
        <div>
          Bed: {Math.round(data.bedTemp)}°C
          {data.bedTarget != null && ` / ${Math.round(data.bedTarget)}°C`}
        </div>
      )}
    </div>
  );
}
