import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of encryption that protects the data on your cluster. */
export const EncryptionType = {
  AwsOwnedKmsKey: "AWS_OWNED_KMS_KEY",
  CustomerManagedKmsKey: "CUSTOMER_MANAGED_KMS_KEY",
} as const;
export type EncryptionType = (typeof EncryptionType)[keyof typeof EncryptionType] | (string & {});

export const encryptionTypeSchema: EnumSchema<EncryptionType> = s.enumOf<EncryptionType>(EncryptionType);
