## MODIFIED Requirements

### Requirement: Playground supports reduced-motion previewing
The demo application SHALL allow developers to switch between default and reduced-motion behavior for the active story through the shared React adapter instead of demo-local motion mapping.

#### Scenario: Developer enables reduced motion
- **WHEN** a developer turns on reduced motion in the playground
- **THEN** the active preview replays using the reduced-motion variant returned by the React adapter while preserving the same interface context
