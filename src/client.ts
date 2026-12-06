import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Clusters } from "./resources/clusters.js";
import { Operations } from "./resources/operations.js";
import { Policy } from "./resources/policy.js";
import { Stream } from "./resources/stream.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Amazon Aurora DSQL. 8 operation(s).
 */
export class AmazonAuroraDsqlClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #clusters?: Clusters;
  #operations?: Operations;
  #policy?: Policy;
  #stream?: Stream;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_AURORA_DSQL_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonAuroraDsqlClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get clusters(): Clusters {
    return (this.#clusters ??= new Clusters(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get policy(): Policy {
    return (this.#policy ??= new Policy(this.#rawClient, this.#servers, this.#auth));
  }

  get stream(): Stream {
    return (this.#stream ??= new Stream(this.#rawClient, this.#servers, this.#auth));
  }
}
