# Contributor regression checklist

Use this checklist before opening a pull request. It is intentionally local and does not change
the CI workflow.

## Before testing

- [ ] Use Node.js 22 or newer and record `node --version`.
- [ ] Start from a clean checkout or confirm that unrelated changes are not in the diff.
- [ ] Read the issue acceptance criteria and identify the tests that cover the changed behaviour.

## Run the suite

```sh
npm test
```

Review the complete output. A passing command is evidence for the current checkout only. If a
test fails, reproduce it locally before changing the test or implementation. Capture the failing
test name, input, expected result, actual result, and the smallest useful reproduction command.

## Review the change

- [ ] Exercise edge cases, invalid input, empty input, and error paths relevant to the change.
- [ ] Confirm that new tests fail for the old behaviour and pass with the proposed change when
      practical.
- [ ] Inspect `git diff` for accidental files, debug output, credentials, and unrelated edits.
- [ ] Check documentation and examples for stale commands or links.
- [ ] State any assumptions and known limitations in the pull request description.

## Pull request evidence

Include the Node.js version, the exact `npm test` command, its result, and any focused checks.
Explain how the tests cover the issue and call out cases that still need maintainer review.
