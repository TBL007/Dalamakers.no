import { NextRequest, NextResponse } from "next/server";
import {
  getPrinter,
  getPrinterIds,
} from "@/app/lib/printers";

export async function GET(
  request: NextRequest,
  context: {
    params: Promise<{
      printerId: string;
    }>;
  }
) {
  const { printerId } = await context.params;

  console.log("Printer requested:", printerId);

  const configuredId = getPrinterIds().find(
    (id) =>
      id.toLowerCase() === printerId.toLowerCase()
  );

  if (!configuredId) {
    return NextResponse.json(
      {
        error: "Unknown printer",
        requested: printerId,
        available: getPrinterIds(),
      },
      { status: 404 }
    );
  }

  try {
    const printer = getPrinter(configuredId);

    console.log(
      `Connecting to ${printer.url}`
    );

    const controller = new AbortController();

    const timeout = setTimeout(() => {
      controller.abort();
    }, 5000);

    let response: Response;

    try {
      response = await fetch(
        `${printer.url}/api/v1/status`,
        {
          headers: {
            "X-Api-Key": printer.apiKey,
            Accept: "application/json",
          },
          cache: "no-store",
          signal: controller.signal,
        }
      );
    } finally {
      clearTimeout(timeout);
    }

    const text = await response.text();

    console.log(
      "Printer response:",
      response.status,
      text
    );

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

    return NextResponse.json({
      printer: printer.id,

      // Keep the raw data for now so we can see
      // exactly what your XL returns.
      raw: data,

      status:
        data?.printer?.state ??
        data?.state ??
        "UNKNOWN",

      progress: data?.progress ?? null,
      filename: data?.filename ?? null,

      nozzleTemp: data?.nozzleTemp ?? null,
      nozzleTarget: data?.nozzleTarget ?? null,

      bedTemp: data?.bedTemp ?? null,
      bedTarget: data?.bedTarget ?? null,
    });
  } catch (error) {
    console.error(
      "Printer connection failed:",
      error
    );

    if (
      error instanceof Error &&
      error.name === "AbortError"
    ) {
      return NextResponse.json({
        printer: configuredId,
        status: "TIMEOUT",
        error:
          "Printer did not respond within 5 seconds",
      });
    }

    return NextResponse.json({
      printer: configuredId,
      status: "ERROR",
      error:
        error instanceof Error
          ? error.message
          : "Unknown error",
    });
  }
}