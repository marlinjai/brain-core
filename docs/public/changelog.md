---
title: Changelog
description: Brain Core releases and what changed in each
order: 6
summary: Release history of @marlinjai/brain-core from 0.1.0 to 3.0.0, the breaking changes of 2.0 (Zod 4.6.7 peer) and 3.0 (BaseEnv without DB, portable type declarations), with links to the full changelog.
type: changelog
tags: [brain-core, changelog, releases]
projects: [brain-core]
---

# Changelog

The full history, generated from the commits, is in [CHANGELOG.md](https://github.com/marlinjai/brain-core/blob/main/CHANGELOG.md). How to move between major versions: [Upgrading](/brain-core/guides/upgrading).

**3.0.0** (2026-12-16). Breaking: `BaseEnv` no longer has `DB` (a Cloudflare D1 binding); it holds only `ENVIRONMENT` and `ADMIN_API_KEY`. The type declarations no longer need Cloudflare Workers types, so they typecheck in any project with `skipLibCheck` off. Supported Node.js: `^22.18.0 || >=24.11.0`.

**2.0.0** (2026-11-08). Breaking: the `zod` peer dependency is `^4.6.7`.

**1.0.0** (2026-09-13). First release published from continuous integration; Zod 3 and 4 both accepted as peer.

**0.2.0** (2026-03-04). `createUserAuthMiddleware`, `UserAuthMiddlewareOptions`, `BaseUser`, `BaseUserContext`.

**0.1.0** (2026-02-28). First version: tenant and admin auth middlewares, API key crypto, `ApiError` and the error handler, base types, constants and schemas.
