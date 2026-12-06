import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetVpcEndpointServiceNameOutput = {
  /** The VPC endpoint service name. */
  serviceName: string;
  /** The VPC connection endpoint for the cluster. */
  clusterVpcEndpoint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getVpcEndpointServiceNameOutputSchema: Schema<GetVpcEndpointServiceNameOutput> =
  s.object<GetVpcEndpointServiceNameOutput>(
    {
      serviceName: s.string(),
      clusterVpcEndpoint: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
