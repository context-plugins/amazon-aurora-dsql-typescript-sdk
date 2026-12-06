import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MultiRegionProperties = {
  /**
   * The Region that serves as the witness region for a multi-Region cluster. The witness Region
   * helps maintain cluster consistency and quorum.
   */
  witnessRegion?: string;
  /**
   * The set of peered clusters that form the multi-Region cluster configuration. Each peered
   * cluster represents a database instance in a different Region.
   */
  clusters?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multiRegionPropertiesSchema: Schema<MultiRegionProperties> = s.object<MultiRegionProperties>(
  {
    witnessRegion: s.optional(s.string()),
    clusters: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
