import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reason for the validation exception. */
export const Reason = {
  UnknownOperation: "unknownOperation",
  CannotParse: "cannotParse",
  FieldValidationFailed: "fieldValidationFailed",
  DeletionProtectionEnabled: "deletionProtectionEnabled",
  Other: "other",
} as const;
export type Reason = (typeof Reason)[keyof typeof Reason] | (string & {});

export const reasonSchema: EnumSchema<Reason> = s.enumOf<Reason>(Reason);
