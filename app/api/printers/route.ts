import { NextResponse } from "next/server";
import {
  getPrinterIds,
  getPrinter,
} from "@/app/lib/printers";

export async function GET() {
  try {
    const ids = getPrinterIds();

    const printers = ids.map((id) => {
      const printer = getPrinter(id);

      return {
        id: printer.id,
        name: printer.name,
      };
    });

    return NextResponse.json(printers);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to load printers" },
      { status: 500 }
    );
  }
}