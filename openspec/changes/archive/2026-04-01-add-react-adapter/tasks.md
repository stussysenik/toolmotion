## 1. Adapter Contract And Test Setup

- [x] 1.1 Add the React adapter build/export configuration and package metadata needed for `toolmotion/react`.
- [x] 1.2 Add failing tests for the pure resolver and the React hook.
- [x] 1.3 Add a failing demo integration test target for using the shared adapter path.

## 2. Adapter Implementation

- [x] 2.1 Implement the pure pattern-to-motion resolver.
- [x] 2.2 Implement the React hook with system-aware reduced-motion defaults and explicit overrides.
- [x] 2.3 Export the adapter from the package subpath.

## 3. Demo Integration

- [x] 3.1 Refactor the demo to consume the React adapter instead of local motion-mapping glue.
- [x] 3.2 Keep reduced-motion preview and replay behavior intact through the adapter.
- [x] 3.3 Make the adapter and demo tests pass.

## 4. Verification And Documentation

- [x] 4.1 Document how to consume `toolmotion/react`.
- [x] 4.2 Run full validation including tests and demo build.
- [x] 4.3 Run React-specific review tooling on the finished adapter and demo integration.
