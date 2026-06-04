import { expect, test } from 'vitest'

// The "+" in this file name is the whole point of the reproduction: the
// browser-mode orchestrator passes the absolute test-file path as the
// `iframeId` query parameter of the tester iframe URL without encoding it.
// A "+" in a URL query is decoded back as a space, so the tester never
// matches the orchestrator events and the run hangs at "0 passed".
test('this test never runs when the file path contains a "+"', () => {
  expect(1 + 1).toBe(2)
})
