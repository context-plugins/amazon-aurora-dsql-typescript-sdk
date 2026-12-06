import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionStatusSchema, type EncryptionStatus } from "./encryption-status.js";
import { encryptionTypeSchema, type EncryptionType } from "./encryption-type.js";

export type EncryptionDetails = {
  /** The type of encryption that protects the data on your cluster. */
  encryptionType: EncryptionType;
  /** The ARN of the KMS key that encrypts data in the cluster. */
  kmsKeyArn?: string;
  /** The status of encryption for the cluster. */
  encryptionStatus: EncryptionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const encryptionDetailsSchema: Schema<EncryptionDetails> = s.object<EncryptionDetails>(
  {
    encryptionType: encryptionTypeSchema,
    kmsKeyArn: s.optional(s.string()),
    encryptionStatus: encryptionStatusSchema,
  },
  { additionalProperties: s.json() },
);
