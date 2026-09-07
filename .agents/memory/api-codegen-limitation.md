---
name: API code generation limitation
description: Current runtime incompatibility affecting Orval-generated API contracts.
---

Do not run the Orval API code generator while the workspace uses the current Node 24 runtime. Keep OpenAPI, generated Zod schemas, and generated client interfaces synchronized manually until the incompatibility is resolved.

**Why:** The current Orval/js-yaml combination is incompatible with Node 24 and code generation fails in this environment.

**How to apply:** For API contract changes, update the OpenAPI source and both generated TypeScript outputs together, then verify shared-library and consuming-app type checks. Reassess this rule if the runtime or generator dependencies change.