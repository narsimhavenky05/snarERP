# Contributor setup

snarERP is a dependency-free Node.js prototype. Use Node.js 22 or newer and Git. The commands
below work from PowerShell on Windows, Bash on WSL, and Bash or Zsh on macOS and Linux.

## Install and test

Check the tools before cloning:

```sh
node --version
git --version
```

Clone the repository and run the test suite from its root:

```sh
git clone https://github.com/narsimhavenky05/snarERP.git
cd snarERP
npm test
```

On Windows, the same commands work in PowerShell. On WSL, run them in the WSL terminal so that
the checkout and Node installation use the same environment. The repository has no dependency
install step today, so `npm test` uses Node's built-in test runner.

## Common problems

- **`node` is not recognized** or `node: command not found` means Node.js is missing from `PATH`.
  Install Node.js 22+ from the official distribution, open a new terminal, and rerun
  `node --version`.
- **`npm test` cannot find the package file** means the command is running outside the repository.
  Run `pwd` (or `Get-Location` in PowerShell), `ls` (or `Get-ChildItem`), and `cd snarERP` before
  retrying.
- **A test assertion fails** after the command starts means the checkout or code has a real test
  failure. Keep the complete output, rerun `npm test` from the repository root, and include the
  failing test name in your issue or pull request.
- **PowerShell execution policy errors** usually come from a shell profile rather than this
  project. Run `npm test` directly in PowerShell or use WSL; do not add a global dependency to the
  repository to work around a local policy.

Before opening a pull request, run `npm test` again from the root and report the Node version and
the result.
