import type { SamplePage } from "./sample-types";

export const image = (id: string, label: string, src: string, alt: string): SamplePage => ({
  id,
  kind: "image",
  label,
  src,
  alt,
});
