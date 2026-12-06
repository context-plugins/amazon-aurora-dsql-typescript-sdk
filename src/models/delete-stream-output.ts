import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeleteStreamOutputSchema,
  type StatusDeleteStreamOutput,
} from "./status-delete-stream-output.js";

export type DeleteStreamOutput = {
  /** The ID of the cluster for the deleted stream. */
  clusterIdentifier: string;
  /** The ID of the deleted stream. */
  streamIdentifier: string;
  /** The ARN of the deleted stream. */
  arn: string;
  /** The status of the stream. */
  status: StatusDeleteStreamOutput;
  /** The time when the stream was created. */
  creationTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteStreamOutputSchema: Schema<DeleteStreamOutput> = s.object<DeleteStreamOutput>(
  {
    clusterIdentifier: s.string(),
    streamIdentifier: s.string(),
    arn: s.string(),
    status: statusDeleteStreamOutputSchema,
    creationTime: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
