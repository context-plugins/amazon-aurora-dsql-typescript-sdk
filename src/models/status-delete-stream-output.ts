import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the stream. */
export const StatusDeleteStreamOutput = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Deleting: "DELETING",
  Deleted: "DELETED",
  Failed: "FAILED",
  Impaired: "IMPAIRED",
} as const;
export type StatusDeleteStreamOutput =
  | (typeof StatusDeleteStreamOutput)[keyof typeof StatusDeleteStreamOutput]
  | (string & {});

export const statusDeleteStreamOutputSchema: EnumSchema<StatusDeleteStreamOutput> =
  s.enumOf<StatusDeleteStreamOutput>(StatusDeleteStreamOutput);
