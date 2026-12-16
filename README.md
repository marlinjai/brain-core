# @marlinjai/brain-core

Shared building blocks for Brain services on [Hono](https://hono.dev): API key, admin key and user token middlewares, SHA-256 API key hashing with constant-time comparison, `ApiError` with an error handler, base types and Zod schemas. A second entry point, `@marlinjai/brain-core/sdk`, has error classes and retry defaults for client libraries.

```bash
npm install @marlinjai/brain-core zod hono
```

Documentation: [docs.lumitra.co/brain-core](https://docs.lumitra.co/brain-core), with a [quickstart](https://docs.lumitra.co/brain-core/quickstart) and the [generated reference](https://docs.lumitra.co/brain-core/sdk/reference).

## Development

```bash
pnpm install
pnpm verify      # typecheck, tests, build, strict consumer typecheck of the build
pnpm docs:sdk    # regenerate docs/public/sdk/reference after changing exports or doc comments
```

Releases are made by semantic-release from the commit messages on `main`.
