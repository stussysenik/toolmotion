## Why

`toolmotion` has a coherent core package, but there is still no place to see the system behaving in realistic software-like surfaces. Until the patterns are proven in a demo, the project remains conceptual and it is too easy for the design language to drift into generic app polish.

This is the right next step because the roadmap already calls for live demos, and a tested demo playground gives the project something concrete to evaluate, refine, and show.

## What Changes

- Add a lightweight Vite + React demo playground that consumes the existing core motion package from the same repository.
- Build a curated story catalog for the current pattern set so every demo surface is driven by explicit semantics instead of one-off styling.
- Add reduced-motion controls and replay interactions so the demo can prove both default and accessible behavior.
- Add automated tests around the demo catalog and interaction model before implementing the UI.
- Document how to run the demo locally.

## Capabilities

### New Capabilities
- `demo-playground`: Provide an interactive demo app that showcases the motion system in realistic tool-oriented surfaces.
- `pattern-story-catalog`: Define the structured story data that maps core patterns to demo scenes and keeps the playground aligned with the package exports.

### Modified Capabilities

None.

## Impact

- Adds a React/Vite demo surface and frontend tooling to the repository.
- Adds a test runner and demo-oriented unit/component tests.
- Adds documentation and scripts for running the playground locally.
- Exercises the existing motion tokens, springs, and pattern definitions without changing the root package contract.
