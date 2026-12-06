import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KinesisTargetDefinition = {
  /** The ARN of the Kinesis stream. */
  streamArn: string;
  /**
   * The ARN of the IAM role that grants permission to write to the Kinesis stream. This can be a
   * standard role (arn:aws:iam::account-id:role/role-name) or a role with a path prefix
   * (arn:aws:iam::account-id:role/service-role/role-name), such as roles auto-created by the
   * console.
   */
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kinesisTargetDefinitionSchema: Schema<KinesisTargetDefinition> =
  s.object<KinesisTargetDefinition>(
    {
      streamArn: s.string(),
      roleArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
