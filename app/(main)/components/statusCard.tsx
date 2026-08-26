"use client";

import { useEffect, useState, useCallback } from "react";
import "../../styles/Printercard.css";
import LiveVideo from "./Video";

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

        {/* Live feed */}
        {printer.live && (
          <div className="feed-cell">
            <button
              onClick={() => setIsOverlayOpen(true)}
              className="view-feed-btn"
            >
              <svg
                className="btn-icon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                />
              </svg>

              <span>Live Feed</span>
            </button>
          </div>
        )}

        {/* Error / attention message */}
        {showMessage && (
          <div className="message-row">{data.printer?.message}</div>
        )}
      </section>

      {/* =====================================================
          Video Modal
          ===================================================== */}

      {printer.live && isOverlayOpen && (
        <div className="overlay-backdrop">
          <div
            className="overlay-click-dismiss"
            onClick={() => setIsOverlayOpen(false)}
          />

          <div className="overlay-modal">
            <div className="modal-header">
              <div className="modal-title-group">
                <span className={`status-dot ${getStatusColorClass(status)}`} />

                <h2 className="modal-title">{printer.name}</h2>

                <span className="modal-status-text">({status})</span>
              </div>

              <button
                type="button"
                onClick={() => setIsOverlayOpen(false)}
                className="modal-close-btn"
                aria-label="Close modal"
              >
                <svg
                  className="btn-icon"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <div className="media-canvas">
              <LiveVideo stream={printer.live} />
            </div>

            <div className="modal-footer">
              <span>Endpoint: {apiEndpoint}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
