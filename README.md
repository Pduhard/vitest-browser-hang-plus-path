# Reproduction: browser mode hangs at "0 passed" when a test file path contains a `+`

## Steps

```sh
pnpm install
pnpm exec playwright install chromium
pnpm test
```

## Expected

The single test in `a+b.test.ts` runs and passes.

## Actual

The run hangs forever at `Test Files 0 passed` / `Tests 0 passed` and never
exits (Ctrl+C required).

## Why

`a+b.test.ts` is named with a `+` on purpose, so the **absolute path** of the
test file contains a `+` wherever this repo is cloned. The browser-mode
orchestrator (`packages/browser/src/client/orchestrator.ts`, `createTestIframe`)
interpolates that path into the tester iframe URL query as
`&iframeId=${iframeId}` **without encoding**. A `+` in a URL query component is
decoded back as a space, so the tester reads a different `iframeId`, never
matches the orchestrator's `prepare`/`execute` events, and the orchestrator
waits forever.

Renaming the file to remove the `+` makes the test run normally.
