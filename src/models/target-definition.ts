import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kinesisTargetDefinitionSchema, type KinesisTargetDefinition } from "./kinesis-target-definition.js";

/** Exactly one member is set. */
export type TargetDefinition = {
  kinesis?: KinesisTargetDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetDefinitionSchema: Schema<TargetDefinition> = s.object<TargetDefinition>(
  {
    kinesis: s.optional(s.lazy(() => kinesisTargetDefinitionSchema)),
  },
  { additionalProperties: s.json() },
);
