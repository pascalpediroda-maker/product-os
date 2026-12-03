> Annex of `pos-build`. Read it in full before touching a service, a bucket, an environment variable, a
> container or a deploy setting, and before diagnosing a slowdown or an outage. This is the session's own
> work: no agent does it. A security doubt goes to `audit-security`, on the files in question.

Read with it: S2, S8, S10, S14, S15 (`rules/saas-rules.md` of this plugin); section 4 (what data is
sensitive) and section 7 (the services, how each ships, the health probe, where logs are read, the known
failure modes, the cost constraint, the variables); the deploy reference memory when the memory index names
one; with `deploy.provider` set, its reference in `pos-tool-conventions`.

## Before the code: what the feature implies

- A new service, a new bucket, a new variable, a new public endpoint, a new kind of stored data? Each one
  goes in the report.
- **Cost** (section 7): no over-provisioning. A mechanism per tab or per page is costed before it ships
  (S14). Say when the cost constraint is affected.
- Security headers and cross-origin settings that must change are part of the work.

## Storage and confidentiality (S10)

Private buckets only for customer data; files reached by links with an expiry; the service-role key on the
server only (S8); no customer data in logs; a model's context never mixes two tenants. A leak is a loss of
trust a B2B SaaS does not recover from.

## Environment variables

- Every sensitive key is in the local environment file, never committed; `.gitignore` covers it.
- In production, variables are set in the deploy platform, not in the code (section 7).
- A variable exposed to the browser carries only a non-sensitive value (the public URL, the publishable
  key).
- The report lists the variables to add, in production and in development.

## Production health

- The health probe of section 7 **measures**: the time of a database request and of the auth server's
  health check, with verdicts by threshold. It returns no data and no error text, and its result is shared
  for a few seconds: a public route must not become a load on the database.
- "No error" does not mean "healthy". During an outage the site answered (login in under half a second)
  while the database took over a minute: only response time tells. Section 7 says whether a container
  health check may point at the probe; when it says never, never add one.
- To diagnose a slowdown or an outage: the database's logs (volume, 5xx, 429, latency, user, client
  information), then the application's logs (section 7). A problem is diagnosed by reading the logs, never
  by asking the owner. The structured logger of section 3, never a bare console error.

## Containers and processes

- A working directory set in the container flattens folders: never `..` in a dynamic import. Probe both
  paths (local and container).
- Generated artefacts (archives, builds) go where section 11 says, never a temporary system folder or the
  owner's documents.
- Dev server and processes: T1. Prove a process is down (probe the port) before calling it down.
