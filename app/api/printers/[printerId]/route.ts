import { NextRequest, NextResponse } from "next/server";
import { getPrinter, getPrinterIds } from "@/app/lib/printers";

export async function GET(
  request: NextRequest,
  context: {
    params: Promise<{
      printerId: string;
    }>;
  },
) {
  const { printerId } = await context.params;

  console.log("Printer requested:", printerId);

  const configuredId = getPrinterIds().find(
    (id) => id.toLowerCase() === printerId.toLowerCase(),
  );

  if (!configuredId) {
    return NextResponse.json(
      {
        error: "Unknown printer",
        requested: printerId,
        available: getPrinterIds(),
      },
      { status: 404 },
    );
  }

  try {
    const printer = getPrinter(configuredId);

    console.log(`Connecting to ${printer.url}`);

    const controller = new AbortController();

    const timeout = setTimeout(() => {
      controller.abort();
    }, 5000);

    async function fetchData(api: string) {
      let response: Response;

      try {
        response = await fetch(`${printer.url + api}`, {
          headers: {
            "X-Api-Key": printer.apiKey,
            Accept: "application/json",
          },
          cache: "no-store",
          signal: controller.signal,
        });
      } finally {
        clearTimeout(timeout);
      }

      const text = await response.text();
      console.log(printerId, text);
      if (!response.ok) {
        return NextResponse.json({
          printer: printer.id,
          status: "OFFLINE",
          httpStatus: response.status,
          response: text,
        });
      }

      let data;

      try {
        data = JSON.parse(text);
      } catch {
        return NextResponse.json({
          printer: printer.id,
          status: "ERROR",
          error: "Invalid JSON from printer",
          response: text,
        });
      }
      return data;
    }

    let status = await fetchData("/api/v1/status");
    let job = await fetchData("/api/v1/job");

    return NextResponse.json({
      printer: status.printer,
      job: job,
    });
  } catch (error) {
    console.error("Printer connection failed:", error);

    if (error instanceof Error && error.name === "AbortError") {
      return NextResponse.json({
        printer: configuredId,
        status: "TIMEOUT",
        error: "Printer did not respond within 5 seconds",
      });
    }

    return NextResponse.json({
      printer: configuredId,
      status: "ERROR",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
