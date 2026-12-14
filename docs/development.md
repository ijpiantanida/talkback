# Development

## Build and test

Use the [development setup](../README.md#development) to select the pinned Node.js and pnpm versions. From the repository root, run the following checks.

```sh
pnpm install --frozen-lockfile
pnpm run ci
pnpm run test:runtime
for project in examples/request-handler examples/server examples/unit-tests; do
  pnpm --dir "$project" install --frozen-lockfile || exit 1
done
bash scripts/test_examples.sh
```

`pnpm run ci` checks TypeScript, runs unit and integration tests, rebuilds `dist`, and runs the tests again with the integration suite loading the compiled package. The runtime smoke test exercises recording and playback. The standalone examples cover Puppeteer, HTTPS, Jest and Mocha. Leave `USE_NPM` unset to exercise the local build.

## Release

The [CI Build workflow](../.github/workflows/ci_build.yml) publishes to npm when a matching `v` tag is pushed. Merging a PR runs the checks without publishing. A GitHub Release is optional.

### One-time npm setup

In [Talkback's npm settings](https://www.npmjs.com/package/talkback/access), configure a [trusted publisher](https://docs.npmjs.com/trusted-publishers/) for GitHub Actions. Set the owner to `ijpiantanida`, repository to `talkback`, and workflow filename to `ci_build.yml`. Leave the environment blank and enable direct `npm publish`. Only the publish job requests an OIDC token. The workflow no longer uses `NPM_TOKEN`.

### Prepare a release PR

1. Set the version in the root `package.json`. Add the matching `vX.Y.Z` heading and migration notes to [CHANGELOG.md](../CHANGELOG.md).
2. Run the checks above. Inspect the package with a dry run from the repository root.

   ```sh
   pack_dir=$(mktemp -d)
   pnpm --dir dist pack --pack-destination "$pack_dir"
   npm publish "$pack_dir/"*.tgz --access public --dry-run
   ```

3. Confirm the name, version, compiled entry points, declarations, and documentation in the tarball. The dry run checks the package contents but cannot verify the GitHub-to-npm trust relationship.
4. Merge after the PR checks pass. Confirm that the build on `main` succeeds.

### Publish and verify

1. Fetch the release commit from `main`. Verify the commit and version before tagging, especially if another PR has merged since the release PR.

   ```sh
   git fetch origin main --tags
   git log -1 --oneline origin/main
   git show origin/main:package.json | jq -r .version
   ```

2. Tag the verified release commit. For example, if `origin/main` is the release commit for 5.0.0, the following push **triggers publication to npm**.

   ```sh
   git tag -a v5.0.0 origin/main -m "Release v5.0.0"
   git push origin refs/tags/v5.0.0
   ```

3. Watch the [tag workflow](https://github.com/ijpiantanida/talkback/actions/workflows/ci_build.yml). The tag must match the package version. CI builds the tarball once, installs it in isolated consumers with strict engine checks, and publishes that same tarball after all Node.js versions pass.
4. Confirm the release with `npm view talkback@5.0.0 version engines dist.integrity` and `npm view talkback dist-tags.latest`, substituting the release version as needed. If a job fails, check the registry before rerunning it. A published npm version cannot be overwritten.
5. In a follow-up PR, refresh the examples' `talkback` lockfile entries, remove overrides specific to the previous release once unused, and run `USE_NPM=1 bash scripts/test_examples.sh` against the published package.
