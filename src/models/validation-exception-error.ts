import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonSchema, type Reason } from "./reason.js";
import {
  validationExceptionFieldSchema,
  type ValidationExceptionField,
} from "./validation-exception-field.js";

export type ValidationExceptionError = {
  message: string;
  /** The reason for the validation exception. */
  reason: Reason;
  /** A list of fields that didn't validate. */
  fieldList?: ValidationExceptionField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationExceptionErrorSchema: Schema<ValidationExceptionError> =
  s.object<ValidationExceptionError>(
    {
      message: s.string(),
      reason: reasonSchema,
      fieldList: s.optional(s.array(s.lazy(() => validationExceptionFieldSchema))),
    },
    { additionalProperties: s.json() },
  );
