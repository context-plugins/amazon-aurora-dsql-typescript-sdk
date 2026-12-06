import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { targetDefinitionSchema, type TargetDefinition } from "./target-definition.js";

export type StreamRequest = {
  /** Exactly one member is set. */
  targetDefinition: TargetDefinition;
  /**
   * The ordering mode for the stream. Determines how change events are ordered when delivered to
   * the target.
   *
   * @default "UNORDERED"
   */
  ordering?: "UNORDERED";
  /** The format of the stream records. @default "JSON" */
  format?: "JSON";
  /** A map of key and value pairs to use to tag your stream. */
  tags?: Record<string, string>;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * Idempotency ensures that an API request completes only once. With an idempotent request, if the
   * original request completes successfully, the subsequent retries with the same client token
   * return the result from the original successful request and they have no additional effect. If
   * you don't specify a client token, the Amazon Web Services SDK automatically generates one.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamRequestSchema: Schema<StreamRequest> = s.object<StreamRequest>(
  {
    targetDefinition: targetDefinitionSchema,
    ordering: s.defaulted(s.literal("UNORDERED"), "UNORDERED"),
    format: s.defaulted(s.literal("JSON"), "JSON"),
    tags: s.optional(s.record(s.string(), s.string())),
    clientToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
