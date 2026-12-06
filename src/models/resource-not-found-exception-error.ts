import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceNotFoundExceptionError = {
  message: string;
  /** The resource ID could not be found. */
  resourceId: string;
  /** The resource type could not be found. */
  resourceType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceNotFoundExceptionErrorSchema: Schema<ResourceNotFoundExceptionError> =
  s.object<ResourceNotFoundExceptionError>(
    {
      message: s.string(),
      resourceId: s.string(),
      resourceType: s.string(),
    },
    { additionalProperties: s.json() },
  );
