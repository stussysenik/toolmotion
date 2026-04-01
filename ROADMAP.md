# Roadmap

## Mission

Create a reusable motion system for complex tools.

The system should help teams build software that feels:

- fast
- clear
- stable
- professional
- alive without being noisy

## Phase 1: System Foundation

Goal: define the semantics.

- establish motion principles
- define duration, easing, distance, blur, and scale tokens
- define spring presets for productivity software
- define first pattern set
- document when not to animate

Deliverables:

- package exports
- principles doc
- initial pattern catalog
- README with examples

## Phase 2: Pattern Demos

Goal: prove the system in real interfaces.

Build demo surfaces for:

- command menu
- split view with inspector
- streaming job log
- table row insertion/removal
- toast stack
- modal and sheet choreography
- loading/completion handoff

Deliverables:

- demo app
- pattern-by-pattern docs
- reduced-motion behavior examples

## Phase 3: React Adapter

Goal: make adoption easy.

- `motion/react` adapter helpers
- typed variants and transitions
- helpers for reduced motion
- composable hooks for common tool patterns

Deliverables:

- `toolmotion/react`
- usage guides
- examples for React applications

## Phase 4: Production Quality

Goal: make the project credible for real adoption.

- tests for exported contracts
- visual regression coverage for demos
- performance profiling notes
- accessibility guidance
- versioning and changelog

Deliverables:

- stable package API
- release process
- contributor guidelines

## Phase 5: Cross-Platform Expansion

Goal: validate the semantics beyond web.

- explore SwiftUI counterpart
- compare web and SwiftUI motion semantics
- identify shared primitives vs platform-specific behavior

Deliverables:

- platform comparison doc
- first SwiftUI pattern examples

## First Public Release Criteria

Release `v0.1.0` when:

- the tokens feel coherent
- at least 6 patterns are documented
- there is a demo app proving them
- reduced motion is built in
- one real project uses the system

