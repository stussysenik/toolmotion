## Context

`toolmotion` currently ships as a single TypeScript package that exports motion tokens, spring presets, and semantic interaction patterns. That is the correct current implementation shape for a young project, but the repository does not yet explain how future adapters, demos, and release automation should fit around the core package.

The project also lacks a release contract. Versioning is still manual, commit messages have no enforced structure, and there is no CI workflow responsible for validating or publishing the package. Because the repository is small and already has a public GitHub remote plus an npm-oriented package definition, it is practical to introduce that foundation now without disruptive migration work.

## Goals / Non-Goals

**Goals:**

- Keep the current framework-agnostic core package intact while documenting the intended repository layers around it.
- Add enough documentation to make future expansion into adapters and demos deliberate instead of ad hoc.
- Introduce conventional-commit-driven releases with clear local and CI validation.
- Automate release notes, GitHub releases, and npm publication from `main`.

**Non-Goals:**

- Converting the repository into a monorepo during this change.
- Building the React adapter or demo application in this change.
- Redesigning the core motion primitives or pattern vocabulary.
- Requiring maintainers to manage versions manually in `package.json`.

## Decisions

### 1. Preserve the single-package core and document future layers instead of restructuring immediately

The codebase is too small to justify a multi-package migration today. The core package already models the right conceptual center of the project: shared motion primitives and semantic patterns. The immediate need is clarity about what belongs inside that core versus what should live in future adapters and demo surfaces.

Chosen approach:

- Keep `src/` as the shipping framework-agnostic core.
- Add architecture documentation describing the intended layers:
  - core motion system
  - framework adapters
  - demos and documentation
  - governance and delivery automation
- Reserve future package splits for the point where adapters or demos create real maintenance pressure.

Alternatives considered:

- Convert the repo to a monorepo now.
  Rejected because it increases structural overhead before there is enough code to justify package boundaries.
- Add placeholder adapter packages immediately.
  Rejected because empty packages create noise and imply stability before the adapter API is validated.

### 2. Use semantic-release with conventional commits as the release source of truth

Release automation should be derived from commit intent rather than manual version editing. That keeps the history meaningful, removes version bookkeeping, and makes the release process predictable once contributors follow conventional commits.

Chosen approach:

- Use `semantic-release` as the release orchestrator on `main`.
- Use conventional commits to determine release levels.
- Generate GitHub releases and publish to npm from CI.
- Keep release configuration in source control.

Alternatives considered:

- Continue manual versioning in `package.json`.
  Rejected because it does not scale and weakens release discipline.
- Use Changesets instead of semantic-release.
  Rejected for now because the repo currently has a single package and the user explicitly asked for semantic-release-style automation.

### 3. Enforce commit conventions both locally and in CI

Local-only enforcement is not sufficient because commit messages can still be altered during squash merges or bypass hooks. CI-only enforcement is also too late because contributors get slow feedback. The repository needs both.

Chosen approach:

- Use `commitlint` with the conventional config.
- Add a Husky `commit-msg` hook for fast local feedback.
- Add a CI workflow that lints commit messages for pull requests.
- Document the expected commit types and release mapping in contribution docs.

Alternatives considered:

- Documentation only, no enforcement.
  Rejected because release automation becomes unreliable.
- CI validation only.
  Rejected because contributors would learn the rules too late.

### 4. Validate the package in CI before every release

The release workflow should not publish unverified artifacts. The package is small, so validation can stay simple and strict.

Chosen approach:

- Run `npm ci`, `npm run check`, and `npm run build` before release.
- Keep release automation on GitHub Actions for the existing GitHub-hosted repository.
- Separate pull-request validation from release publication to keep each workflow focused.

Alternatives considered:

- Publish directly from local developer machines.
  Rejected because it is inconsistent and hard to audit.
- Combine all validation and release logic into one workflow triggered on every event.
  Rejected because it obscures intent and complicates secrets handling.

## Risks / Trade-offs

- [Release automation depends on secrets and registry configuration] -> Document required GitHub and npm permissions and keep the workflow usable with either `NPM_TOKEN` or trusted publishing.
- [Commit hooks can be skipped locally] -> Validate commits again in CI so release safety does not depend on local discipline alone.
- [Adding changelog commits from CI can create extra repository noise] -> Use semantic-release with a conventional configuration and accept the additional governance commit history as part of release traceability.
- [Architecture docs can drift from implementation] -> Keep the design centered on current constraints and avoid documenting speculative package structures that are not yet needed.

## Migration Plan

1. Add OpenSpec artifacts describing the repository foundation and expected delivery workflow.
2. Add architecture and contribution documentation to the repository.
3. Add commitlint, Husky, and semantic-release configuration plus required npm scripts and dependencies.
4. Add GitHub Actions workflows for pull-request validation and release publication.
5. Run local validation commands and OpenSpec validation to confirm the new foundation is internally consistent.

Rollback strategy:

- Remove the release and commit tooling configuration if CI or publishing constraints prove incompatible.
- Retain the documentation changes because they still describe the desired repository direction.

## Open Questions

- Whether npm publication should use a long-lived `NPM_TOKEN` or GitHub Actions trusted publishing in the target registry setup.
- Whether a persistent `CHANGELOG.md` file should remain committed long term once the release volume increases.
