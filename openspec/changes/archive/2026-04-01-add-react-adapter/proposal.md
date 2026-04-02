## Why

The demo now proves that the motion semantics work in React, but that integration knowledge still lives inside demo-only components. Without an adapter, consumers have to re-implement the same reduced-motion and `motion/react` mapping logic on their own.

This is the right next step because the playground has already validated the behavior, so the repository can now extract a small React-facing API from working code instead of designing it in the abstract.

## What Changes

- Add a `toolmotion/react` export surface that maps core pattern specs into `motion/react`-friendly props.
- Provide a pure resolver for default and reduced-motion pattern selection so the behavior is testable outside React components.
- Provide a React hook that integrates the adapter with system reduced-motion preference while still allowing explicit overrides.
- Refactor the demo to consume the new adapter instead of its local motion-mapping glue.
- Add tests for the adapter API before implementation.

## Capabilities

### New Capabilities
- `react-adapter`: Provide a supported React-facing adapter for consuming core patterns with `motion/react`.

### Modified Capabilities
- `demo-playground`: The demo playground SHALL consume the React adapter for pattern motion mapping instead of duplicating that logic locally.

## Impact

- Adds new package exports and build targets.
- Adds adapter tests and React integration logic.
- Refactors the demo to use the adapter.
- Leaves the framework-agnostic root package intact while adding a new framework-specific subpath.
