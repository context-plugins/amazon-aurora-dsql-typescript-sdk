import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonAuroraDsqlStreamApiSchema,
  type StatusAmazonAuroraDsqlStreamApi,
} from "./status-amazon-aurora-dsql-stream-api.js";

export type CreateStreamOutput = {
  /** The ID of the cluster for the created stream. */
  clusterIdentifier: string;
  /** The ID of the created stream. */
  streamIdentifier: string;
  /** The ARN of the created stream. */
  arn: string;
  /** The status of the created stream. */
  status: StatusAmazonAuroraDsqlStreamApi;
  /** The time when created the stream. */
  creationTime: Date;
  /** The ordering mode of the created stream. @default "UNORDERED" */
  ordering?: "UNORDERED";
  /** The format of the created stream records. @default "JSON" */
  format?: "JSON";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createStreamOutputSchema: Schema<CreateStreamOutput> = s.object<CreateStreamOutput>(
  {
    clusterIdentifier: s.string(),
    streamIdentifier: s.string(),
    arn: s.string(),
    status: statusAmazonAuroraDsqlStreamApiSchema,
    creationTime: s.dateTime(),
    ordering: s.defaulted(s.literal("UNORDERED"), "UNORDERED"),
    format: s.defaulted(s.literal("JSON"), "JSON"),
  },
  { additionalProperties: s.json() },
);
