import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the retrieved stream. */
export const StatusGetStreamOutput = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Deleting: "DELETING",
  Deleted: "DELETED",
  Failed: "FAILED",
  Impaired: "IMPAIRED",
} as const;
export type StatusGetStreamOutput =
  | (typeof StatusGetStreamOutput)[keyof typeof StatusGetStreamOutput]
  | (string & {});

export const statusGetStreamOutputSchema: EnumSchema<StatusGetStreamOutput> =
  s.enumOf<StatusGetStreamOutput>(StatusGetStreamOutput);
