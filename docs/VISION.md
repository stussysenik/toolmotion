# Vision

## The Problem

Motion in serious software is an unsolved problem.

The animation ecosystem is rich — but almost all of it optimizes for marketing pages, consumer apps, and portfolio pieces. The tutorials teach page transitions for e-commerce sites. The libraries ship with bouncy defaults tuned for social feeds. The showcases celebrate scroll-driven storytelling and hero animations.

None of that helps teams building dashboards, admin panels, developer tools, or AI workspaces.

When those teams need motion, they face a bad set of options. Most skip it entirely, shipping interfaces that feel static and dead — every state change is a hard cut, every panel appears from nothing, every transition is instantaneous in a way that breaks spatial reasoning. The teams that do add motion usually borrow patterns from consumer apps, and the result feels wrong in ways that are hard to articulate. Bouncy overshoots on a data table row. Playful spring physics on an inspector panel. Celebratory confetti on a deployment confirmation. The motion vocabulary of leisure apps does not map onto software where people do focused work for hours.

The constraints are genuinely different:

- **Keyboard speed matters.** Users navigate with shortcuts, command palettes, and rapid tabbing. Motion cannot make those flows feel slower than they are.
- **Information density is high.** A single view might contain a sidebar, a table, an inspector, status badges, and a toast stack. Animating one element cannot disrupt the readability of the others.
- **State changes are frequent.** In a monitoring dashboard or a CI pipeline view, dozens of elements update per minute. Heavy transitions on high-frequency changes create visual noise, not clarity.
- **Reduced motion is a professional requirement.** People who use these tools eight hours a day are more likely to have reduced-motion preferences. This is not an edge case — it is a core audience constraint.
- **Interruptibility is non-negotiable.** A user who opens a command menu and immediately starts typing cannot wait for an entrance animation to finish.

The result across the industry is a gap: most serious software feels either dead or inappropriately animated. There is no established motion vocabulary for the space in between.

## The Bet

toolmotion is building a semantic motion vocabulary for software that people work in for hours.

The thesis is that motion in productivity software deserves the same rigor that teams already apply to typography, color systems, and spacing scales. Most design systems treat motion as an afterthought — a handful of duration variables and an easing curve, bolted on after the visual language is established. That is not enough for interfaces where motion carries real informational weight: where a panel sliding in from the right tells you something different than a modal fading over center, and where the absence of motion is itself a deliberate design decision.

The approach:

- **Semantic tokens over raw values.** Instead of `200ms ease-out`, think `panel.enter` and `toast.dismiss`. The vocabulary should map to the elements and interactions that actually exist in tool interfaces — not to abstract animation primitives.
- **Springs over keyframes for most interactions.** Physics-based motion is interruptible by nature. A spring that gets redirected mid-flight looks correct. A keyframe animation that gets interrupted looks broken. In keyboard-driven software, interruption is the norm, not the exception.
- **Reduced motion as a design contract.** Every pattern ships with a reduced-motion variant that preserves clarity, focus, and continuity — even when spatial movement is removed. This is not a CSS media query bolted on at the end. It is part of the pattern definition from the start.
- **Framework-agnostic semantics first, framework adapters second.** The motion vocabulary is defined as plain data — TypeScript objects that describe what a `commandMenu` entrance or an `inspector` transition should feel like. Adapters translate those descriptions into framework-specific props. The semantics are the product. The runtime integration is a delivery mechanism.
- **Patterns derived from real tool interfaces.** The initial pattern set — `panel`, `commandMenu`, `inspector`, `toast`, `modal`, `rowInsert`, `inlineValidation`, `progressSwap` — comes from studying how people actually build and use dense software. Not from imagining abstract animation scenarios.

## What Success Looks Like

toolmotion succeeds if it changes how teams think about motion in their tools.

**Adoption in real production tools.** The system proves itself when teams building actual dashboards, admin panels, and developer tools use it — not as a novelty, but because it solves a problem they previously ignored or solved poorly. The measure is not npm downloads; it is whether the patterns hold up under real product constraints.

