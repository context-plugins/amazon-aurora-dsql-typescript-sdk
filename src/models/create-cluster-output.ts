import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionDetailsSchema, type EncryptionDetails } from "./encryption-details.js";
import { multiRegionPropertiesSchema, type MultiRegionProperties } from "./multi-region-properties.js";
import { statusSchema, type Status } from "./status.js";

export type CreateClusterOutput = {
  /** The ID of the created cluster. */
  identifier: string;
  /** The ARN of the created cluster. */
  arn: string;
  /** The status of the created cluster. */
  status: Status;
  /** The time of when created the cluster. */
  creationTime: Date;
  multiRegionProperties?: MultiRegionProperties;
  encryptionDetails?: EncryptionDetails;
  /** Whether deletion protection is enabled on this cluster. */
  deletionProtectionEnabled: boolean;
  /** The connection endpoint for the created cluster. */
  endpoint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createClusterOutputSchema: Schema<CreateClusterOutput> = s.object<CreateClusterOutput>(
  {
    identifier: s.string(),
    arn: s.string(),
    status: statusSchema,
    creationTime: s.dateTime(),
    multiRegionProperties: s.optional(s.lazy(() => multiRegionPropertiesSchema)),
    encryptionDetails: s.optional(s.lazy(() => encryptionDetailsSchema)),
    deletionProtectionEnabled: s.boolean(),
    endpoint: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
