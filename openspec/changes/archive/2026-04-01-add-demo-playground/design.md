## Context

The repository now has a solid foundation for architecture and releases, but it still lacks a concrete way to evaluate the motion system. The roadmap already identifies a demo app as the next milestone, and the existing core exports are lightweight enough to be consumed directly by a co-located demo surface.

The main constraint is that the root package must remain framework-agnostic. That means the demo cannot leak React-specific code into `src/`, and any demo helpers should live in a separate layer that depends on the core package instead of reshaping it.

## Goals / Non-Goals

**Goals:**

- Add a tangible demo playground that makes the motion system inspectable and presentable.
- Drive the demo with a typed story catalog so scene coverage can be tested before UI work.
- Use a TDD workflow for the demo model and shell behavior.
- Keep the root package contract unchanged while exercising it in a realistic consumer.

**Non-Goals:**

- Publishing a separate adapter package in this change.
- Covering every roadmap demo surface in full fidelity.
- Introducing a large design system or CSS framework.
- Turning the repository into a multi-package workspace.

## Decisions

### 1. Add a co-located Vite + React app instead of a separate package

The demo is a repository surface, not a published runtime contract. Keeping it in the same repository avoids workspace overhead while still respecting the layer boundary by placing the app outside `src/`.

Chosen approach:

- Add a `demo/` application powered by Vite and React.
- Keep the published package entry unchanged.
- Use repository scripts to run the package build and the demo independently.

Alternatives considered:

- Build the demo as plain HTML/CSS/JS.
  Rejected because the interactive scenes and replay controls are easier to express and test in React.
- Split the demo into a separate package immediately.
  Rejected because the repo is still small and the extra structure would be mostly ceremony.

### 2. Use a typed story catalog as the first TDD target

The biggest long-term risk is the demo drifting away from the package. A typed story catalog gives the demo a single source of truth and makes it straightforward to write tests that guard coverage across all exported patterns.

Chosen approach:

- Create a catalog module in `demo/lib/` with one entry per core pattern.
- Add helper functions that resolve a story and its active motion mode.
- Write Vitest coverage first to ensure story completeness and mode resolution.

Alternatives considered:

- Hard-code each preview directly inside UI components.
  Rejected because it is harder to test and easier to let coverage drift.

### 3. Use `motion` in the demo layer only

The core package intentionally exports plain objects. The demo needs a real animation runtime to make the semantics visible, but that runtime belongs in the demo consumer layer.

Chosen approach:

- Use `motion/react` inside `demo/` components.
- Map `PatternSpec` objects into preview props without changing the core package API.

Alternatives considered:

- Animate with CSS transitions only.
  Rejected because several patterns already encode spring-style transitions that are clearer to demonstrate with a motion runtime.

### 4. Design the UI as a tool workbench, not a gallery

The demo should embody the project thesis. A generic card grid would undercut the project immediately.

Chosen approach:

- Build a dense workbench with a pattern rail, preview stage, and semantic detail panel.
- Use a darker industrial canvas with warm accents and technical typography.
- Show realistic interface chrome such as logs, panels, tables, and status bars around the motion previews.

Alternatives considered:

- Simple card-per-pattern gallery.
  Rejected because it looks generic and fails to demonstrate continuity in realistic surfaces.

## Risks / Trade-offs

- [Frontend tooling increases repository complexity] -> Keep the app co-located, avoid extra workspace tooling, and reuse the existing TypeScript baseline where practical.
- [Demo styling could overpower the motion system] -> Keep visual language strong but subordinate the animation story to realistic UI structure.
- [Tests could become brittle if tied to animation timing] -> Focus tests on story coverage, interaction state, and semantic rendering rather than frame-perfect animation assertions.
- [The demo may diverge from the package as patterns evolve] -> Add tests that compare story keys against exported pattern names.

## Migration Plan

1. Add frontend and testing dependencies plus scripts for the demo.
2. Write catalog and helper tests before implementing the catalog and app shell.
3. Implement the story catalog and React playground.
4. Add documentation for running the demo.
5. Validate package build, demo build, and tests.

Rollback strategy:

- Remove the `demo/` app and associated scripts if the tooling cost outweighs the value.
- Keep any story-catalog learnings that inform future demo work.

## Open Questions

- Whether the first demo iteration should include only unit/component tests or also a browser-level screenshot test.
- Whether the next follow-up should be a reusable React adapter or richer multi-scene demos such as a streaming log surface.
