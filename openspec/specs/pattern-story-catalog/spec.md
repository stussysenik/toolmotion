# pattern-story-catalog Specification

## Purpose
Define the structured story catalog that keeps the playground aligned with the exported core pattern set.
## Requirements
### Requirement: Story catalog covers every exported core pattern
The repository SHALL maintain a structured story catalog whose entries correspond to every pattern exported by the core package.

#### Scenario: Core patterns change
- **WHEN** a maintainer adds or removes a pattern from the core package
- **THEN** automated validation detects any missing or orphaned story entries in the demo catalog

### Requirement: Story catalog captures semantic context
Each story catalog entry SHALL include the metadata needed to explain and render the pattern, including title, intent, realistic use case, and preview configuration.

#### Scenario: Playground renders story details
- **WHEN** the playground loads a story from the catalog
- **THEN** it can render both the preview scene and explanatory context from the catalog entry alone

### Requirement: Story catalog is test-backed
The repository SHALL provide automated tests for the story catalog and preview selection logic before relying on the catalog in the UI.

#### Scenario: Story catalog regressions are introduced
- **WHEN** a story entry omits required metadata or cannot resolve a preview mode
- **THEN** automated tests fail before the change is considered complete
