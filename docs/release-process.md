# Pre-alpha release process

This project is an experimental foundation. Releases communicate a tested snapshot of the
prototype and do not promise production readiness or a stable ERP module API.

## Version choice

Use semantic versions while the project is pre-alpha. Keep the `0` major version until the
maintainers explicitly declare a stable public API.

- Increment the patch version for documentation, tests, and backward-compatible fixes.
- Increment the minor version for a new module, command, or backward-compatible capability.
- Increment the major version only after the project leaves pre-alpha and an incompatible API
  change is intentionally accepted.

The package version, release notes, and any generated metadata must agree. A release PR should
state the previous and proposed versions.

## Release checklist

1. Start from a clean checkout and confirm the intended branch and commit.
2. Run `npm test` with Node.js 22 or newer. Record the Node version and the complete result.
3. Review the diff for accidental generated files, credentials, large assets, and unrelated work.
4. Update the changelog or release notes with user-visible changes under `Added`, `Changed`,
   `Fixed`, or `Security` headings. Include migration notes when behaviour or data formats change.
5. Mark experimental features clearly. A prototype feature should name its limitations and avoid
   implying that it is production-ready.
6. Ask a maintainer to review scope, tests, documentation, and compatibility before publishing.

No publishing automation is required for this stage. Maintainers decide when a reviewed commit is
ready to tag or publish.

## Release notes template

```markdown
## v0.x.y — YYYY-MM-DD

### Summary
One paragraph describing the tested prototype snapshot.

### Added
- ...

### Changed
- ...

### Fixed
- ...

### Known limitations
- ...

### Verification
- Node.js: `v22.x.y`
- Command: `npm test`
- Result: `...`
```
