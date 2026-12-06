import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorSchema, type Error } from "./error.js";

export type StatusReason = {
  /** The error code for the stream failure. */
  error: Error;
  /** The timestamp when the status was updated. */
  updatedAt: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statusReasonSchema: Schema<StatusReason> = s.object<StatusReason>(
  {
    error: errorSchema,
    updatedAt: s.string(),
  },
  { additionalProperties: s.json() },
);
