import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutClusterPolicyOutput = {
  /** The version of the policy after it has been updated or created. */
  policyVersion: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putClusterPolicyOutputSchema: Schema<PutClusterPolicyOutput> = s.object<PutClusterPolicyOutput>(
  {
    policyVersion: s.string(),
  },
  { additionalProperties: s.json() },
);
