import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThrottlingExceptionError = {
  /** The message that the request was denied due to request throttling. */
  message: string;
  /** The request exceeds a service quota. */
  serviceCode?: string;
  /** The request exceeds a request rate quota. */
  quotaCode?: string;
  /** The request exceeds a request rate quota. Retry after seconds. */
  retryAfterSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const throttlingExceptionErrorSchema: Schema<ThrottlingExceptionError> =
  s.object<ThrottlingExceptionError>(
    {
      message: s.string(),
      serviceCode: s.optional(s.string()),
      quotaCode: s.optional(s.string()),
      retryAfterSeconds: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
