import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the retrieved cluster. */
export const StatusGetClusterOutput = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Idle: "IDLE",
  Inactive: "INACTIVE",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Deleted: "DELETED",
  Failed: "FAILED",
  PendingSetup: "PENDING_SETUP",
  PendingDelete: "PENDING_DELETE",
} as const;
export type StatusGetClusterOutput =
  | (typeof StatusGetClusterOutput)[keyof typeof StatusGetClusterOutput]
  | (string & {});

export const statusGetClusterOutputSchema: EnumSchema<StatusGetClusterOutput> =
  s.enumOf<StatusGetClusterOutput>(StatusGetClusterOutput);
