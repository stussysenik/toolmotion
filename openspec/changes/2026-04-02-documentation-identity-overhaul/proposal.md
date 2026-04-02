## Why

The project has proven its technical foundation: 8 motion patterns, spring physics, design tokens, a React adapter, and a working demo playground. But it lacks the identity infrastructure that drives adoption. The current documentation explains what is in the box without telling the story of why this box should exist.

The README tries to do too many jobs at once (215 lines covering pitch, API reference, philosophy, and roadmap). There is no vision document that articulates the north star. There is no design language document that explains why the token values are what they are. And there is no OpenSpec spec for the core motion vocabulary itself, meaning the project's most important intellectual property has no formal contract.

This is the right time because the technical surface is stable enough to describe with confidence, and pre-release is the cheapest moment to establish identity before external adopters form their own (possibly wrong) mental models.

## What Changes

- Create `docs/VISION.md` as the project's north star document, defining the problem space, thesis, and success criteria.
- Create `docs/DESIGN.md` as the design language and token philosophy document, formalizing the reasoning behind motion token values and vocabulary rules.
- Rewrite `README.md` as a landing page (~120 lines, down from 215) focused on the 30-second pitch, with links to deeper documents.
- Rewrite `ROADMAP.md` with narrative framing that connects milestones to the vision rather than listing tasks.
- Update `docs/ARCHITECTURE.md` with a documentation hierarchy section that maps the relationship between all project documents.
- Add two new OpenSpec specs to formalize the documentation contracts and token philosophy.

## Capabilities

### New Capabilities
- `motion-system-identity`: Define the documentation contracts that communicate toolmotion's identity, philosophy, and design language to adopters and contributors.
- `token-philosophy`: Formalize the reasoning behind toolmotion's motion token values so future changes are grounded in documented design intent.

### Modified Capabilities
- None. Existing capabilities are unaffected.

## Impact

- Rewrites `README.md` (landing page format, reduced scope).
- Rewrites `ROADMAP.md` (narrative framing).
- Updates `docs/ARCHITECTURE.md` (adds documentation hierarchy section).
- Adds `docs/VISION.md` (new file).
- Adds `docs/DESIGN.md` (new file).
- Adds two new OpenSpec specs: `motion-system-identity` and `token-philosophy`.
- Does not change any source code, tests, build configuration, or existing specs.
