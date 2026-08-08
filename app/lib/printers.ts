export interface PrinterConfig {
  id: string;
  name: string;
  url: string;
  apiKey: string;
}

function envKey(id: string) {
  return id
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, "_");
}

function displayName(id: string) {
  return id
    .split("_")
    .map((part) => part.toUpperCase())
    .join(" ");
}

export function getPrinterIds(): string[] {
  return (process.env.PRINTERS || "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
}

export function getPrinter(id: string): PrinterConfig {
  const key = envKey(id);

  const urlKey = `PRINTER_${key}_URL`;
  const apiKeyKey = `PRINTER_${key}_API_KEY`;

  const url = process.env[urlKey];
  const apiKey = process.env[apiKeyKey];

  if (!url) {
    throw new Error(`Missing ${urlKey}`);
  }

  if (!apiKey) {
    throw new Error(`Missing ${apiKeyKey}`);
  }

  return {
    id,
    name: displayName(id),
    url: url.startsWith("http") ? url : `http://${url}`,
    apiKey,
  };
}