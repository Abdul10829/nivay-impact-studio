export type SampleTheme = "emerald" | "blue" | "sand";

type SamplePageBase = {
  id: string;
  label: string;
};

export type SampleImagePage = SamplePageBase & {
  kind: "image";
  src: string;
  alt: string;
};

export type SampleMetric = {
  label: string;
  value: string;
  detail?: string;
};

export type SampleCoverPage = SamplePageBase & {
  kind: "cover";
  title: string;
  subtitle: string;
  theme: SampleTheme;
  metrics: SampleMetric[];
};

/** A formal Saudi school-document cover, drawn in HTML (no image). */
export type SampleDocumentCoverPage = SamplePageBase & {
  kind: "document";
  title: string;
  subtitle: string;
  details: [label: string, value: string][];
};

export type SampleSummaryPage = SamplePageBase & {
  kind: "summary";
  title: string;
  intro: string;
  metrics: SampleMetric[];
  points: string[];
  note?: string;
};

export type SampleTablePage = SamplePageBase & {
  kind: "table";
  title: string;
  intro: string;
  columns: string[];
  rows: string[][];
  note?: string;
};

export type SampleChartSeries = {
  key: "before" | "after" | "value";
  label: string;
  color: "primary" | "secondary";
};

export type SampleChartPage = SamplePageBase & {
  kind: "chart";
  title: string;
  intro: string;
  data: { label: string; before?: number; after?: number; value?: number }[];
  series: SampleChartSeries[];
  columns: string[];
  rows: string[][];
  note?: string;
};

export type SampleTimelinePage = SamplePageBase & {
  kind: "timeline";
  title: string;
  intro: string;
  steps: { timeframe: string; title: string; description: string }[];
};

export type SampleEvidencePage = SamplePageBase & {
  kind: "evidence";
  title: string;
  intro: string;
  items: { id: string; title: string; type: string; description: string; preview: string }[];
};

export type SamplePage =
  | SampleImagePage
  | SampleCoverPage
  | SampleDocumentCoverPage
  | SampleSummaryPage
  | SampleTablePage
  | SampleChartPage
  | SampleTimelinePage
  | SampleEvidencePage;

export type WorkSample = {
  id: string;
  category: string;
  title: string;
  description: string;
  service: string;
  pages: SamplePage[];
};

export type SampleRequest = {
  type: string;
  sample?: string;
};
