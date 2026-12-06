import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the created stream. */
export const StatusAmazonAuroraDsqlStreamApi = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Deleting: "DELETING",
  Deleted: "DELETED",
  Failed: "FAILED",
  Impaired: "IMPAIRED",
} as const;
export type StatusAmazonAuroraDsqlStreamApi =
  | (typeof StatusAmazonAuroraDsqlStreamApi)[keyof typeof StatusAmazonAuroraDsqlStreamApi]
  | (string & {});

export const statusAmazonAuroraDsqlStreamApiSchema: EnumSchema<StatusAmazonAuroraDsqlStreamApi> =
  s.enumOf<StatusAmazonAuroraDsqlStreamApi>(StatusAmazonAuroraDsqlStreamApi);
