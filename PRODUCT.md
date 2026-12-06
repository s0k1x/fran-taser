# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static single-file HTML/CSS/JS (`index.html` plus `assets/`), published as a claude.ai artifact and pushed to GitHub. No build step, no framework.

## Users

A vocational electronics class (FP / ESO-level students and their teacher). The presentation is **projected in class**: one person drives it from the front with mouse and keyboard while the group watches, answers out loud and takes turns at the interactive parts. It must read from the back of the room. (Confirmed by the user, 2026-12-06.)

## Product Purpose

Teach Unit 4 of the textbook, "Elementos de conmutación y protecciones": push buttons vs. switches, mounting types and limit switches, poles and throws (SPST…DP3T), working voltage and breaking current, basic switching circuits (light point, SPDT/SP3T, two-way lamp, motors with reversing), and protections (fuse against overcurrent, thermal fuse against overheating, varistor against overvoltage, checking them with a multimeter). Success: the class understands each element by operating it, stays engaged, and can answer the unit's 12 end-of-unit questions.

## Positioning

Instead of static slides, every concept is a working simulator the class operates live, hosted by **Chispa**, an animated presenter character who narrates and reacts to what happens.

## Operating Context

Projected in a classroom from a laptop; driven with mouse and keyboard (arrow keys, space). Narration audio plays through the room's speakers. Sessions follow the textbook order.

## Capabilities and Constraints

- Must keep: **Chispa, the animated boy character** (may be redrawn with higher quality, same character), and **all the simulators**: push button vs. switch, limit switch (microwave door), switch types, poles and throws, breaking current, basic circuits with knob, two-way lamp, motors (push button, limit switch, DPDT reversing), fuse with replacement choice, thermal fuse with thermostat failure, varistor spike lab, multimeter continuity check. (Confirmed.)
- Minigame: **"Salva el aparato"**: an appliance shows a problem (fire, lightning, sparks, overload) and the player presses the protection with the matching symbol; guided practice first, then it speeds up. (Confirmed.)
- 16 male-voice narrations exist in `assets/v00–v15.mp3` with the script in `guion.json`; only about 3 Higgsfield credits remain, so new narration is effectively unavailable. Narration indices: intro, índice, pulsadores, tipos, polos, características, circuitos, conmutada, motores, sobrecorriente, temperatura, sobretensión, polímetro, juego, quiz, final.
- The end-of-unit 12-question test with time and streaks is optional (not marked must-keep); keeping it is undecided but low-cost.
- Language: Spanish (Spain).

## Brand Commitments

- Presenter name: Chispa, a cartoon boy with lightning-shaped hair, drawn in code (SVG), animated (blinks, lip-syncs to narration, gestures, reacts).
- Tone: friendly, energetic, colloquial Spanish for teenagers ("¡Lo has petado!").

## Evidence on Hand

- Textbook photos of Unit 4 (content source; not in repo).
- `assets/sec_conmutacion.jpg`, `assets/sec_protecciones.jpg`: generated section images.
- `assets/v00–v15.mp3`, `guion.json`: narration.
- No real student results, scores or testimonials exist; none may be invented.

## Product Principles

1. Learn by operating: every concept is something the class can touch and see react.
2. Readable from the back of the room: large type, high contrast, one idea per screen.
3. Feedback is immediate and legible: right and wrong are shown, explained, and celebrated or corrected.
4. The character serves the lesson: Chispa narrates and reacts, never blocks the content.
5. Textbook-faithful: terms, values and the 12 questions match the unit.

## Accessibility & Inclusion

Projected viewing: body text no smaller than ~18px at 1280×720, contrast that survives a washed-out projector, captions for all narration, keyboard operation, reduced-motion support.
