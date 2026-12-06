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
import {
  clusterRequestUpdateClusterSchema,
  type ClusterRequestUpdateCluster,
} from "../models/cluster-request-update-cluster.js";
import { clusterRequestSchema, type ClusterRequest } from "../models/cluster-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { createClusterOutputSchema, type CreateClusterOutput } from "../models/create-cluster-output.js";
import { deleteClusterOutputSchema, type DeleteClusterOutput } from "../models/delete-cluster-output.js";
import { getClusterOutputSchema, type GetClusterOutput } from "../models/get-cluster-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listClustersOutputSchema, type ListClustersOutput } from "../models/list-clusters-output.js";
import {
  listTagsForResourceOutputSchema,
  type ListTagsForResourceOutput,
} from "../models/list-tags-for-resource-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { tagsRequestSchema, type TagsRequest } from "../models/tags-request.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { updateClusterOutputSchema, type UpdateClusterOutput } from "../models/update-cluster-output.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Clusters {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Cluster
   *
   * @remarks
   * The CreateCluster API allows you to create both single-Region clusters and multi-Region
   * clusters. With the addition of the multiRegionProperties parameter, you can create a cluster
   * with witness Region support and establish peer relationships with clusters in other Regions
   * during creation. Creating multi-Region clusters requires additional IAM permissions beyond
   * those needed for single-Region clusters, as detailed in the Required permissions section below.
   * Required permissions dsql:CreateCluster Required to create a cluster. Resources:
   * arn:aws:dsql:region:account-id:cluster/* dsql:TagResource Permission to add tags to a resource.
   * Resources: arn:aws:dsql:region:account-id:cluster/* dsql:PutMultiRegionProperties Permission to
   * configure multi-Region properties for a cluster. Resources:
   * arn:aws:dsql:region:account-id:cluster/* dsql:AddPeerCluster When specifying
   * multiRegionProperties.clusters, permission to add peer clusters. Resources: Local cluster:
   * arn:aws:dsql:region:account-id:cluster/* Each peer cluster: exact ARN of each specified peer
   * cluster dsql:PutWitnessRegion When specifying multiRegionProperties.witnessRegion, permission
   * to set a witness Region. This permission is checked
   *
   * @returns Success
   *
   * @throws {@link Clusters.CreateClusterError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonAuroraDsqlError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createCluster(
    request: Clusters.CreateClusterRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateClusterOutput, Clusters.CreateClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/cluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => clusterRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createClusterOutputSchema },
        errorFactory: Clusters.CreateClusterError,
      },
      options,
    );
  }

  /**
   * Delete Cluster
   *
   * @remarks
   * Deletes a cluster in Amazon Aurora DSQL.
   *
   * @returns Success
   *
   * @throws {@link Clusters.DeleteClusterError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonAuroraDsqlError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteCluster(
    request: Clusters.DeleteClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteClusterOutput, Clusters.DeleteClusterError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/cluster/{identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "identifier", value: request.identifier, schema: s.string() }],
        query: [{ name: "client-token", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteClusterOutputSchema },
        errorFactory: Clusters.DeleteClusterError,
      },
      options,
    );
  }

  /**
   * Get Cluster
   *
   * @remarks
   * Retrieves information about a cluster.
   *
   * @returns Success
   *
   * @throws {@link Clusters.GetClusterError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonAuroraDsqlError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCluster(
    request: Clusters.GetClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<GetClusterOutput, Clusters.GetClusterError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/cluster/{identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getClusterOutputSchema },
        errorFactory: Clusters.GetClusterError,
      },
      options,
    );
  }

  /**
   * List Clusters
   *
   * @remarks
   * Retrieves information about a list of clusters.
   *
   * @returns Success
   *
   * @throws {@link Clusters.ListClustersError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonAuroraDsqlError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listClusters(
    request: Clusters.ListClustersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListClustersOutput, Clusters.ListClustersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/cluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "max-results", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "next-token", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listClustersOutputSchema },
        errorFactory: Clusters.ListClustersError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Lists all of the tags for a resource.
   *
   * @returns Success
   *
   * @throws {@link Clusters.ListTagsForResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAuroraDsqlError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTagsForResource(
    request: Clusters.ListTagsForResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<ListTagsForResourceOutput, Clusters.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/tags/{resourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listTagsForResourceOutputSchema },
        errorFactory: Clusters.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Tags a resource with a map of key and value pairs.
   *
   * @returns Success
   *
   * @throws {@link Clusters.TagResourceError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonAuroraDsqlError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  tagResource(
    request: Clusters.TagResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Clusters.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/tags/{resourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => tagsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Clusters.TagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes a tag from a resource.
   *
   * @returns Success
   *
   * @throws {@link Clusters.UntagResourceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonAuroraDsqlError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  untagResource(
    request: Clusters.UntagResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Clusters.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/tags/{resourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        query: [{ name: "tagKeys", value: request.tagKeys, schema: s.array(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Clusters.UntagResourceError,
      },
      options,
    );
  }

  /**
   * Update Cluster
   *
   * @remarks
   * The UpdateCluster API allows you to modify both single-Region and multi-Region cluster
   * configurations. With the multiRegionProperties parameter, you can add or modify witness Region
   * support and manage peer relationships with clusters in other Regions. Note that updating
   * multi-Region clusters requires additional IAM permissions beyond those needed for standard
   * cluster updates, as detailed in the Permissions section. Required permissions
   * dsql:UpdateCluster Permission to update a DSQL cluster. Resources:
   * arn:aws:dsql:region:account-id:cluster/cluster-id dsql:PutMultiRegionProperties Permission to
   * configure multi-Region properties for a cluster. Resources:
   * arn:aws:dsql:region:account-id:cluster/cluster-id dsql:GetCluster Permission to retrieve
   * cluster information. Resources: arn:aws:dsql:region:account-id:cluster/cluster-id
   * dsql:AddPeerCluster Permission to add peer clusters. Resources: Local cluster:
   * arn:aws:dsql:region:account-id:cluster/cluster-id Each peer cluster: exact ARN of each
   * specified peer cluster dsql:RemovePeerCluster Permission to remove peer clusters. When you list
   * peer clusters in multiRegionProperties.clusters, you need this permission for each current peer
   * cluster th
   *
   * @returns Success
   *
   * @throws {@link Clusters.UpdateClusterError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonAuroraDsqlError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateCluster(
    request: Clusters.UpdateClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateClusterOutput, Clusters.UpdateClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/cluster/{identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => clusterRequestUpdateClusterSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateClusterOutputSchema },
        errorFactory: Clusters.UpdateClusterError,
      },
      options,
    );
  }
}

export namespace Clusters {
  export type CreateClusterRequest = {
    body?: ClusterRequest;
  };

  export class CreateClusterError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateClusterError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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

  export type DeleteClusterRequest = {
    /** The ID of the cluster to delete. */
    identifier: string;
    /**
     * A unique, case-sensitive identifier that you provide to ensure the idempotency of the
     * request. Idempotency ensures that an API request completes only once. With an idempotent
     * request, if the original request completes successfully. The subsequent retries with the same
     * client token return the result from the original successful request and they have no
     * additional effect. If you don't specify a client token, the Amazon Web Services SDK
     * automatically generates one.
     */
    clientToken?: string;
  };

  export class DeleteClusterError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteClusterError> = [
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

  export type GetClusterRequest = {
    /** The ID of the cluster to retrieve. */
    identifier: string;
  };

  export class GetClusterError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetClusterError> = [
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

  export type ListClustersRequest = {
    /**
     * An optional parameter that specifies the maximum number of results to return. You can use
     * nextToken to display the next page of results.
     */
    maxResults?: number;
    /**
     * If your initial ListClusters operation returns a nextToken, you can include the returned
     * nextToken in following ListClusters operations, which returns results in the next page.
     */
    nextToken?: string;
  };

  export class ListClustersError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListClustersError> = [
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

  export type ListTagsForResourceRequest = {
    /** The ARN of the resource for which you want to list the tags. */
    resourceArn: string;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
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

  export type TagResourceRequest = {
    /** The ARN of the resource that you want to tag. */
    resourceArn: string;
    body?: TagsRequest;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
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

  export type UntagResourceRequest = {
    /** The ARN of the resource from which to remove tags. */
    resourceArn: string;
    /** The array of keys of the tags that you want to remove. */
    tagKeys: string[];
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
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

  export type UpdateClusterRequest = {
    /** The ID of the cluster you want to update. */
    identifier: string;
    body?: ClusterRequestUpdateCluster;
  };

  export class UpdateClusterError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateClusterError> = [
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
