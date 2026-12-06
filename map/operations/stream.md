<!-- Generated file — do not edit; regenerated with the SDK. -->

# Stream — operations

Accessor: `client.stream` · Source: `src/resources/stream.ts` · 4 operations · Request and error types: namespace `Stream`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-aurora-dsql`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createStream

- **Signature**: `createStream(request: Stream.CreateStreamRequest, options?: RequestOptions): ApiPromise<CreateStreamOutput, Stream.CreateStreamError>`
- **Wire**: `POST /stream/{clusterIdentifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateStreamOutput`
- **Error**: `AmazonAuroraDsqlError` with `kind: "api"`, an instance of `Stream.CreateStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Stream.CreateStreamRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `clusterIdentifier` | `path` | `string` | yes |
| `body` | `body` | `StreamRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StreamRequest` | `streamRequestSchema` | `src/models/stream-request.ts` |
| `CreateStreamOutput` | `createStreamOutputSchema` | `src/models/create-stream-output.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteStream

- **Signature**: `deleteStream(request: Stream.DeleteStreamRequest, options?: RequestOptions): ApiPromise<DeleteStreamOutput, Stream.DeleteStreamError>`
- **Wire**: `DELETE /stream/{clusterIdentifier}/{streamIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteStreamOutput`
- **Error**: `AmazonAuroraDsqlError` with `kind: "api"`, an instance of `Stream.DeleteStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Stream.DeleteStreamRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `clusterIdentifier` | `path` | — | `string` | yes |
| `streamIdentifier` | `path` | — | `string` | yes |
| `clientToken` | `query` | `client-token` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteStreamOutput` | `deleteStreamOutputSchema` | `src/models/delete-stream-output.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getStream

- **Signature**: `getStream(request: Stream.GetStreamRequest, options?: RequestOptions): ApiPromise<GetStreamOutput, Stream.GetStreamError>`
- **Wire**: `GET /stream/{clusterIdentifier}/{streamIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetStreamOutput`
- **Error**: `AmazonAuroraDsqlError` with `kind: "api"`, an instance of `Stream.GetStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Stream.GetStreamRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `clusterIdentifier` | `path` | `string` | yes |
| `streamIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetStreamOutput` | `getStreamOutputSchema` | `src/models/get-stream-output.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listStreams

- **Signature**: `listStreams(request: Stream.ListStreamsRequest, options?: RequestOptions): ApiPromise<ListStreamsOutput, Stream.ListStreamsError>`
- **Wire**: `GET /stream/{clusterIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListStreamsOutput`
- **Error**: `AmazonAuroraDsqlError` with `kind: "api"`, an instance of `Stream.ListStreamsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Stream.ListStreamsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `clusterIdentifier` | `path` | — | `string` | yes |
| `maxResults` | `query` | `max-results` | `number` | no |
| `nextToken` | `query` | `next-token` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListStreamsOutput` | `listStreamsOutputSchema` | `src/models/list-streams-output.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

