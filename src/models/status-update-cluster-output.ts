import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the updated cluster. */
export const StatusUpdateClusterOutput = {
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
export type StatusUpdateClusterOutput =
  | (typeof StatusUpdateClusterOutput)[keyof typeof StatusUpdateClusterOutput]
  | (string & {});

export const statusUpdateClusterOutputSchema: EnumSchema<StatusUpdateClusterOutput> =
  s.enumOf<StatusUpdateClusterOutput>(StatusUpdateClusterOutput);
