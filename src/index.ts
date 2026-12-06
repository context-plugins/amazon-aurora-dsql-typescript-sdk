export { AmazonAuroraDsqlClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { Clusters } from "./resources/clusters.js";
export { Operations } from "./resources/operations.js";
export { Policy } from "./resources/policy.js";
export { Stream } from "./resources/stream.js";

export { accessDeniedExceptionSchema, type AccessDeniedException } from "./models/access-denied-exception.js";
export {
  accessDeniedExceptionErrorSchema,
  type AccessDeniedExceptionError,
} from "./models/access-denied-exception-error.js";
export { clusterPolicyRequestSchema, type ClusterPolicyRequest } from "./models/cluster-policy-request.js";
export { clusterRequestSchema, type ClusterRequest } from "./models/cluster-request.js";
export {
  clusterRequestUpdateClusterSchema,
  type ClusterRequestUpdateCluster,
} from "./models/cluster-request-update-cluster.js";
export { clusterSummarySchema, type ClusterSummary } from "./models/cluster-summary.js";
export { conflictExceptionSchema, type ConflictException } from "./models/conflict-exception.js";
export {
  conflictExceptionErrorSchema,
  type ConflictExceptionError,
} from "./models/conflict-exception-error.js";
export { createClusterOutputSchema, type CreateClusterOutput } from "./models/create-cluster-output.js";
export { createStreamOutputSchema, type CreateStreamOutput } from "./models/create-stream-output.js";
export { deleteClusterOutputSchema, type DeleteClusterOutput } from "./models/delete-cluster-output.js";
export {
  deleteClusterPolicyOutputSchema,
  type DeleteClusterPolicyOutput,
} from "./models/delete-cluster-policy-output.js";
export { deleteStreamOutputSchema, type DeleteStreamOutput } from "./models/delete-stream-output.js";
export { encryptionDetailsSchema, type EncryptionDetails } from "./models/encryption-details.js";
export { EncryptionStatus, encryptionStatusSchema } from "./models/encryption-status.js";
export { EncryptionType, encryptionTypeSchema } from "./models/encryption-type.js";
export { Error, errorSchema } from "./models/error.js";
export { getClusterOutputSchema, type GetClusterOutput } from "./models/get-cluster-output.js";
export {
  getClusterPolicyOutputSchema,
  type GetClusterPolicyOutput,
} from "./models/get-cluster-policy-output.js";
export { getStreamOutputSchema, type GetStreamOutput } from "./models/get-stream-output.js";
export {
  getVpcEndpointServiceNameOutputSchema,
  type GetVpcEndpointServiceNameOutput,
} from "./models/get-vpc-endpoint-service-name-output.js";
export {
  internalServerExceptionSchema,
  type InternalServerException,
} from "./models/internal-server-exception.js";
export {
  internalServerExceptionErrorSchema,
  type InternalServerExceptionError,
} from "./models/internal-server-exception-error.js";
export {
  kinesisTargetDefinitionSchema,
  type KinesisTargetDefinition,
} from "./models/kinesis-target-definition.js";
export { listClustersOutputSchema, type ListClustersOutput } from "./models/list-clusters-output.js";
export { listStreamsOutputSchema, type ListStreamsOutput } from "./models/list-streams-output.js";
export {
  listTagsForResourceOutputSchema,
  type ListTagsForResourceOutput,
} from "./models/list-tags-for-resource-output.js";
export { multiRegionPropertiesSchema, type MultiRegionProperties } from "./models/multi-region-properties.js";
export {
  putClusterPolicyOutputSchema,
  type PutClusterPolicyOutput,
} from "./models/put-cluster-policy-output.js";
export { Reason, reasonSchema } from "./models/reason.js";
export {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "./models/resource-not-found-exception.js";
export {
  resourceNotFoundExceptionErrorSchema,
  type ResourceNotFoundExceptionError,
} from "./models/resource-not-found-exception-error.js";
export {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "./models/service-quota-exceeded-exception.js";
export {
  serviceQuotaExceededExceptionErrorSchema,
  type ServiceQuotaExceededExceptionError,
} from "./models/service-quota-exceeded-exception-error.js";
export { Status, statusSchema } from "./models/status.js";
export { statusReasonSchema, type StatusReason } from "./models/status-reason.js";
export {
  StatusAmazonAuroraDsqlStreamApi,
  statusAmazonAuroraDsqlStreamApiSchema,
} from "./models/status-amazon-aurora-dsql-stream-api.js";
export {
  StatusDeleteClusterOutput,
  statusDeleteClusterOutputSchema,
} from "./models/status-delete-cluster-output.js";
export {
  StatusDeleteStreamOutput,
  statusDeleteStreamOutputSchema,
} from "./models/status-delete-stream-output.js";
export { StatusGetClusterOutput, statusGetClusterOutputSchema } from "./models/status-get-cluster-output.js";
export { StatusGetStreamOutput, statusGetStreamOutputSchema } from "./models/status-get-stream-output.js";
export { StatusStreamSummary, statusStreamSummarySchema } from "./models/status-stream-summary.js";
export {
  StatusUpdateClusterOutput,
  statusUpdateClusterOutputSchema,
} from "./models/status-update-cluster-output.js";
export { streamRequestSchema, type StreamRequest } from "./models/stream-request.js";
export { streamSummarySchema, type StreamSummary } from "./models/stream-summary.js";
export { tagsRequestSchema, type TagsRequest } from "./models/tags-request.js";
export { targetDefinitionSchema, type TargetDefinition } from "./models/target-definition.js";
export { throttlingExceptionSchema, type ThrottlingException } from "./models/throttling-exception.js";
export {
  throttlingExceptionErrorSchema,
  type ThrottlingExceptionError,
} from "./models/throttling-exception-error.js";
export { updateClusterOutputSchema, type UpdateClusterOutput } from "./models/update-cluster-output.js";
export { validationExceptionSchema, type ValidationException } from "./models/validation-exception.js";
export {
  validationExceptionFieldSchema,
  type ValidationExceptionField,
} from "./models/validation-exception-field.js";
export {
  validationExceptionErrorSchema,
  type ValidationExceptionError,
} from "./models/validation-exception-error.js";

export {
  CoreError as AmazonAuroraDsqlError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
