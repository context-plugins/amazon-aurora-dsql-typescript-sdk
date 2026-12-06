import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the cluster. */
export const StatusDeleteClusterOutput = {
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
export type StatusDeleteClusterOutput =
  | (typeof StatusDeleteClusterOutput)[keyof typeof StatusDeleteClusterOutput]
  | (string & {});

export const statusDeleteClusterOutputSchema: EnumSchema<StatusDeleteClusterOutput> =
  s.enumOf<StatusDeleteClusterOutput>(StatusDeleteClusterOutput);
