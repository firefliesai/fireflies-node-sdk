# Fireflies Node.js SDK

This package is a TypeScript client for the Fireflies GraphQL API. The [README](README.md) documents the public methods and their usage.

## Start here

| Change                                                | Source                                                     | Tests                                                                                              |
| ----------------------------------------------------- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Public exports or types                               | [src/index.ts](src/index.ts), [src/types.ts](src/types.ts) | [API operation tests](tests/api-surface.test.ts)                                                   |
| GraphQL queries, mutations, or request handling       | [src/fireflies.ts](src/fireflies.ts)                       | [API operation tests](tests/api-surface.test.ts), [SDK retry tests](tests/fireflies-retry.test.ts) |
| Rate-limit headers, retry timing, or pacing decisions | [src/rate-limit.ts](src/rate-limit.ts)                     | [Rate-limit tests](tests/rate-limit.test.ts), [SDK retry tests](tests/fireflies-retry.test.ts)     |
| Multi-user meeting fetches or batch pacing            | [src/helper.ts](src/helper.ts)                             | [Batch pacing tests](tests/batch-pacing.test.ts)                                                   |

## Run the pull request checks

Use Node.js 26.13.1 to match the [CI workflow](.github/workflows/ci.yml). Run these commands from the repository root:

```sh
.github/release-notes/check.sh
pnpm install --frozen-lockfile
pnpm typecheck
pnpm format:check
pnpm build
pnpm test
```

The build emits ESM, CommonJS, and declaration files under `dist/`. Vitest tests do not need a Fireflies API key or a running service.

Maintainers with GitHub Packages access can also run the shared lint checks:

```sh
(cd tools/lint && PNPM_CONFIG_NPMRC_AUTH_FILE=.npmrc pnpm install --frozen-lockfile --ignore-scripts)
pnpm lint
```

Set `GTP_TOKEN` for the lint install only. Public installs and fork PR checks do not use the lint workspace.

## Check changes to the public package

- For a changed public method, compare its GraphQL operation and variables against the API and update the corresponding tests. Keep the public types and README usage in sync.
- Use mocked responses for local tests. Never add real API keys or meeting data to fixtures, examples, or logs.
- Do not bump the package version to verify a change. Merging a new version to `main` triggers publishing. For an intended version bump, follow the [release notes instructions](.github/release-notes/README.md).
