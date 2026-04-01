## Why

`toolmotion` already has a credible core package, but it does not yet have a formal architecture for how the library, future adapters, demos, and governance should evolve together. Without that structure, the project risks growing in ad hoc ways just as the public API, documentation surface, and release process begin to matter.

This is the right time to define the project foundation because the codebase is still small, the package boundaries are still flexible, and release automation can be introduced before manual versioning habits become entrenched.

## What Changes

- Define the project's layered architecture so the core motion system, future framework adapters, documentation/demos, and delivery automation have explicit responsibilities and boundaries.
- Document the near-term implementation shape needed to move from a single-package prototype to a maintainable product surface without over-engineering the repository.
- Establish conventional commit expectations and contributor guidance so commit history can drive release intent consistently.
- Add semantic-release-based automation for changelogs, GitHub releases, and npm publication from the main branch.
- Add CI checks that validate the package and gate automated releases on a healthy build.

## Capabilities

### New Capabilities
- `layered-architecture`: Define the required repository layers, ownership boundaries, and delivery path from core motion primitives to adapters and demos.
- `release-automation`: Provide automated versioning, release note generation, changelog updates, and package publication driven by commit history.
- `contributor-workflow`: Enforce conventional commits and document the expected local workflow for contributors preparing changes.

### Modified Capabilities

None.

## Impact

- Affects repository documentation and project planning artifacts.
- Affects `package.json` scripts and development dependencies.
- Adds repository automation under `.github/workflows/`.
- Adds release and commit tooling configuration files.
- Establishes the foundation for future adapter and demo work without requiring a premature monorepo conversion.
