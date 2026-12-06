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
import { clusterPolicyRequestSchema, type ClusterPolicyRequest } from "../models/cluster-policy-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  deleteClusterPolicyOutputSchema,
  type DeleteClusterPolicyOutput,
} from "../models/delete-cluster-policy-output.js";
import {
  getClusterPolicyOutputSchema,
  type GetClusterPolicyOutput,
} from "../models/get-cluster-policy-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  putClusterPolicyOutputSchema,
  type PutClusterPolicyOutput,
} from "../models/put-cluster-policy-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Policy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Cluster Policy
   *
   * @remarks
   * Deletes the resource-based policy attached to a cluster. This removes all access permissions
   * defined by the policy, reverting to default access controls.
   *
   * @returns Success
   *
   * @throws {@link Policy.DeleteClusterPolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuroraDsqlError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteClusterPolicy(
    request: Policy.DeleteClusterPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteClusterPolicyOutput, Policy.DeleteClusterPolicyError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/cluster/{identifier}/policy"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "identifier", value: request.identifier, schema: s.string() }],
        query: [
          {
            name: "expected-policy-version",
            value: request.expectedPolicyVersion,
            schema: s.optional(s.string()),
          },
          { name: "client-token", value: request.clientToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteClusterPolicyOutputSchema },
        errorFactory: Policy.DeleteClusterPolicyError,
      },
      options,
    );
  }

  /**
   * Get Cluster Policy
   *
   * @remarks
   * Retrieves the resource-based policy document attached to a cluster. This policy defines the
   * access permissions and conditions for the cluster.
   *
   * @returns Success
   *
   * @throws {@link Policy.GetClusterPolicyError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonAuroraDsqlError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getClusterPolicy(
    request: Policy.GetClusterPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<GetClusterPolicyOutput, Policy.GetClusterPolicyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/cluster/{identifier}/policy"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getClusterPolicyOutputSchema },
        errorFactory: Policy.GetClusterPolicyError,
      },
      options,
    );
  }

  /**
   * Put Cluster Policy
   *
   * @remarks
   * Attaches a resource-based policy to a cluster. This policy defines access permissions and
   * conditions for the cluster, allowing you to control which principals can perform actions on the
   * cluster.
   *
   * @returns Success
   *
   * @throws {@link Policy.PutClusterPolicyError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonAuroraDsqlError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putClusterPolicy(
    request: Policy.PutClusterPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<PutClusterPolicyOutput, Policy.PutClusterPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/cluster/{identifier}/policy"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => clusterPolicyRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putClusterPolicyOutputSchema },
        errorFactory: Policy.PutClusterPolicyError,
      },
      options,
    );
  }
}

export namespace Policy {
  export type DeleteClusterPolicyRequest = {
    identifier: string;
    /**
     * The expected version of the policy to delete. This parameter ensures that you're deleting the
     * correct version of the policy and helps prevent accidental deletions.
     */
    expectedPolicyVersion?: string;
    clientToken?: string;
  };

  export class DeleteClusterPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteClusterPolicyError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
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

  export type GetClusterPolicyRequest = {
    /** The ID of the cluster to retrieve the policy from. */
    identifier: string;
  };

  export class GetClusterPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetClusterPolicyError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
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

  export type PutClusterPolicyRequest = {
    identifier: string;
    body?: ClusterPolicyRequest;
  };

  export class PutClusterPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutClusterPolicyError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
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
}
