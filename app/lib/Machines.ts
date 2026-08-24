export interface Machine {
  id: string;
  name: string;
  url: string;
  apiKey: string;
  live: string;
}

export function getMachines(): Machine[] {
  const machines: Machine[] = JSON.parse(process.env.MACHINES ?? "[]");

  return machines.map((machine) => ({
    id: machine.id.toLowerCase(),
    name: machine.name,
    url: machine.url.startsWith("http://")
      ? machine.url
      : `http://${machine.url}`,
    apiKey: machine.apiKey,
    live: machine.live,
  }));
}

export function getMachine(id: string): Machine | undefined {
  const machines = getMachines();

  return machines.find((machine) => machine.id === id.toLowerCase()) as Machine;
}

export function getMachineIds(): string[] {
  return getMachines().map((machine) => machine.id);
}
