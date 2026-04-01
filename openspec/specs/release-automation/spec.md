# release-automation Specification

## Purpose
Define the automated release contract for versioning, release notes, and package publication.
## Requirements
### Requirement: Release type is derived from conventional commits
The repository SHALL calculate semantic version changes from conventional commit messages merged to the release branch.

#### Scenario: Feature work lands on the release branch
- **WHEN** a change with a `feat` conventional commit lands on `main`
- **THEN** the next automated release is calculated as at least a minor version increment

### Requirement: Releases are gated by package validation
The release workflow SHALL install dependencies and run the package validation commands before publishing a release.

#### Scenario: Release workflow runs for the main branch
- **WHEN** the release automation starts on `main`
- **THEN** it executes dependency installation, type checking, and package build steps before any publish step runs

### Requirement: Release automation publishes release metadata
The release workflow SHALL generate release notes and publish a GitHub release for each successful release.

#### Scenario: A releasable commit set is detected
- **WHEN** semantic-release determines that a new version should be published
- **THEN** the workflow creates release notes and publishes a GitHub release tagged with the computed version

### Requirement: npm publication is automated
The release workflow SHALL publish the package to npm when npm credentials or trusted publishing are available to the workflow.

#### Scenario: npm publish credentials are configured
- **WHEN** the release workflow runs with valid npm publishing permissions
- **THEN** the computed release version is published to npm without a manual version bump commit
