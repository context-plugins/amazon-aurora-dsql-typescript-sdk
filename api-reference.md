# Reference

> Source: [AmazonAuroraDsqlClient](src/client.ts)

## Clusters

> Source: [Clusters](src/resources/clusters.ts)

<details>
<summary><code>createCluster(request?: Clusters.CreateClusterRequest, options?: RequestOptions): ApiPromise&lt;CreateClusterOutput, Clusters.CreateClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The CreateCluster API allows you to create both single-Region clusters and multi-Region clusters. With the addition of the multiRegionProperties parameter, you can create a cluster with witness Region support and establish peer relationships with clusters in other Regions during creation. Creating multi-Region clusters requires additional IAM permissions beyond those needed for single-Region clusters, as detailed in the Required permissions section below. Required permissions dsql:CreateCluster Required to create a cluster. Resources: arn:aws:dsql:region:account-id:cluster/* dsql:TagResource Permission to add tags to a resource. Resources: arn:aws:dsql:region:account-id:cluster/* dsql:PutMultiRegionProperties Permission to configure multi-Region properties for a cluster. Resources: arn:aws:dsql:region:account-id:cluster/* dsql:AddPeerCluster When specifying multiRegionProperties.clusters, permission to add peer clusters. Resources: Local cluster: arn:aws:dsql:region:account-id:cluster/* Each peer cluster: exact ARN of each specified peer cluster dsql:PutWitnessRegion When specifying multiRegionProperties.witnessRegion, permission to set a witness Region. This permission is checked 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clusters.createCluster({
    body: { deletionProtectionEnabled: false, tags: { MyKey: "MyValue" } },
  });
  // TODO: Handle 'response' of type CreateClusterOutput
} catch (err) {
  // TODO: Handle 'err' of type Clusters.CreateClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusters
  .createCluster({ body: { deletionProtectionEnabled: false, tags: { MyKey: "MyValue" } } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateClusterOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ClusterRequest](src/models/cluster-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusters.createCluster(request)`

- **OnSuccess**: <code>[CreateClusterOutput](src/models/create-cluster-output.ts)</code>
- **OnError**: throws <code>[Clusters.CreateClusterError](src/resources/clusters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusters.createCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateClusterOutput, Clusters.CreateClusterError&gt;</code>, with `result.value` of type <code>[CreateClusterOutput](src/models/create-cluster-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuroraDsqlError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCluster(request: Clusters.DeleteClusterRequest, options?: RequestOptions): ApiPromise&lt;DeleteClusterOutput, Clusters.DeleteClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a cluster in Amazon Aurora DSQL.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clusters.deleteCluster({ identifier: "some example string" });
  // TODO: Handle 'response' of type DeleteClusterOutput
} catch (err) {
  // TODO: Handle 'err' of type Clusters.DeleteClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusters.deleteCluster({ identifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteClusterOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | The ID of the cluster to delete. |
| <code>clientToken?</code> | <code>string</code> | A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request completes only once. With an idempotent request, if the original request completes successfully. The subsequent retries with the same client token return the result from the original successful request and they have no additional effect. If you don't specify a client token, the Amazon Web Services SDK automatically generates one. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusters.deleteCluster(request)`

- **OnSuccess**: <code>[DeleteClusterOutput](src/models/delete-cluster-output.ts)</code>
- **OnError**: throws <code>[Clusters.DeleteClusterError](src/resources/clusters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusters.deleteCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteClusterOutput, Clusters.DeleteClusterError&gt;</code>, with `result.value` of type <code>[DeleteClusterOutput](src/models/delete-cluster-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuroraDsqlError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCluster(request: Clusters.GetClusterRequest, options?: RequestOptions): ApiPromise&lt;GetClusterOutput, Clusters.GetClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clusters.getCluster({ identifier: "some example string" });
  // TODO: Handle 'response' of type GetClusterOutput
} catch (err) {
  // TODO: Handle 'err' of type Clusters.GetClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusters.getCluster({ identifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetClusterOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | The ID of the cluster to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusters.getCluster(request)`

- **OnSuccess**: <code>[GetClusterOutput](src/models/get-cluster-output.ts)</code>
- **OnError**: throws <code>[Clusters.GetClusterError](src/resources/clusters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusters.getCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetClusterOutput, Clusters.GetClusterError&gt;</code>, with `result.value` of type <code>[GetClusterOutput](src/models/get-cluster-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuroraDsqlError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listClusters(request?: Clusters.ListClustersRequest, options?: RequestOptions): ApiPromise&lt;ListClustersOutput, Clusters.ListClustersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a list of clusters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clusters.listClusters();
  // TODO: Handle 'response' of type ListClustersOutput
} catch (err) {
  // TODO: Handle 'err' of type Clusters.ListClustersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusters.listClusters().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListClustersOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | An optional parameter that specifies the maximum number of results to return. You can use nextToken to display the next page of results. |
| <code>nextToken?</code> | <code>string</code> | If your initial ListClusters operation returns a nextToken, you can include the returned nextToken in following ListClusters operations, which returns results in the next page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusters.listClusters(request)`

- **OnSuccess**: <code>[ListClustersOutput](src/models/list-clusters-output.ts)</code>
- **OnError**: throws <code>[Clusters.ListClustersError](src/resources/clusters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusters.listClusters(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListClustersOutput, Clusters.ListClustersError&gt;</code>, with `result.value` of type <code>[ListClustersOutput](src/models/list-clusters-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuroraDsqlError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: Clusters.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceOutput, Clusters.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all of the tags for a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clusters.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceOutput
} catch (err) {
  // TODO: Handle 'err' of type Clusters.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusters
  .listTagsForResource({ resourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource for which you want to list the tags. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusters.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceOutput](src/models/list-tags-for-resource-output.ts)</code>
- **OnError**: throws <code>[Clusters.ListTagsForResourceError](src/resources/clusters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusters.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceOutput, Clusters.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceOutput](src/models/list-tags-for-resource-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuroraDsqlError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Clusters.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;string, Clusters.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Tags a resource with a map of key and value pairs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clusters.tagResource({
    resourceArn: "some example string",
    body: { tags: { MyKey: "MyValue" } },
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Clusters.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusters
  .tagResource({ resourceArn: "some example string", body: { tags: { MyKey: "MyValue" } } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource that you want to tag. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusters.tagResource(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Clusters.TagResourceError](src/resources/clusters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusters.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Clusters.TagResourceError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuroraDsqlError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Clusters.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;string, Clusters.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a tag from a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clusters.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Clusters.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusters
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource from which to remove tags. |
| <code>tagKeys</code> | <code>string[]</code> | The array of keys of the tags that you want to remove. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusters.untagResource(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Clusters.UntagResourceError](src/resources/clusters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusters.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Clusters.UntagResourceError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuroraDsqlError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCluster(request: Clusters.UpdateClusterRequest, options?: RequestOptions): ApiPromise&lt;UpdateClusterOutput, Clusters.UpdateClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The UpdateCluster API allows you to modify both single-Region and multi-Region cluster configurations. With the multiRegionProperties parameter, you can add or modify witness Region support and manage peer relationships with clusters in other Regions. Note that updating multi-Region clusters requires additional IAM permissions beyond those needed for standard cluster updates, as detailed in the Permissions section. Required permissions dsql:UpdateCluster Permission to update a DSQL cluster. Resources: arn:aws:dsql:region:account-id:cluster/cluster-id dsql:PutMultiRegionProperties Permission to configure multi-Region properties for a cluster. Resources: arn:aws:dsql:region:account-id:cluster/cluster-id dsql:GetCluster Permission to retrieve cluster information. Resources: arn:aws:dsql:region:account-id:cluster/cluster-id dsql:AddPeerCluster Permission to add peer clusters. Resources: Local cluster: arn:aws:dsql:region:account-id:cluster/cluster-id Each peer cluster: exact ARN of each specified peer cluster dsql:RemovePeerCluster Permission to remove peer clusters. When you list peer clusters in multiRegionProperties.clusters, you need this permission for each current peer cluster th

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clusters.updateCluster({
    identifier: "some example string",
    body: { deletionProtectionEnabled: false },
  });
  // TODO: Handle 'response' of type UpdateClusterOutput
} catch (err) {
  // TODO: Handle 'err' of type Clusters.UpdateClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusters
  .updateCluster({ identifier: "some example string", body: { deletionProtectionEnabled: false } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateClusterOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | The ID of the cluster you want to update. |
| <code>body?</code> | <code>[ClusterRequestUpdateCluster](src/models/cluster-request-update-cluster.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusters.updateCluster(request)`

- **OnSuccess**: <code>[UpdateClusterOutput](src/models/update-cluster-output.ts)</code>
- **OnError**: throws <code>[Clusters.UpdateClusterError](src/resources/clusters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusters.updateCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateClusterOutput, Clusters.UpdateClusterError&gt;</code>, with `result.value` of type <code>[UpdateClusterOutput](src/models/update-cluster-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuroraDsqlError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>getVpcEndpointServiceName(request: Operations.GetVpcEndpointServiceNameRequest, options?: RequestOptions): ApiPromise&lt;GetVpcEndpointServiceNameOutput, Operations.GetVpcEndpointServiceNameError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the VPC endpoint service name.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getVpcEndpointServiceName({ identifier: "some example string" });
  // TODO: Handle 'response' of type GetVpcEndpointServiceNameOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetVpcEndpointServiceNameError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getVpcEndpointServiceName({ identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetVpcEndpointServiceNameOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | The ID of the cluster to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getVpcEndpointServiceName(request)`

- **OnSuccess**: <code>[GetVpcEndpointServiceNameOutput](src/models/get-vpc-endpoint-service-name-output.ts)</code>
- **OnError**: throws <code>[Operations.GetVpcEndpointServiceNameError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getVpcEndpointServiceName(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetVpcEndpointServiceNameOutput, Operations.GetVpcEndpointServiceNameError&gt;</code>, with `result.value` of type <code>[GetVpcEndpointServiceNameOutput](src/models/get-vpc-endpoint-service-name-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuroraDsqlError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Policy

> Source: [Policy](src/resources/policy.ts)

<details>
<summary><code>deleteClusterPolicy(request: Policy.DeleteClusterPolicyRequest, options?: RequestOptions): ApiPromise&lt;DeleteClusterPolicyOutput, Policy.DeleteClusterPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the resource-based policy attached to a cluster. This removes all access permissions defined by the policy, reverting to default access controls.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policy.deleteClusterPolicy({ identifier: "some example string" });
  // TODO: Handle 'response' of type DeleteClusterPolicyOutput
} catch (err) {
  // TODO: Handle 'err' of type Policy.DeleteClusterPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policy.deleteClusterPolicy({ identifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteClusterPolicyOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | - |
| <code>expectedPolicyVersion?</code> | <code>string</code> | The expected version of the policy to delete. This parameter ensures that you're deleting the correct version of the policy and helps prevent accidental deletions. |
| <code>clientToken?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policy.deleteClusterPolicy(request)`

- **OnSuccess**: <code>[DeleteClusterPolicyOutput](src/models/delete-cluster-policy-output.ts)</code>
- **OnError**: throws <code>[Policy.DeleteClusterPolicyError](src/resources/policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policy.deleteClusterPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteClusterPolicyOutput, Policy.DeleteClusterPolicyError&gt;</code>, with `result.value` of type <code>[DeleteClusterPolicyOutput](src/models/delete-cluster-policy-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuroraDsqlError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getClusterPolicy(request: Policy.GetClusterPolicyRequest, options?: RequestOptions): ApiPromise&lt;GetClusterPolicyOutput, Policy.GetClusterPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the resource-based policy document attached to a cluster. This policy defines the access permissions and conditions for the cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policy.getClusterPolicy({ identifier: "some example string" });
  // TODO: Handle 'response' of type GetClusterPolicyOutput
} catch (err) {
  // TODO: Handle 'err' of type Policy.GetClusterPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policy.getClusterPolicy({ identifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetClusterPolicyOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | The ID of the cluster to retrieve the policy from. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policy.getClusterPolicy(request)`

- **OnSuccess**: <code>[GetClusterPolicyOutput](src/models/get-cluster-policy-output.ts)</code>
- **OnError**: throws <code>[Policy.GetClusterPolicyError](src/resources/policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policy.getClusterPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetClusterPolicyOutput, Policy.GetClusterPolicyError&gt;</code>, with `result.value` of type <code>[GetClusterPolicyOutput](src/models/get-cluster-policy-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuroraDsqlError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putClusterPolicy(request: Policy.PutClusterPolicyRequest, options?: RequestOptions): ApiPromise&lt;PutClusterPolicyOutput, Policy.PutClusterPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches a resource-based policy to a cluster. This policy defines access permissions and conditions for the cluster, allowing you to control which principals can perform actions on the cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policy.putClusterPolicy({ identifier: "some example string" });
  // TODO: Handle 'response' of type PutClusterPolicyOutput
} catch (err) {
  // TODO: Handle 'err' of type Policy.PutClusterPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policy.putClusterPolicy({ identifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PutClusterPolicyOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | - |
| <code>body?</code> | <code>[ClusterPolicyRequest](src/models/cluster-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policy.putClusterPolicy(request)`

- **OnSuccess**: <code>[PutClusterPolicyOutput](src/models/put-cluster-policy-output.ts)</code>
- **OnError**: throws <code>[Policy.PutClusterPolicyError](src/resources/policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policy.putClusterPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PutClusterPolicyOutput, Policy.PutClusterPolicyError&gt;</code>, with `result.value` of type <code>[PutClusterPolicyOutput](src/models/put-cluster-policy-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuroraDsqlError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Stream

> Source: [Stream](src/resources/stream.ts)

<details>
<summary><code>createStream(request: Stream.CreateStreamRequest, options?: RequestOptions): ApiPromise&lt;CreateStreamOutput, Stream.CreateStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new change data capture (CDC) stream for a cluster. The stream captures database changes and delivers them to the specified target destination. Required permissions dsql:CreateStream Permission to create a new stream. Resources: arn:aws:dsql:region:account-id:cluster/cluster-id iam:PassRole Permission to pass the IAM role specified in the target definition to the service. Resources: ARN of the IAM role specified in targetDefinition.kinesis.roleArn kms:Decrypt Required when the cluster uses a customer managed KMS key (CMK). Permission to decrypt data using the cluster's CMK. Resources: ARN of the KMS key used by the cluster

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.stream.createStream({ clusterIdentifier: "some example string" });
  // TODO: Handle 'response' of type CreateStreamOutput
} catch (err) {
  // TODO: Handle 'err' of type Stream.CreateStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stream.createStream({ clusterIdentifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateStreamOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clusterIdentifier</code> | <code>string</code> | The ID of the cluster for which to create the stream. |
| <code>body?</code> | <code>[StreamRequest](src/models/stream-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stream.createStream(request)`

- **OnSuccess**: <code>[CreateStreamOutput](src/models/create-stream-output.ts)</code>
- **OnError**: throws <code>[Stream.CreateStreamError](src/resources/stream.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stream.createStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateStreamOutput, Stream.CreateStreamError&gt;</code>, with `result.value` of type <code>[CreateStreamOutput](src/models/create-stream-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuroraDsqlError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteStream(request: Stream.DeleteStreamRequest, options?: RequestOptions): ApiPromise&lt;DeleteStreamOutput, Stream.DeleteStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a stream from a cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.stream.deleteStream({
    clusterIdentifier: "some example string",
    streamIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type DeleteStreamOutput
} catch (err) {
  // TODO: Handle 'err' of type Stream.DeleteStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stream
  .deleteStream({ clusterIdentifier: "some example string", streamIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteStreamOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clusterIdentifier</code> | <code>string</code> | The ID of the cluster containing the stream to delete. |
| <code>streamIdentifier</code> | <code>string</code> | The ID of the stream to delete. |
| <code>clientToken?</code> | <code>string</code> | A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request completes only once. With an idempotent request, if the original request completes successfully, the subsequent retries with the same client token return the result from the original successful request and they have no additional effect. If you don't specify a client token, the Amazon Web Services SDK automatically generates one. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stream.deleteStream(request)`

- **OnSuccess**: <code>[DeleteStreamOutput](src/models/delete-stream-output.ts)</code>
- **OnError**: throws <code>[Stream.DeleteStreamError](src/resources/stream.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stream.deleteStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteStreamOutput, Stream.DeleteStreamError&gt;</code>, with `result.value` of type <code>[DeleteStreamOutput](src/models/delete-stream-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuroraDsqlError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getStream(request: Stream.GetStreamRequest, options?: RequestOptions): ApiPromise&lt;GetStreamOutput, Stream.GetStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a stream.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.stream.getStream({
    clusterIdentifier: "some example string",
    streamIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type GetStreamOutput
} catch (err) {
  // TODO: Handle 'err' of type Stream.GetStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stream
  .getStream({ clusterIdentifier: "some example string", streamIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetStreamOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clusterIdentifier</code> | <code>string</code> | The ID of the cluster containing the stream to retrieve. |
| <code>streamIdentifier</code> | <code>string</code> | The ID of the stream to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stream.getStream(request)`

- **OnSuccess**: <code>[GetStreamOutput](src/models/get-stream-output.ts)</code>
- **OnError**: throws <code>[Stream.GetStreamError](src/resources/stream.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stream.getStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetStreamOutput, Stream.GetStreamError&gt;</code>, with `result.value` of type <code>[GetStreamOutput](src/models/get-stream-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuroraDsqlError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listStreams(request: Stream.ListStreamsRequest, options?: RequestOptions): ApiPromise&lt;ListStreamsOutput, Stream.ListStreamsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a list of streams for a cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.stream.listStreams({ clusterIdentifier: "some example string" });
  // TODO: Handle 'response' of type ListStreamsOutput
} catch (err) {
  // TODO: Handle 'err' of type Stream.ListStreamsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stream.listStreams({ clusterIdentifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListStreamsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clusterIdentifier</code> | <code>string</code> | The ID of the cluster for which to list streams. |
| <code>maxResults?</code> | <code>number</code> | An optional parameter that specifies the maximum number of results to return. You can use nextToken to display the next page of results. Default: 10. |
| <code>nextToken?</code> | <code>string</code> | If your initial ListStreams operation returns a nextToken, you can include the returned nextToken in following ListStreams operations, which returns results in the next page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stream.listStreams(request)`

- **OnSuccess**: <code>[ListStreamsOutput](src/models/list-streams-output.ts)</code>
- **OnError**: throws <code>[Stream.ListStreamsError](src/resources/stream.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stream.listStreams(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListStreamsOutput, Stream.ListStreamsError&gt;</code>, with `result.value` of type <code>[ListStreamsOutput](src/models/list-streams-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAuroraDsqlError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

