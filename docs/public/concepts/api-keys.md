---
title: API keys
description: How Brain Core generates API keys, stores them as SHA-256 hashes and compares them in constant time
order: 1
summary: The format of keys made by generateApiKey (sk_live_ plus 32 base64url characters from 24 random bytes), why only the SHA-256 hash is stored, how verifyApiKey and timingSafeEqual compare, what apiKeySchema accepts, and generateId.
type: documentation
tags: [brain-core, api-keys, crypto, security]
projects: [brain-core]
---

# API keys

How Brain Core makes and checks application programming interface (API) keys.

## Format

`generateApiKey()` returns `sk_live_` followed by 24 random bytes from `crypto.getRandomValues`, encoded as base64url without padding: 32 characters, so 40 in total. The prefixes are exported as `API_KEY_PREFIX_LIVE` (`sk_live_`) and `API_KEY_PREFIX_TEST` (`sk_test_`). `generateApiKey` only makes live keys; `apiKeySchema` accepts both prefixes, so a service can issue test keys of its own.

## Storing

Store `await hashApiKey(key)`, never the key: the Secure Hash Algorithm 256 (SHA-256) digest of the key as 64 lowercase hexadecimal characters. Show the key to its owner once, at creation. A leaked database then holds no usable key. SHA-256 without a salt is enough here because the keys are 192 bits of randomness; it is not a password hash, so do not use it for passwords.

Because the hash of a key is always the same, a service can look the tenant up by hash (an indexed column) inside `lookupTenant`, as in the [quickstart](/brain-core/quickstart).

## Comparing

`verifyApiKey(key, storedHash)` hashes the key and compares the two hashes with `timingSafeEqual(a, b)`, which reads every character whatever the first difference, so the time taken does not reveal how much of a hash matched. It returns `false` at once for strings of different length; with two SHA-256 hashes the length is always 64.

## Ids

`generateId()` returns `crypto.randomUUID()`, a version 4 universally unique identifier (UUID). `uuidSchema` validates one (`z.string().uuid()`, which in Zod 4 checks the format of the Request for Comments (RFC) 9562 standard).
