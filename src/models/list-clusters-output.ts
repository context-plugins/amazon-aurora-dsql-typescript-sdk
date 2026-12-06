import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clusterSummarySchema, type ClusterSummary } from "./cluster-summary.js";

export type ListClustersOutput = {
  /**
   * If nextToken is returned, there are more results available. The value of nextToken is a unique
   * pagination token for each page. To retrieve the next page, make the call again using the
   * returned token.
   */
  nextToken?: string;
  /** An array of the returned clusters. */
  clusters: ClusterSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listClustersOutputSchema: Schema<ListClustersOutput> = s.object<ListClustersOutput>(
  {
    nextToken: s.optional(s.string()),
    clusters: s.array(s.lazy(() => clusterSummarySchema)),
  },
  { additionalProperties: s.json() },
);
