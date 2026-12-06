import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusGetStreamOutputSchema, type StatusGetStreamOutput } from "./status-get-stream-output.js";
import { statusReasonSchema, type StatusReason } from "./status-reason.js";
import { targetDefinitionSchema, type TargetDefinition } from "./target-definition.js";

export type GetStreamOutput = {
  /** The ID of the cluster for the retrieved stream. */
  clusterIdentifier: string;
  /** The ID of the retrieved stream. */
  streamIdentifier: string;
  /** The ARN of the retrieved stream. */
  arn: string;
  /** The current status of the retrieved stream. */
  status: StatusGetStreamOutput;
  /** The time when the stream was created. */
  creationTime: Date;
  /** The ordering mode of the stream. @default "UNORDERED" */
  ordering?: "UNORDERED";
  /** The format of the stream records. @default "JSON" */
  format?: "JSON";
  /** Exactly one member is set. */
  targetDefinition?: TargetDefinition;
  statusReason?: StatusReason;
  /** A map of tags associated with the stream. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStreamOutputSchema: Schema<GetStreamOutput> = s.object<GetStreamOutput>(
  {
    clusterIdentifier: s.string(),
    streamIdentifier: s.string(),
    arn: s.string(),
    status: statusGetStreamOutputSchema,
    creationTime: s.dateTime(),
    ordering: s.defaulted(s.literal("UNORDERED"), "UNORDERED"),
    format: s.defaulted(s.literal("JSON"), "JSON"),
    targetDefinition: s.optional(s.lazy(() => targetDefinitionSchema)),
    statusReason: s.optional(s.lazy(() => statusReasonSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
