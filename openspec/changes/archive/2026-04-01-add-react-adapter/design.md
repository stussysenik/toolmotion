## Context

The repository now has two validated layers: a framework-agnostic core package and a React playground that demonstrates the semantics in realistic scenes. The missing layer is a supported adapter that lets React consumers use those semantics directly without copying demo code.

The key constraint is that the root package must remain framework-agnostic. That means the React integration belongs in a package subpath and the demo should depend on that subpath rather than the other way around.

## Goals / Non-Goals

**Goals:**

- Add a small, testable `toolmotion/react` surface.
- Keep the adapter derived from the current core patterns instead of introducing a second motion vocabulary.
- Refactor the demo to consume the adapter.
- Keep the API small enough to ship and document quickly.

**Non-Goals:**

- Building higher-level React components like `ToolmotionPresence` or pre-styled UI primitives.
- Expanding the core pattern set in this change.
- Splitting the repository into multiple packages.

## Decisions

### 1. Add a React subpath export instead of a new package

The repository is still small, and a subpath export keeps the delivery shape simple while satisfying the architectural boundary between core and adapter logic.

Chosen approach:

- Add `src/react.ts` as a new build entry.
- Export it as `toolmotion/react`.
- Leave the root export unchanged.

Alternatives considered:

- Create a separate npm package now.
  Rejected because the repo does not yet need workspace complexity.

### 2. Center the adapter on one pure resolver and one hook

Consumers need both testable logic and ergonomic React integration. A pure resolver makes the semantics easy to verify, while a hook handles system preference and override behavior.

Chosen approach:

- Add a pure resolver that returns the selected pattern variant and `motion/react` props.
- Add a hook that defaults to system reduced-motion preference unless explicitly overridden.
- Accept both `PatternName` and `PatternSpec` as input.

Alternatives considered:

- Provide only a hook.
  Rejected because it makes non-React testing and server-side preparation harder.
- Provide many helper functions up front.
  Rejected because the API would expand before the first consumer feedback cycle.

### 3. Keep reduced-motion logic inside the adapter

The demo already performs reduced-motion switching. Centralizing that behavior in the adapter avoids duplication and ensures the demo uses the same public API that consumers will use.

Chosen approach:

- Move pattern-to-motion resolution out of the demo and into the adapter.
- Have the demo pass explicit overrides when previewing reduced motion.
- Let other consumers rely on system preference by default through the hook.

Alternatives considered:

- Leave the demo with its own resolver.
  Rejected because the demo would stop being a trustworthy example of the public API.

### 4. Use optional peer dependencies for React runtimes

The root package should remain usable without framework-specific installation, but the React adapter still needs React and `motion`.

Chosen approach:

- Publish `react`, `react-dom`, and `motion` as optional peer dependencies for the adapter surface.
- Keep them available in development for tests and the demo.

Alternatives considered:

- Keep React runtimes as regular package dependencies.
  Rejected because it makes the full package heavier for non-React consumers.

## Risks / Trade-offs

- [Optional peer dependency behavior can be confusing] -> Document the React adapter install requirements clearly in the README.
- [Hook tests can become brittle if tied to browser implementation details] -> Test preference behavior through controlled `matchMedia` mocks instead of timing-sensitive animation behavior.
- [Subpath export changes can break packaging if misconfigured] -> Add tests plus a full build validation that includes the new entry.

## Migration Plan

1. Add the OpenSpec artifacts for the adapter contract.
2. Write failing tests for the pure resolver and the hook.
3. Implement the adapter and package exports.
4. Refactor the demo to consume the adapter.
5. Run package, test, and demo validation plus a React-specific review pass.

Rollback strategy:

- Remove the `toolmotion/react` subpath and restore demo-local motion mapping if the adapter shape proves unstable.

## Open Questions

- Whether a future change should add higher-level helper components once the low-level adapter API has real usage.
