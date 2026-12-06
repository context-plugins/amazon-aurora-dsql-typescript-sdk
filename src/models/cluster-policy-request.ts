import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClusterPolicyRequest = {
  /**
   * The resource-based policy document to attach to the cluster. This should be a valid JSON policy
   * document that defines permissions and conditions.
   */
  policy: string;
  /**
   * A flag that allows you to bypass the policy lockout safety check. When set to true, this
   * parameter allows you to apply a policy that might lock you out of the cluster. Use with
   * caution.
   */
  bypassPolicyLockoutSafetyCheck?: boolean;
  /**
   * The expected version of the current policy. This parameter ensures that you're updating the
   * correct version of the policy and helps prevent concurrent modification conflicts.
   */
  expectedPolicyVersion?: string;
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterPolicyRequestSchema: Schema<ClusterPolicyRequest> = s.object<ClusterPolicyRequest>(
  {
    policy: s.string(),
    bypassPolicyLockoutSafetyCheck: s.optional(s.boolean()),
    expectedPolicyVersion: s.optional(s.string()),
    clientToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
