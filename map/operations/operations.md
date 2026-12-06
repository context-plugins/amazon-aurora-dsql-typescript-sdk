<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 1 operation · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-aurora-dsql`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getVpcEndpointServiceName

- **Signature**: `getVpcEndpointServiceName(request: Operations.GetVpcEndpointServiceNameRequest, options?: RequestOptions): ApiPromise<GetVpcEndpointServiceNameOutput, Operations.GetVpcEndpointServiceNameError>`
- **Wire**: `GET /clusters/{identifier}/vpc-endpoint-service-name`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetVpcEndpointServiceNameOutput`
- **Error**: `AmazonAuroraDsqlError` with `kind: "api"`, an instance of `Operations.GetVpcEndpointServiceNameError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"accessDeniedException"` [403] `AccessDeniedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetVpcEndpointServiceNameRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `identifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetVpcEndpointServiceNameOutput` | `getVpcEndpointServiceNameOutputSchema` | `src/models/get-vpc-endpoint-service-name-output.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |

