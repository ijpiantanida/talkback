## Unit-Test Example

Example of using talkback for test suites with Mocha and Jest.

Both runners start Talkback before the tests and close it afterward. Mocha uses root hooks. Jest uses `globalSetup` and `globalTeardown` so Node.js can load Talkback and its ES module dependencies directly, including on Node.js 22.12.0. On Node.js 22, loading Talkback inside Jest's test environment can fail when Jest encounters `require("content-type")`.

Run `pnpm install --frozen-lockfile` in this directory, then `pnpm test`. Build talkback first with `pnpm run build` from the repository root.
