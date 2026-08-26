"use client";

import { useEffect, useState, useCallback } from "react";
import "../../styles/Printercard.css";

interface PrinterCardProps {
  printer: { name: string; live: string; id: string };
  apiEndpoint: string;
}

interface PrinterData {
  printer?: {
    state?: string;
    model?: string;
    nozzle?: string;
    location?: string;
    firmware?: string;
    material?: string;
    message?: string;
  };

  job?: {
    progress?: number;
    time_remaining?: number;
    time_printing?: number;
    filename?: string;
  };
}

export default function PrinterCard({
  printer,
  apiEndpoint,
}: PrinterCardProps) {
  const [status, setStatus] = useState("LOADING...");
  const [data, setData] = useState<PrinterData>({});
  const [isOverlayOpen, setIsOverlayOpen] = useState(false);
  const [hasPassed, setHasPassed] = useState(false);

  useEffect(() => {
    if (data.job && data.printer) return;

    const timer = setTimeout(() => setHasPassed(true), 5000);
    return () => clearTimeout(timer);
  }, [data]);

  const getStatusColorClass = (statusText: string) => {
    const state = statusText.toUpperCase();
    console.log(state);

    if (["PRINTING", "RUNNING"].includes(state)) {
      return "status-red";
    }

    if (["FINISHED", "IDLE", "READY"].includes(state)) {
      return "status-green";
    }

    return "status-amber";
  };

  const normalizeState = (state: string) => {
    return state.toUpperCase().replaceAll(" ", "_");
  };

  const fetchStatus = useCallback(async () => {
    try {
      const res = await fetch(apiEndpoint, {
        cache: "no-store",
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const result = (await res.json()) as PrinterData;

      const printerState = result.printer?.state || "UNKNOWN";

      setStatus(printerState);
      setData(result);
    } catch (error) {
      console.error(`Failed to fetch ${printer.name}:`, error);

      setStatus("ERROR");
    }
  }, [apiEndpoint, printer.name]);

  useEffect(() => {
    const initialFetch = setTimeout(() => void fetchStatus(), 0);

    const interval = setInterval(() => {
      void fetchStatus();
    }, 5000);

    return () => {
      clearTimeout(initialFetch);
      clearInterval(interval);
    };
  }, [fetchStatus]);

  useEffect(() => {
    if (!isOverlayOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOverlayOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isOverlayOpen]);

  function formatTime(seconds: number | undefined) {
    if (
      seconds === undefined ||
      seconds === null ||
      !Number.isFinite(Number(seconds))
    ) {
      return "";
    }

    const total = Math.max(0, Math.round(seconds));

    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);

    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }

    return `${minutes}m`;
  }

  const state = normalizeState(status);

  const progress = Math.max(0, Math.min(100, Number(data.job?.progress ?? 0)));

  const isPrinting = state === "PRINTING" || state === "RUNNING";

  const showMessage =
    Boolean(data.printer?.message) &&
    ["ATTENTION", "ERROR", "PAUSED"].includes(state);

  if (!data.job || !data.printer) {
    if (hasPassed)
      return (
        <div className="dashboard-message" style={{ color: "red" }}>
          Unable to load {printer.name}
        </div>
      );
    return <div className="dashboard-message">LOADING... {printer.name}</div>;
  }
  return (
    <>
      {/* =====================================================
          Printer Row
          ===================================================== */}

      <section className={`printer-row state-${state}`}>
        {/* Printer image */}
        <div className="image-cell">
          <img src={`/printers/${printer.id}.svg`} alt={printer.name} />
        </div>

        {/* Main information */}
        <div
          className="info-cell"
          style={
            {
              "--progress": `${progress}%`,
            } as React.CSSProperties
          }
        >
          {/* Progress background */}
          <div className="progress-wash" />

          <div className="info-content">
            {/* Name */}
            <div className="printer-name-row">
              <span
                className={`status-dot pulse ${getStatusColorClass(status)}`}
              />

              <h2 className="printer-name">{printer.name}</h2>
            </div>

            {/* Main details */}

            {/* Job information */}
            {data.job?.filename ||
            isPrinting ||
            data.job?.time_remaining !== undefined ? (
              <div className="job-line">
                <div className="status-box">
                  {state} {progress && isPrinting && progress.toFixed(0) + "%"}
                </div>

                {data.job?.filename && (
                  <span className="filename">{data.job.filename}</span>
                )}

                {data.job?.time_remaining !== undefined && (
                  <span className="meta">
                    {formatTime(data.job.time_remaining)} remaining
                  </span>
                )}

                {data.job?.time_printing !== undefined && (
                  <span className="meta">
                    {formatTime(data.job.time_printing)} elapsed
                  </span>
                )}
              </div>
            ) : (
              <div className="status-box">Ledig</div>
            )}
          </div>
        </div>

        {/* Error / attention message */}
        {showMessage && (
          <div className="message-row">{data.printer?.message}</div>
        )}
      </section>
    </>
  );
}
