<!-- Generated file — do not edit; regenerated with the SDK. -->

# Policy — operations

Accessor: `client.policy` · Source: `src/resources/policy.ts` · 3 operations · Request and error types: namespace `Policy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-aurora-dsql`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteClusterPolicy

- **Signature**: `deleteClusterPolicy(request: Policy.DeleteClusterPolicyRequest, options?: RequestOptions): ApiPromise<DeleteClusterPolicyOutput, Policy.DeleteClusterPolicyError>`
- **Wire**: `DELETE /cluster/{identifier}/policy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteClusterPolicyOutput`
- **Error**: `AmazonAuroraDsqlError` with `kind: "api"`, an instance of `Policy.DeleteClusterPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policy.DeleteClusterPolicyRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | — | `string` | yes |
| `expectedPolicyVersion` | `query` | `expected-policy-version` | `string` | no |
| `clientToken` | `query` | `client-token` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteClusterPolicyOutput` | `deleteClusterPolicyOutputSchema` | `src/models/delete-cluster-policy-output.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getClusterPolicy

- **Signature**: `getClusterPolicy(request: Policy.GetClusterPolicyRequest, options?: RequestOptions): ApiPromise<GetClusterPolicyOutput, Policy.GetClusterPolicyError>`
- **Wire**: `GET /cluster/{identifier}/policy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetClusterPolicyOutput`
- **Error**: `AmazonAuroraDsqlError` with `kind: "api"`, an instance of `Policy.GetClusterPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policy.GetClusterPolicyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `identifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetClusterPolicyOutput` | `getClusterPolicyOutputSchema` | `src/models/get-cluster-policy-output.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### putClusterPolicy

- **Signature**: `putClusterPolicy(request: Policy.PutClusterPolicyRequest, options?: RequestOptions): ApiPromise<PutClusterPolicyOutput, Policy.PutClusterPolicyError>`
- **Wire**: `POST /cluster/{identifier}/policy`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutClusterPolicyOutput`
- **Error**: `AmazonAuroraDsqlError` with `kind: "api"`, an instance of `Policy.PutClusterPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policy.PutClusterPolicyRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `identifier` | `path` | `string` | yes |
| `body` | `body` | `ClusterPolicyRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ClusterPolicyRequest` | `clusterPolicyRequestSchema` | `src/models/cluster-policy-request.ts` |
| `PutClusterPolicyOutput` | `putClusterPolicyOutputSchema` | `src/models/put-cluster-policy-output.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

