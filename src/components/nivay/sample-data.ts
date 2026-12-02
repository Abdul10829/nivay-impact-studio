import type { WorkSample } from "./sample-types";
import { PLAN_SAMPLES } from "./sample-data-plans";
import { REPORT_SAMPLES } from "./sample-data-reports";
import { SERVICE_SAMPLES } from "./sample-data-services";

export const SAMPLES = [
  ...REPORT_SAMPLES,
  ...PLAN_SAMPLES,
  ...SERVICE_SAMPLES,
] satisfies WorkSample[];
