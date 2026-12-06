import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the stream. */
export const StatusStreamSummary = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Deleting: "DELETING",
  Deleted: "DELETED",
  Failed: "FAILED",
  Impaired: "IMPAIRED",
} as const;
export type StatusStreamSummary =
  | (typeof StatusStreamSummary)[keyof typeof StatusStreamSummary]
  | (string & {});

export const statusStreamSummarySchema: EnumSchema<StatusStreamSummary> =
  s.enumOf<StatusStreamSummary>(StatusStreamSummary);
