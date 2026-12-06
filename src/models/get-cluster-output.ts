import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionDetailsSchema, type EncryptionDetails } from "./encryption-details.js";
import { multiRegionPropertiesSchema, type MultiRegionProperties } from "./multi-region-properties.js";
import { statusGetClusterOutputSchema, type StatusGetClusterOutput } from "./status-get-cluster-output.js";

export type GetClusterOutput = {
  /** The ID of the retrieved cluster. */
  identifier: string;
  /** The ARN of the retrieved cluster. */
  arn: string;
  /** The status of the retrieved cluster. */
  status: StatusGetClusterOutput;
  /** The time of when the cluster was created. */
  creationTime: Date;
  /** Whether deletion protection is enabled in this cluster. */
  deletionProtectionEnabled: boolean;
  multiRegionProperties?: MultiRegionProperties;
  tags?: Record<string, string>;
  encryptionDetails?: EncryptionDetails;
  /** The connection endpoint for the cluster. */
  endpoint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getClusterOutputSchema: Schema<GetClusterOutput> = s.object<GetClusterOutput>(
  {
    identifier: s.string(),
    arn: s.string(),
    status: statusGetClusterOutputSchema,
    creationTime: s.dateTime(),
    deletionProtectionEnabled: s.boolean(),
    multiRegionProperties: s.optional(s.lazy(() => multiRegionPropertiesSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    encryptionDetails: s.optional(s.lazy(() => encryptionDetailsSchema)),
    endpoint: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
