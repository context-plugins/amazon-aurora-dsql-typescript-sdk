import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { multiRegionPropertiesSchema, type MultiRegionProperties } from "./multi-region-properties.js";

export type ClusterRequestUpdateCluster = {
  /** Specifies whether to enable deletion protection in your cluster. */
  deletionProtectionEnabled?: boolean;
  /**
   * The KMS key that encrypts and protects the data on your cluster. You can specify the ARN, ID,
   * or alias of an existing key or have Amazon Web Services create a default key for you. To switch
   * to the key owned by Amazon Web Services, specify the reserved value AWS_OWNED_KMS_KEY.
   */
  kmsEncryptionKey?: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * Idempotency ensures that an API request completes only once. With an idempotent request, if the
   * original request completes successfully. The subsequent retries with the same client token
   * return the result from the original successful request and they have no additional effect. If
   * you don't specify a client token, the Amazon Web Services SDK automatically generates one.
   */
  clientToken?: string;
  multiRegionProperties?: MultiRegionProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterRequestUpdateClusterSchema: Schema<ClusterRequestUpdateCluster> =
  s.object<ClusterRequestUpdateCluster>(
    {
      deletionProtectionEnabled: s.optional(s.boolean()),
      kmsEncryptionKey: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      multiRegionProperties: s.optional(s.lazy(() => multiRegionPropertiesSchema)),
    },
    { additionalProperties: s.json() },
  );
