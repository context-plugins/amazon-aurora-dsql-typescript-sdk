import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusStreamSummarySchema, type StatusStreamSummary } from "./status-stream-summary.js";

export type StreamSummary = {
  /** The ID of the cluster. */
  clusterIdentifier: string;
  /** The ID of the stream. */
  streamIdentifier: string;
  /** The ARN of the stream. */
  arn: string;
  /** The timestamp when the stream was created. */
  creationTime: Date;
  /** The current status of the stream. */
  status: StatusStreamSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamSummarySchema: Schema<StreamSummary> = s.object<StreamSummary>(
  {
    clusterIdentifier: s.string(),
    streamIdentifier: s.string(),
    arn: s.string(),
    creationTime: s.dateTime(),
    status: statusStreamSummarySchema,
  },
  { additionalProperties: s.json() },
);