**A shared vocabulary among design engineers.** Today, when a designer says "the panel should animate in," there is no shared language for what that means in a tool context. Success looks like teams using terms like `panel.enter`, `commandMenu`, and `inspector` as a common reference — the way they already use `primary`, `secondary`, and `muted` for color.

**Cross-platform proof.** The semantic layer should be portable. If `panel.enter` means something specific on the web, it should mean something coherent in SwiftUI or on native platforms. Success is proving that the vocabulary works beyond a single runtime — that the abstraction is at the right altitude.

**Practitioner contributions.** The best patterns will come from people building real tool interfaces, not from library authors imagining use cases. Success looks like contributions that say "here is a pattern we needed for our query editor" or "this is how we handle sidebar transitions in our observability tool."

**Small enough to understand completely.** A motion system for tools should not be a sprawling framework. It should be a focused set of opinions that a single engineer can read, understand, and adopt in an afternoon. The entire API surface should fit in someone's working memory.

## How This Differs

This is not a competitive positioning exercise. These are good projects solving different problems. The point is to clarify the gap that toolmotion occupies.

**Material Motion** is comprehensive and well-considered, but it optimizes for consumer Android and web apps. Its motion vocabulary assumes touch-first interaction, moderate information density, and Google's specific design language. Dense, keyboard-heavy tool UIs are not its target surface.

**Radix and Shadcn** handle component-scoped animation well — a dropdown opening, a dialog fading in. But they do not provide a system-level motion vocabulary. There is no opinion about how a panel entrance should relate to an inspector transition, or how motion should behave differently during high-frequency state changes versus deliberate user actions.

**Framer Motion and motion** are excellent runtimes. toolmotion literally depends on `motion` as a peer. But they are deliberately unopinionated about what motion should feel like in any particular context. They give you springs, keyframes, layout animation, and gesture handling — and leave the semantic decisions entirely to you. That is the right call for a general-purpose library. It is also the gap toolmotion fills.

**Apple's Human Interface Guidelines** have strong, specific opinions about motion character — and those opinions are good. But they are not portable beyond Apple platforms, and they optimize for the full range of Apple software (consumer apps, system UI, media playback) rather than specifically for dense productivity tools.

**toolmotion sits in the gap.** A semantic motion system built specifically for dense, stateful, keyboard-heavy software. Not a runtime — a vocabulary. Not a component library — a set of patterns. Not platform-specific — portable by design.

## What This Is Not

These boundaries are deliberate and philosophical, not temporary limitations.

**Not a general animation library.** toolmotion does not aspire to handle every animation use case. It handles the specific use cases that arise in tool interfaces. If you need scroll-driven storytelling or physics-based game animation, use a general-purpose library. toolmotion is not competing for that territory.

**Not decorative motion for marketing pages.** Hero animations, parallax scrolling, page transition spectacles — these are legitimate design challenges, but they are not this project's problem. The entire premise is that tool interfaces have different motion needs than marketing surfaces.

**Not scroll-jacking, hero animations, or novelty effects.** If an animation exists primarily to impress rather than to clarify, it is out of scope. toolmotion is for motion that makes dense interfaces more understandable, not more impressive.

**Not a replacement for Framer Motion or motion.** toolmotion builds on top of runtimes like `motion`. It provides the semantic layer — the opinions about what a `commandMenu` entrance should feel like. The runtime provides the rendering. These are complementary, not competing.

**Not trying to be comprehensive.** The system is deliberately small and opinionated. It covers the patterns that recur across tool interfaces: panels, inspectors, command menus, toasts, row mutations, status transitions. It does not attempt to enumerate every possible animation a tool might need. If a pattern does not appear in at least three real tool interfaces, it probably does not belong in toolmotion.

Serious software can feel excellent without feeling playful. That is the space this project occupies.
