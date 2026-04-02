# react-adapter Specification

## Purpose
Define the React-facing adapter that maps semantic toolmotion patterns onto `motion/react` props and reduced-motion behavior.
## Requirements
### Requirement: React adapter is published as a package subpath
The repository SHALL expose a React adapter at `toolmotion/react` without changing the framework-agnostic root package contract.

#### Scenario: React consumer imports the adapter
- **WHEN** a React application imports `toolmotion/react`
- **THEN** it receives the adapter exports needed to consume core patterns with `motion/react`

### Requirement: Adapter resolves motion props from semantic patterns
The React adapter SHALL provide a pure resolver that accepts either a pattern name or a pattern spec and returns the corresponding motion props for `initial`, `animate`, `exit`, and `transition`.

#### Scenario: Consumer resolves a named pattern
- **WHEN** a consumer resolves `commandMenu` through the adapter
- **THEN** the adapter returns motion props derived from the core `commandMenu` pattern

### Requirement: Adapter supports reduced-motion resolution
The React adapter SHALL allow consumers to resolve either the default or reduced-motion variant of a pattern through explicit input.

#### Scenario: Consumer explicitly requests reduced motion
- **WHEN** a consumer resolves a pattern with reduced motion enabled
- **THEN** the adapter returns motion props derived from the pattern's reduced-motion variant

### Requirement: Adapter provides a React hook with system-aware defaults
The React adapter SHALL provide a React hook that uses system reduced-motion preference by default while allowing explicit override by the caller.

#### Scenario: System preference requests reduced motion
- **WHEN** a component uses the hook without an explicit reduced-motion override and the system preference is reduce
- **THEN** the hook returns the reduced-motion variant for the selected pattern

#### Scenario: Explicit override disables reduced motion
- **WHEN** a component uses the hook with an explicit reduced-motion override of false
- **THEN** the hook returns the default variant even if the system preference is reduce
