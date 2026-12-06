import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { createStreamOutputSchema, type CreateStreamOutput } from "../models/create-stream-output.js";
import { deleteStreamOutputSchema, type DeleteStreamOutput } from "../models/delete-stream-output.js";
import { getStreamOutputSchema, type GetStreamOutput } from "../models/get-stream-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listStreamsOutputSchema, type ListStreamsOutput } from "../models/list-streams-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { streamRequestSchema, type StreamRequest } from "../models/stream-request.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Stream {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Stream
   *
   * @remarks
   * Creates a new change data capture (CDC) stream for a cluster. The stream captures database
   * changes and delivers them to the specified target destination. Required permissions
   * dsql:CreateStream Permission to create a new stream. Resources:
   * arn:aws:dsql:region:account-id:cluster/cluster-id iam:PassRole Permission to pass the IAM role
   * specified in the target definition to the service. Resources: ARN of the IAM role specified in
   * targetDefinition.kinesis.roleArn kms:Decrypt Required when the cluster uses a customer managed
   * KMS key (CMK). Permission to decrypt data using the cluster's CMK. Resources: ARN of the KMS
   * key used by the cluster
   *
   * @returns Success
   *
   * @throws {@link Stream.CreateStreamError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonAuroraDsqlError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createStream(
    request: Stream.CreateStreamRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateStreamOutput, Stream.CreateStreamError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/stream/{clusterIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "clusterIdentifier", value: request.clusterIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => streamRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createStreamOutputSchema },
        errorFactory: Stream.CreateStreamError,
      },
      options,
    );
  }

  /**
   * Delete Stream
   *
   * @remarks
   * Deletes a stream from a cluster.
   *
   * @returns Success
   *
   * @throws {@link Stream.DeleteStreamError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonAuroraDsqlError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteStream(
    request: Stream.DeleteStreamRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteStreamOutput, Stream.DeleteStreamError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/stream/{clusterIdentifier}/{streamIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "clusterIdentifier", value: request.clusterIdentifier, schema: s.string() },
          { name: "streamIdentifier", value: request.streamIdentifier, schema: s.string() },
        ],
        query: [{ name: "client-token", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteStreamOutputSchema },
        errorFactory: Stream.DeleteStreamError,
      },
      options,
    );
  }

  /**
   * Get Stream
   *
   * @remarks
   * Retrieves information about a stream.
   *
   * @returns Success
   *
   * @throws {@link Stream.GetStreamError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonAuroraDsqlError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getStream(
    request: Stream.GetStreamRequest,
    options?: RequestOptions,
  ): ApiPromise<GetStreamOutput, Stream.GetStreamError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/stream/{clusterIdentifier}/{streamIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "clusterIdentifier", value: request.clusterIdentifier, schema: s.string() },
          { name: "streamIdentifier", value: request.streamIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getStreamOutputSchema },
        errorFactory: Stream.GetStreamError,
      },
      options,
    );
  }

  /**
   * List Streams
   *
   * @remarks
   * Retrieves information about a list of streams for a cluster.
   *
   * @returns Success
   *
   * @throws {@link Stream.ListStreamsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonAuroraDsqlError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listStreams(
    request: Stream.ListStreamsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListStreamsOutput, Stream.ListStreamsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/stream/{clusterIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "clusterIdentifier", value: request.clusterIdentifier, schema: s.string() }],
        query: [
          { name: "max-results", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "next-token", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listStreamsOutputSchema },
        errorFactory: Stream.ListStreamsError,
      },
      options,
    );
  }
}

export namespace Stream {
  export type CreateStreamRequest = {
    /** The ID of the cluster for which to create the stream. */
    clusterIdentifier: string;
    body?: StreamRequest;
  };

  export class CreateStreamError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateStreamError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DeleteStreamRequest = {
    /** The ID of the cluster containing the stream to delete. */
    clusterIdentifier: string;
    /** The ID of the stream to delete. */
    streamIdentifier: string;
    /**
     * A unique, case-sensitive identifier that you provide to ensure the idempotency of the
     * request. Idempotency ensures that an API request completes only once. With an idempotent
     * request, if the original request completes successfully, the subsequent retries with the same
     * client token return the result from the original successful request and they have no
     * additional effect. If you don't specify a client token, the Amazon Web Services SDK
     * automatically generates one.
     */
    clientToken?: string;
  };

  export class DeleteStreamError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteStreamError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetStreamRequest = {
    /** The ID of the cluster containing the stream to retrieve. */
    clusterIdentifier: string;
    /** The ID of the stream to retrieve. */
    streamIdentifier: string;
  };

  export class GetStreamError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetStreamError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListStreamsRequest = {
    /** The ID of the cluster for which to list streams. */
    clusterIdentifier: string;
    /**
     * An optional parameter that specifies the maximum number of results to return. You can use
     * nextToken to display the next page of results. Default: 10.
     */
    maxResults?: number;
    /**
     * If your initial ListStreams operation returns a nextToken, you can include the returned
     * nextToken in following ListStreams operations, which returns results in the next page.
     */
    nextToken?: string;
  };

  export class ListStreamsError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListStreamsError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
