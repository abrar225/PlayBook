import { ProgressBar } from "@/components/dithercn/progress-bar";

export function Upload({ percent = 68 }: { percent?: number } = {}) {
  return <ProgressBar label="Uploading report.pdf" value={percent} />;
}
