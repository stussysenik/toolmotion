# Contributing

## Workflow

This repository uses OpenSpec for structured change planning and `semantic-release` for automated versioning and publication.

For substantial work:

1. Create or continue an OpenSpec change under `openspec/changes/`.
2. Implement the change in small conventional-commit-based steps.
3. Run local validation before opening a pull request.

## Local Development

```bash
npm install
npm run validate
```

The `prepare` script installs Husky hooks automatically after `npm install`.

To work on the playground:

```bash
npm run demo
```

## Commit Messages

Commits must follow the conventional commit format:

```text
type(optional-scope): short summary
```

Examples:

- `feat(patterns): add stacked toast choreography`
- `fix(tokens): reduce inspector exit distance`
- `docs(architecture): describe repository layers`
- `chore(release): configure semantic-release`

Breaking changes use `!` or a `BREAKING CHANGE:` footer:

```text
feat(core)!: rename pattern transition fields
```

## Release Mapping

- `feat`: minor release
- `fix`: patch release
- `feat!` or any commit with `BREAKING CHANGE:`: major release
- `docs`, `chore`, `refactor`, `test`, `build`, `ci`: no release unless they include a breaking change

If you use squash merge, the final squash commit message must also follow the convention, because release automation reads the history on `main`.

## Validation

Run these before pushing:

```bash
npm run check
npm run build
```

Commit messages are validated locally with Husky and in CI with commitlint.

## First Automated Release

The repository currently declares `0.1.0` in `package.json`, but there are no git tags yet. Before enabling production releases, create the initial `v0.1.0` tag on the baseline commit or decide on a different starting version so `semantic-release` has an explicit anchor.

GitHub Actions provides `GITHUB_TOKEN` automatically. You still need to configure `NPM_TOKEN` in repository secrets before the release workflow can publish to npm.
