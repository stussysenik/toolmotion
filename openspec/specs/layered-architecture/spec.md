# layered-architecture Specification

## Purpose
Describe the repository layers so the framework-agnostic core, future adapters, demos, and governance stay clearly separated.
## Requirements
### Requirement: Core exports remain framework-agnostic
The repository SHALL expose its root package as a framework-agnostic motion system composed of tokens, spring presets, semantic pattern definitions, and shared types.

#### Scenario: Consuming the root package in a non-React application
- **WHEN** a consumer imports `toolmotion` from a framework-neutral project
- **THEN** the root package can be used without installing framework-specific runtime dependencies

### Requirement: Repository layers are documented
The repository SHALL document the current and planned project layers, including the core motion system, future framework adapters, demo and documentation surfaces, and release automation.

#### Scenario: Contributor reviews the project architecture
- **WHEN** a contributor reads the architecture documentation
- **THEN** they can identify which concerns belong in the current core package and which concerns are reserved for future layers

### Requirement: Future adapters build on core semantics
Any framework-specific adapter introduced by the repository SHALL derive its defaults from the shared core tokens, springs, and pattern definitions unless a platform-specific divergence is explicitly documented.

#### Scenario: Adding a framework adapter
- **WHEN** a maintainer introduces a new adapter package or integration layer
- **THEN** the adapter imports or maps shared semantics from the core package instead of redefining them independently
