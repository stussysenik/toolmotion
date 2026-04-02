# Design Language

How toolmotion thinks about motion, why specific values were chosen, and the vocabulary conventions that hold the system together. For the foundational design laws that govern these decisions, see [Principles](PRINCIPLES.md).

---

## 1. Motion Character

Toolmotion has a specific aesthetic identity. Every token and pattern is shaped by five principles:

**Fast.** Nothing lingers. Durations top out at 380ms. Most transitions complete in under 250ms. The system assumes the user is mid-task and treats their attention as non-renewable.

**Quiet.** Exits are always calmer than enters. Less distance, less blur, less drama. An element arriving needs to announce itself; an element leaving should not demand a farewell. This asymmetry runs through every pattern — enter blur is 6px, exit blur is 4px; enter distance is always equal to or greater than exit distance.

**Structural.** Motion serves layout and hierarchy changes, not decoration. Every animation communicates a spatial relationship: "this panel slid in from the side because it lives adjacent to your workspace." "This dialog scaled up because it exists on a layer above." Motion is a diagram of your interface's architecture.

**Deliberate.** Every animation has a job. If it doesn't improve the user's understanding of what changed and why, it is removed. There is no "add animation to make it feel polished" — there is only "add animation because the state change would be disorienting without it."

**Dense-aware.** Travel distances range from 4px to 18px. Scale changes range from 0.97 to 0.99. These values exist because tool UIs are packed with information — sidebars, tables, nested panels, status indicators. A component sliding 40px would visually collide with neighboring elements. At 12px, the motion is perceptible but contained. The system is designed for interfaces where every pixel is spoken for.

---

## 2. Token Philosophy

### Durations

Six named durations span 80ms to 380ms:

| Token | Value | Purpose |
|-------|-------|---------|
| `instant` | 80ms | Near-imperceptible feedback. Checkbox toggles, icon swaps. |
| `micro` | 120ms | Validation flashes, tooltip appearances, state dot changes. |
| `fast` | 160ms | Most opacity fades, inline content swaps, row highlights. |
| `base` | 220ms | The default. Standard transitions where nothing special is needed. |
| `deliberate` | 300ms | Panels and overlays. Enough time to register spatial origin. |
| `slow` | 380ms | Rare emphasis moments. Used sparingly and never in repeated-action flows. |

Nothing in the system exceeds 400ms. The ceiling exists because of context: in repeated-action environments (keyboard navigation through table rows, rapid command palette selections, sequential form validations), motion must settle faster than the user's next action. Research on perceptual thresholds places ~100ms as "instant," ~250ms as "responsive," and anything beyond 400ms as "waiting." Toolmotion's range lives entirely within "instant" to "responsive."

The names carry semantic weight. A developer choosing `deliberate` is signaling intent — this transition should take its time because the spatial change is significant. A developer choosing `instant` is signaling that the change is trivial and should barely register.

### Springs

Five spring presets, ordered from gentlest to snappiest:

| Preset | Stiffness | Damping | Mass | Character |
|--------|-----------|---------|------|-----------|
| `overlay` | 380 | 32 | 1.0 | Gentle settling. Floats into place. |
| `panel` | 420 | 34 | 0.95 | Slightly soft. Accommodates larger surfaces. |
| `productive` | 460 | 36 | 0.9 | The default. Crisp and controlled. |
| `dragRelease` | 520 | 28 | 0.85 | Snappy with slight follow-through. Immediate. |
| `emphasis` | 560 | 30 | 0.8 | Controlled bounce. Draws the eye. |

**Why springs over keyframes.** Springs are interruptible by nature. If a user triggers a new action mid-transition, a spring-based animation can redirect smoothly — the physics model simply recalculates from the current position and velocity. Keyframe sequences must either complete (creating input lag) or cancel abruptly (creating visual discontinuity). In tool UIs where rapid sequential actions are common, interruptibility is not a luxury.

**Why these five.** Each preset maps to a class of UI surface:

- `productive` is the default because most interactions in a tool UI are utilitarian. The name is intentional: this spring is for interfaces where people are getting things done. Stiffness 460 with damping 36 produces a response that feels instant but avoids mechanical rigidity.

- `panel` is slightly softer (stiffness 420) because panels cover larger screen areas. A panel snapping into place at `productive` speed feels abrupt — the eye needs a fraction more time to track a larger moving surface.

- `overlay` is the gentlest (stiffness 380, full mass at 1.0) because overlays obscure content beneath them. They should feel like they're settling into place, not snapping over your work. The higher mass creates a sense of weight appropriate for something that demands focus.

- `dragRelease` is the snappiest (stiffness 520, lowest mass at 0.85) because direct manipulation demands immediate physical response. When a user releases a dragged element, any perceptible delay breaks the illusion of physicality. The lower damping (28) allows slight follow-through — just enough to feel alive without bouncing.

- `emphasis` combines high stiffness (560) with moderate damping (30), creating a controlled bounce that draws attention. This is for moments that need to say "look here" — a new notification badge, a validation error appearing — without feeling playful or unserious.

### Distances and Scale

Travel distances:

| Token | Value | Use |
|-------|-------|-----|
| `micro` | 4px | Inline elements: validation messages, status indicators. |
| `small` | 8px | Row insertions, toast notifications, small content shifts. |
| `medium` | 12px | Standard panel and inspector transitions. |
| `large` | 18px | Command menus, modals — surfaces that arrive from "outside" the layout. |

These values are deliberately small. A panel sliding 40px would displace the user's reading position on neighboring content. At 12px, the motion communicates direction and origin without disrupting spatial context. The range maxes out at 18px because even the most dramatic entrances (command menus, modals) operate within a dense environment.

Scale values:

