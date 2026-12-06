import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeleteClusterOutputSchema,
  type StatusDeleteClusterOutput,
} from "./status-delete-cluster-output.js";

export type DeleteClusterOutput = {
  /** The ID of the deleted cluster. */
  identifier: string;
  /** The ARN of the deleted cluster. */
  arn: string;
  /** The status of the cluster. */
  status: StatusDeleteClusterOutput;
  /** The time of when the cluster was created. */
  creationTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteClusterOutputSchema: Schema<DeleteClusterOutput> = s.object<DeleteClusterOutput>(
  {
    identifier: s.string(),
    arn: s.string(),
    status: statusDeleteClusterOutputSchema,
    creationTime: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
