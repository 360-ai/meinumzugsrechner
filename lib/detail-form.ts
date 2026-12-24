import { sanitizeUmzugForm } from "./form-sanitize";
import type { UmzugFormData } from "./types";

/** A detailed calculation must never take the quick-estimate early return. */
export function prepareDetailForm(raw: unknown): UmzugFormData {
  const form = sanitizeUmzugForm(raw);
  delete form.summary.quickEstimate;
  return form;
}
