# Audit Report for app.js

## Variable Names
- `tmp` (line 28) - vague temporary object name for the created confession.
- `handler` (line 81) - unclear name for the found array index used during deletion.
- `stuff` (line 62) - vague name for the filtered confession list.
- `confessionData` (line 91) - acceptable, but still generic for the request body object.
- `data` (lines 7, 27, 39, 73) - generic in helper APIs, which can mask intent.

## Functions
- `handleAll()` (line 90) - still mixes route dispatch, validation, business logic, response formatting, and status handling for all operations.
- `validateConfession()` (line 7) - mixes validation with HTTP response metadata (`status`, `body`, `useJson`).
- `getConfessions()` (line 39) - handles `getAll`, `getOne`, and `getCat` in a single function instead of separate retrieval helpers.
- `deleteConfession()` (line 73) - mixes auth checking, ID validation, deletion, and response semantics.
- `createConfession()` (line 27) - performs side-effect logging as part of creation.

## Hardcoded Values
- `supersecret123` (line 74) - deletion auth token hardcoded in source code.
- `3000` (line 151) - hardcoded HTTP port in `app.listen`.
- `500` (line 14) - maximum text length hardcoded in validation.
- `500` (line 155) - startup-only confession count threshold hardcoded and meaningless.
- category arrays (lines 20 and 58) - duplicate hardcoded category lists violate DRY.

## Other Issues
- `confessions.sort((a, b) => b.created_at - a.created_at)` (line 41) mutates the global array on each `getAll` request.
- `confessions.filter(function(confession) { ... }).reverse()` (lines 62-67) is overly verbose and introduces an unexpected reverse operation.
- Missing comments for non-obvious logic, which makes the control flow harder to maintain.

- `parseInt(filters.id)` and `parseInt(id)` (lines 45 and 80) are used without a radix and without invalid-ID handling.
- `validateConfession()` returns mixed payload shapes and uses both `json` and `send` semantics, making error handling inconsistent.
- `deleteConfession()` returns different payload shapes on success and failure, increasing response complexity.
- `if (req.params.cat) { handleAll(req, res, 'getCat') }` (lines 143-146) silently drops requests when the required route parameter is missing.
- `if (confessions.length > 500) { console.log("too many") }` (lines 155-157) is unrelated to request handling and does not enforce any limit.
- global `confessions` and `confessionIdCounter` (lines 4-5) mean data is non-persistent and not thread-safe.
- `app.listen(3000, ...)` has no environment-configurable port or startup error handling.
- repeated response-handling branches in `handleAll()` (lines 94-134) are verbose and error-prone.
- informal and inconsistent log messages are used in multiple places.
