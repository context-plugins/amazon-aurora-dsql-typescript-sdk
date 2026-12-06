import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusUpdateClusterOutputSchema,
  type StatusUpdateClusterOutput,
} from "./status-update-cluster-output.js";

export type UpdateClusterOutput = {
  /** The ID of the cluster to update. */
  identifier: string;
  /** The ARN of the updated cluster. */
  arn: string;
  /** The status of the updated cluster. */
  status: StatusUpdateClusterOutput;
  /** The time of when the cluster was created. */
  creationTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateClusterOutputSchema: Schema<UpdateClusterOutput> = s.object<UpdateClusterOutput>(
  {
    identifier: s.string(),
    arn: s.string(),
    status: statusUpdateClusterOutputSchema,
    creationTime: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
