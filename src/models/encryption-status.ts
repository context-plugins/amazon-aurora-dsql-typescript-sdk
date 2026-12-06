import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of encryption for the cluster. */
export const EncryptionStatus = {
  Enabled: "ENABLED",
  Updating: "UPDATING",
  KmsKeyInaccessible: "KMS_KEY_INACCESSIBLE",
  Enabling: "ENABLING",
} as const;
export type EncryptionStatus = (typeof EncryptionStatus)[keyof typeof EncryptionStatus] | (string & {});

export const encryptionStatusSchema: EnumSchema<EncryptionStatus> =
  s.enumOf<EncryptionStatus>(EncryptionStatus);
