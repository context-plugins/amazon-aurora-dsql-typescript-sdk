import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetClusterPolicyOutput = {
  /** The resource-based policy document attached to the cluster, returned as a JSON string. */
  policy: string;
  /**
   * The version of the policy document. This version number is incremented each time the policy is
   * updated.
   */
  policyVersion: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getClusterPolicyOutputSchema: Schema<GetClusterPolicyOutput> = s.object<GetClusterPolicyOutput>(
  {
    policy: s.string(),
    policyVersion: s.string(),
  },
  { additionalProperties: s.json() },
);
