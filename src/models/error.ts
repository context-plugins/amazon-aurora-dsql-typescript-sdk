import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code for the stream failure. */
export const Error = {
  KinesisThroughputExceeded: "KINESIS_THROUGHPUT_EXCEEDED",
  KinesisStreamNotFound: "KINESIS_STREAM_NOT_FOUND",
  RoleAccessDenied: "ROLE_ACCESS_DENIED",
  KinesisAccessDenied: "KINESIS_ACCESS_DENIED",
  KinesisKmsAccessDenied: "KINESIS_KMS_ACCESS_DENIED",
  KinesisOversizeRecord: "KINESIS_OVERSIZE_RECORD",
  ClusterCmkInaccessible: "CLUSTER_CMK_INACCESSIBLE",
  InternalError: "INTERNAL_ERROR",
} as const;
export type Error = (typeof Error)[keyof typeof Error] | (string & {});

export const errorSchema: EnumSchema<Error> = s.enumOf<Error>(Error);
