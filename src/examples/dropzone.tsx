import { Dropzone } from "@/components/dithercn/dropzone";

export function Attachments() {
  return (
    <Dropzone
      accept="image/*,application/pdf"
      maxSize={10 * 1024 * 1024}
      maxFiles={5}
      onFilesChange={({ accepted }) => { document.title = accepted.length + " files selected" }}
    />
  );
}
