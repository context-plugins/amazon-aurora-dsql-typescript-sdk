import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClusterSummary = {
  /** The ID of the cluster. */
  identifier: string;
  /** The ARN of the cluster. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterSummarySchema: Schema<ClusterSummary> = s.object<ClusterSummary>(
  {
    identifier: s.string(),
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
