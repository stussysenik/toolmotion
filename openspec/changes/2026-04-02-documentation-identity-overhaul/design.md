## Context

The repository has shipped its core technical layers: a framework-agnostic motion token system, a React adapter, and a demo playground. The documentation was written to support development, not adoption. As the project approaches its first external release, the docs need to shift from "notes for the builder" to "story for the adopter."

The key constraint is that the project's 10 design principles are already solid and should not be rewritten. The documentation overhaul works around them, building identity infrastructure that amplifies the principles rather than replacing them.

## Goals / Non-Goals

**Goals:**

- Establish a clear document hierarchy where every piece of content has exactly one canonical home.
- Give the project a north star document that guides decisions beyond the code.
- Formalize the reasoning behind token values so they are defensible, not arbitrary.
- Make the README a fast, compelling entry point rather than a reference manual.
- Create OpenSpec contracts for the documentation layer itself.

**Non-Goals:**

- Rewriting the 10 design principles. They are stable and stay as-is.
- Adding pattern admission criteria. That belongs in a future change once external contributions arrive.
- Changing any source code, tests, or build configuration.
- Creating API reference documentation (that is a separate concern for a future change).

## Decisions

### 1. Separate VISION / DESIGN / README rather than one mega-document

Each document serves a different audience with different needs. The README serves the 30-second visitor. VISION serves the contributor who needs to understand why. DESIGN serves the design engineer evaluating the motion system's philosophy.

Chosen approach:

- `README.md` is the landing page (~120 lines). Pitch, install, one example, links out.
- `docs/VISION.md` is the north star. Problem space, thesis, success criteria.
- `docs/DESIGN.md` is the design language. Token philosophy, vocabulary rules, motion principles in practice.

Alternatives considered:

- Keep everything in README.
  Rejected because a 215-line README that mixes pitch, philosophy, and API reference fails at all three jobs.
- Split into more than three top-level docs.
  Rejected because three is the minimum viable set. Additional docs (CONTRIBUTING, API reference) can come later without restructuring.

### 2. README as landing page (~120 lines, down from 215)

The README is the most-read document in any repository. It should answer "what is this, why should I care, how do I start" and nothing else. Everything else links out.

Chosen approach:

- Hero section with one-sentence description.
- Problem statement (2-3 sentences).
- Install and basic usage (minimal code).
- Link table pointing to VISION, DESIGN, ARCHITECTURE, ROADMAP.
- Target ~120 lines total.

Alternatives considered:

- Keep the README comprehensive.
  Rejected because comprehensive READMEs have diminishing returns past the first screen. Depth belongs in dedicated documents.

### 3. Content ownership model — no duplication

Every piece of content has exactly one canonical home. Other documents link to it rather than duplicating it. This prevents drift and makes maintenance tractable.

Chosen approach:

- Token values are owned by `docs/DESIGN.md`.
- Architecture decisions are owned by `docs/ARCHITECTURE.md`.
- Vision and success criteria are owned by `docs/VISION.md`.
- Roadmap milestones are owned by `ROADMAP.md`.
- README links to all of the above but duplicates none of them.

Alternatives considered:

- Allow controlled duplication with "source of truth" markers.
  Rejected because markers are forgotten and drift is inevitable. Links are cheaper to maintain.

### 4. Two new OpenSpec specs, not three

The two specs that matter now are `motion-system-identity` (documentation contracts) and `token-philosophy` (token reasoning formalization). A third spec for pattern admission criteria was considered but deferred.

Chosen approach:

- `motion-system-identity` defines the contracts for README, VISION, DESIGN, and the no-duplication rule.
- `token-philosophy` defines the contracts for token reasoning documentation and the change process for token values.

Alternatives considered:

- Add a `pattern-admission-criteria` spec now.
  Deferred because admission criteria only become meaningful when external contributors propose new patterns. Building the spec before that signal arrives would be speculative.

### 5. Principles untouched

The 10 design principles are well-considered and have guided the technical implementation correctly. This change builds identity around them, not on top of them.

Chosen approach:

- Reference the principles from VISION and DESIGN documents.
- Do not edit, reorder, or rewrite any principle.

Alternatives considered:

- Revise principles as part of the identity overhaul.
  Rejected because the principles are the most stable part of the project's identity. Changing them in the same PR as a documentation restructure would conflate two different kinds of decisions.

## Risks / Trade-offs

- [Document proliferation can overwhelm new contributors] -> Mitigated by the README link table that provides a clear map. The total number of top-level documents remains small (README, VISION, DESIGN, ARCHITECTURE, ROADMAP).
- [Content ownership model requires discipline to maintain] -> Mitigated by the OpenSpec `motion-system-identity` spec which makes the no-duplication rule a testable contract.
- [Reducing README length may lose information] -> Mitigated by moving content to dedicated documents rather than deleting it. Total documentation increases, not decreases.
- [Token philosophy may over-constrain future token changes] -> Mitigated by making the philosophy descriptive ("here is why we chose this") rather than prescriptive ("you must never change this").

## Open Questions

- Whether DESIGN.md should include visual diagrams of the motion curves, or whether those belong in a separate visual reference.
- Whether the ROADMAP narrative framing should use timeline-based phases or capability-based themes.
