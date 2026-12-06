import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { multiRegionPropertiesSchema, type MultiRegionProperties } from "./multi-region-properties.js";

export type ClusterRequest = {
  /**
   * If enabled, you can't delete your cluster. You must first disable this property before you can
   * delete your cluster.
   */
  deletionProtectionEnabled?: boolean;
  /**
   * The KMS key that encrypts and protects the data on your cluster. You can specify the ARN, ID,
   * or alias of an existing key or have Amazon Web Services create a default key for you.
   */
  kmsEncryptionKey?: string;
  /** A map of key and value pairs to use to tag your cluster. */
  tags?: Record<string, string>;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * Idempotency ensures that an API request completes only once. With an idempotent request, if the
   * original request completes successfully, the subsequent retries with the same client token
   * return the result from the original successful request and they have no additional effect. If
   * you don't specify a client token, the Amazon Web Services SDK automatically generates one.
   */
  clientToken?: string;
  multiRegionProperties?: MultiRegionProperties;
  /**
   * An optional resource-based policy document in JSON format that defines access permissions for
   * the cluster.
   */
  policy?: string;
  /**
   * An optional field that controls whether to bypass the lockout prevention check. When set to
   * true, this parameter allows you to apply a policy that might lock you out of the cluster. Use
   * with caution.
   */
  bypassPolicyLockoutSafetyCheck?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterRequestSchema: Schema<ClusterRequest> = s.object<ClusterRequest>(
  {
    deletionProtectionEnabled: s.optional(s.boolean()),
    kmsEncryptionKey: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    clientToken: s.optional(s.string()),
    multiRegionProperties: s.optional(s.lazy(() => multiRegionPropertiesSchema)),
    policy: s.optional(s.string()),
    bypassPolicyLockoutSafetyCheck: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
