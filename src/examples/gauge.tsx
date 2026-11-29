import { Gauge } from "@/components/dithercn/gauge";

export function CpuGauge({ load = 64 }: { load?: number } = {}) {
  return <Gauge value={load} label="CPU load" unit="%" />;
}