| Token | Value | Use |
|-------|-------|-----|
| `subtle` | 0.985 | Barely perceptible. Inline elements, progress swaps. |
| `panel` | 0.99 | Panels, inspectors. Reads as "appearing" not "growing." |
| `dialog` | 0.97 | Modals and dialogs. Enough scale change to convey weight and arrival. |

The subtlety is intentional. At 0.99, a scale transition reads as an element materializing rather than an element inflating. The user perceives "this appeared" rather than "this grew" — a meaningful distinction in professional software where animation should feel like physics, not choreography. Dialog at 0.97 is the most aggressive scale change in the system, and it still represents only a 3% deviation from full size.

### Easing

Four curves, four purposes:

| Curve | Control Points | Role |
|-------|---------------|------|
| `standard` | `[0.2, 0, 0, 1]` | Default deceleration. Most transitions. |
| `enter` | `[0.16, 1, 0.3, 1]` | Aggressive ease-out. Fast start, gentle landing. |
| `exit` | `[0.4, 0, 1, 1]` | Ease-in. Slow start, quick departure. |
| `emphasize` | `[0.34, 1.2, 0.64, 1]` | Slight overshoot (1.2) for attention without bounciness. |

Easing and springs coexist in the system, but they serve different properties. Opacity and CSS filter transitions (blur, brightness) use easing curves because these properties don't benefit from spring physics — there's no meaningful concept of "overshooting" opacity. Position and scale transitions use springs because they represent spatial movement where interruptibility and physical feel matter.

The `enter` and `exit` curves encode the "quiet exit" principle directly in their shapes. Enter is front-loaded: the element arrives quickly and decelerates into its resting position, announcing itself. Exit is back-loaded: the element hesitates briefly, then accelerates away, minimizing its claim on attention during departure.

### Blur and Opacity

Blur is used only in overlay patterns — `commandMenu` and `modal`. It creates depth separation between the overlay and the content beneath, reinforcing the layered spatial model. Enter blur (6px) is higher than exit blur (4px), following the asymmetric "quiet exit" principle: arriving overlays need to clearly establish their layer; departing overlays should dissolve without fanfare.

Opacity uses three named levels:

| Token | Value | Reasoning |
|-------|-------|-----------|
| `hidden` | 0 | Fully transparent. Start/end state for enter/exit patterns. |
| `muted` | 0.72 | De-emphasized but scannable. Backdrop overlays, disabled states. |
| `visible` | 1 | Fully opaque. Resting state for all interactive elements. |

The `muted` value at 0.72 is a specific choice. It is low enough to read as "this is not the focus" but high enough that text and icons beneath an overlay remain identifiable. In dense UIs where dimmed elements still need to be recognizable (a user glancing at their data table behind a command menu), 0.72 preserves legibility while clearly communicating layer hierarchy.

---

## 3. Vocabulary Rules

**Patterns are named semantically, not visually.** The system uses `panel`, not `slideFromRight`. It uses `commandMenu`, not `fadeScaleBlurOverlay`. This distinction matters because semantic names survive implementation changes. If a panel's enter animation changes from a slide to a scale-up, the pattern name still works. A name like `slideFromRight` would need renaming, creating churn across every consuming codebase.

**Pattern names use camelCase** to match TypeScript conventions and signal that these are programmatic identifiers, not design-document labels. The eight patterns — `panel`, `commandMenu`, `inspector`, `toast`, `modal`, `rowInsert`, `inlineValidation`, `progressSwap` — each name a UI surface, not a visual effect.

**Each pattern carries documentation fields.** The `notes` field provides UX guidance: when to use the pattern, what spatial relationship it implies, what the reduced-motion fallback communicates. The `useFor` field lists concrete surfaces where the pattern applies. These fields document intent — they tell a developer not just how something animates, but why it animates that way and where it belongs.

**Reduced-motion is a first-class variant, not an afterthought.** Every pattern includes a `reducedMotion` definition that preserves the semantic meaning of the transition (elements still appear and disappear, state changes are still communicated) while removing motion that could cause discomfort. Reduced-motion variants use instant opacity crossfades rather than disabling animation entirely — the transition still exists, it just no longer involves spatial movement.

---

## 4. Scope Boundaries

### What toolmotion covers

- Semantic duration and easing tokens tuned for tool-appropriate timing
- Spring presets calibrated for productivity interfaces
- Reusable motion patterns with built-in reduced-motion variants
- Guidance on when *not* to animate: high-frequency repeated actions, background state changes, bulk operations

### What toolmotion does not cover

- **Decorative motion:** hero animations, scroll-triggered reveals, background particle effects
- **Consumer-app polish:** bouncy card flips, celebratory confetti, novelty micro-interactions
- **Page transitions:** scroll-jacking, route morphing, shared element transitions between views
- **Continuous animation:** loading spinners, progress bars, ambient motion loops — these are runtime concerns, not vocabulary concerns

### The boundary test

A pattern belongs in toolmotion if it answers "yes" to all five:

1. **Does it appear in tool-class software?** Dashboards, admin panels, developer tools, AI workspaces, data platforms.
2. **Does it serve a structural purpose?** It communicates a state change, hierarchy shift, or focus movement — not decoration.
3. **Can it be interrupted without visual breakage?** A user triggering a new action mid-animation produces a clean result, not a glitch.
4. **Does it have a meaningful reduced-motion variant?** The information conveyed by the animation can be preserved without spatial movement.
5. **Can it be named semantically?** By what it does or where it appears — not by how it moves.

If any answer is "no," the pattern lives outside toolmotion's scope. This boundary is intentional. A motion system that tries to cover everything covers nothing well. Toolmotion is opinionated about its domain so that the opinions can be precise.
