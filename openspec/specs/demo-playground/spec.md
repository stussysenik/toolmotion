# demo-playground Specification

## Purpose
Define the interactive playground that proves the motion system inside realistic software-oriented scenes.
## Requirements
### Requirement: Playground runs as a local demo application
The repository SHALL provide a local demo application that can be started by script and built as a static bundle.

#### Scenario: Developer starts the demo
- **WHEN** a developer runs the documented demo script
- **THEN** the repository starts a local application that renders the motion playground

### Requirement: Playground showcases realistic tool-oriented scenes
The demo application SHALL present the current motion patterns inside curated scenes that resemble serious product software rather than generic marketing cards.

#### Scenario: Developer selects a pattern story
- **WHEN** a developer changes the active story in the playground
- **THEN** the application renders a scene that demonstrates the selected pattern in a tool-oriented interface context

### Requirement: Playground supports reduced-motion previewing
The demo application SHALL allow developers to switch between default and reduced-motion behavior for the active story through the shared React adapter instead of demo-local motion mapping.

#### Scenario: Developer enables reduced motion
- **WHEN** a developer turns on reduced motion in the playground
- **THEN** the active preview replays using the reduced-motion variant returned by the React adapter while preserving the same interface context

### Requirement: Playground supports explicit replay
The demo application SHALL provide a way to replay the active motion sequence without requiring a page refresh.

#### Scenario: Developer replays a story
- **WHEN** a developer activates the replay control
- **THEN** the current story restarts its transition sequence in the selected motion mode

