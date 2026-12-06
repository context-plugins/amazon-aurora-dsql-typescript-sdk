import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the created cluster. */
export const Status = {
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
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
