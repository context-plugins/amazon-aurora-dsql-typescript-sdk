import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteClusterPolicyOutput = {
  /** The version of the policy that was deleted. */
  policyVersion: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteClusterPolicyOutputSchema: Schema<DeleteClusterPolicyOutput> =
  s.object<DeleteClusterPolicyOutput>(
    {
      policyVersion: s.string(),
    },
    { additionalProperties: s.json() },
  );
