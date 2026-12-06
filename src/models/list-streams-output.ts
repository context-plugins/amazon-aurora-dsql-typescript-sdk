import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { streamSummarySchema, type StreamSummary } from "./stream-summary.js";

export type ListStreamsOutput = {
  /**
   * If nextToken is returned, there are more results available. The value of nextToken is a unique
   * pagination token for each page. To retrieve the next page, make the call again using the
   * returned token.
   */
  nextToken?: string;
  /** An array of the returned streams. */
  streams: StreamSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStreamsOutputSchema: Schema<ListStreamsOutput> = s.object<ListStreamsOutput>(
  {
    nextToken: s.optional(s.string()),
    streams: s.array(s.lazy(() => streamSummarySchema)),
  },
  { additionalProperties: s.json() },
);
