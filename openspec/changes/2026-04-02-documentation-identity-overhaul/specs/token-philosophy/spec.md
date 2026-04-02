# token-philosophy Specification

## Purpose
Formalize the reasoning behind toolmotion's motion token values so future changes are grounded in documented design intent.

## Requirements

### Requirement: Project documents reasoning behind each token category
The repository SHALL document the reasoning behind each motion token category in `docs/DESIGN.md`, including durations, springs, distances, scale, blur, and opacity values.

#### Scenario: Contributor reads the design document
- **WHEN** a contributor reads `docs/DESIGN.md`
- **THEN** they find documented reasoning for durations, springs, distances, scale, blur, and opacity values

### Requirement: Token value changes reference documented philosophy
Contributors proposing changes to token values SHALL reference the relevant section of the token philosophy to justify the change.

#### Scenario: Contributor proposes changing a token value
- **WHEN** a contributor proposes changing a token value
- **THEN** the change references the relevant section of the token philosophy

### Requirement: New token categories go through the OpenSpec change process
New token categories SHALL be proposed through the OpenSpec change process before being added to the core package.

#### Scenario: New token category is proposed
- **WHEN** a new token category is proposed
- **THEN** an OpenSpec change is created before the category is added to the core package
