# Changelog
## v5.0.0

### Upgrading from 4.x

- **Breaking change** — Talkback now requires Node.js 22.12.0 or newer. The CommonJS API (`require("talkback")`) and the tape format are unchanged.
- If you use Jest on Node.js 22, start Talkback in `globalSetup` so Node can load the ES module dependency `content-type` 3. See the [Jest example](examples/unit-tests).

### Other changes

- Use Node.js built-ins for request IDs, JSON comparisons, buffer creation and recursive directory creation. Remove the unused direct dependency on `ansi-regex`.
- Update the development toolchain to Node.js 26, pnpm 12 and TypeScript 7.
- Test the packed npm package on Node.js 22.12.0, 22.x, 24.x and 26.x before publishing.

## v4.2.0
- Add [`httpClient` option](/README.md#http-client-options)

## v4.1.0
- Update default tape naming format and tapeGenerator to use epoch instead of counter as tape id - from `unnammed-1.json5` to `unnamed-1715145207909.json5` (thanks **[@raphaeleidus](https://github.com/raphaeleidus)**)

## v4.0.0
- Drop support for node 14 and node 16. Minimum required version 18.0
- Dependencies updates
- Close process with exit code 0 when handling process signals (thank **[@unstubbable](https://github.com/unstubbable)**)

## v3.0.4
- Dependencies updates

## v3.0.3
- `application/graphql` added to the list of JSON media-types
- Add logo! (thanks **[@denislutz](https://github.com/denislutz)**)

## v3.0.2
- Fix: logger options getting overriden when running multiple instances with different logging options.
- Dependencies updates

## v3.0.1
- Drop support for node 10. Minimum required version 12.0
- Add support for brotli (br) encoding
- Dependencies updates

## v2.5.0
- Structured log format

## v2.4.3
- Add `allowHeaders` option
- Dependencies updates

## v2.4.2
- Add `application/x-amz-json-1.0` and `application/x-amz-json-1.1` as json media types (thanks **[@brandonc](https://github.com/brandonc)**)

## v2.4.1
- Fix handling of responses with JSON content-type, but malformed body (thanks **[@SebFlippence](https://github.com/SebFlippence)**)
- Dependencies updates

## v2.4.0
- Add [`tapeDecorator` option](/README.md#custom-tape-decorator)
- Add [`MatchingContext` object](/README.md#matching-context) as decorators parameter
- Dependencies updates

## v2.3.0
- Fix for node 15 (thanks **[@halilb](https://github.com/halilb)**)
- Dependencies updates

## v2.2.2
- Dependencies updates

## v2.2.1
- Dependencies updates

## v2.2.0
- Expose requestHandler as first-class citizen
- Add requestHandler example

## v2.1.0
- Add support for JSON Schema media-types
- Rewrite talkback to Typescript
- Now you can also `import talkback from "talkback/es6"`

## v2.0.0
- Drop node 8 support. Min. required version is node 10
- Order of properties is ignored when matching JSON tapes body

## v1.12.0
- Store compressed (gzip, deflate) human-readable bodies as plain text 

## v1.11.1
- Dependencies updates

## v1.11.0
- Add `latency` option
- Add `errorRate` option
- Add `requestDecorator` option
- Expose default options as `talkback.Options.Default`

## v1.10.0
- Load tapes from deep directories
- Add `tapeNameGenerator` option (thanks **[@tartale](https://github.com/tartale)**)
- Introduce record modes through `record` option. 
- Allow `record` option to take a function to change recording mode based on the request
- Allow `fallbackMode` option to take a function to change fallback mode based on the request

- Bugfix: wrong Content-Length when tapes contain multi-bytes characters (thanks **[@sebflipper](https://github.com/sebflipper)**)
- **DEPRECATION**: `record` option will no longer take boolean values
- **DEPRECATION**: `fallbackMode` options `404` and `proxy` have been replaced by `NOT_FOUND` and `PROXY` respectively

## v1.9.0
- `responseDecorator` is now called for both matched tapes and the initial response returned by the proxied server

## v1.8.1
- Fix bug with HEAD requests

## v1.8.0
- Pretty print JSON requests & responses in saved tapes
- Always ignore `content-length` header for tape matching 
- Add `name` option
- Print `name` in Summary title

## v1.7.0
- Add `https` server option.
- Add `urlMatcher` option to customize how the request URL is matched against saved tapes.

## v1.6.0
- Add `responseDecorator` option to add dynamism to saved tapes responses.
- Add `hasTapeBeenUsed` and `resetTapeUsage` methods to the server interface (thanks **[@sjaakieb](https://github.com/sjaakieb)**)

## v1.5.0
- Add `bodyMatcher` option to customize how the request body is matched against saved tapes.

## v1.4.0
- Add `ignoreBody` option (thanks **[@meop](https://github.com/meop)**)
- Add `fallbackMode` option to allow to proxy unknown requests if no tape exists. Defaults to 404 error (thanks **[@meop](https://github.com/meop)**)

## v1.3.0
- Add `ignoreQueryParams` option
- Updated dependencies

## v1.2.0
- Add `debug` option to print verbose information about tapes matching. Defaults to `false`
- Fix bug that mixed `req` and `res` humanReadable property (thanks **[@roypa](https://github.com/roypa)**) 

## v1.1.4
- Add `silent` option to mute information console output on requests
