---
name: Akshay Maru Portfolio
description: "Sun film" — a light page shot like a short film. Senior creative AI developer, freelance. Proof first, one action everywhere.
colors:
  canvas: "#fffdf6"
  ink: "#141414"
  ink-muted: "rgba(20,20,20,.66)"
  ink-faint: "rgba(20,20,20,.48) — labels only, never sentences"
  sun: "#ffd43b — the one colour: CTAs, highlights, the active nav item"
typography:
  sans: "Inter Tight, 500–600, tight tracking, for everything a person reads"
  mono: "IBM Plex Mono uppercase, film labels (sluglines, years, timecode)"
  poster/serif: "Anton, Source Serif 4: inner pages only, not preloaded"
---

# Design System: "Sun film" (2026-12)

## 1. North star

In five seconds a visitor knows: senior creative AI developer, six years, open for freelance, and where to book a call. The film is the style, not the message. If a film detail ever competes with a fact, the fact wins.

## 2. Page order (app/page.tsx)

Opening (name, one-line pitch, **Book a call** + See the work) → 01 Credits (the résumé, as a call sheet) → 02 Work (three shots with b-roll) → 03 Showcase (Ferris wheel) → 04 Two worlds (sticky wipe) → 05 Why → 06 Community → 07 Offer (steps + plans from lib/offer.ts) → 08 Next scene (CTA). Case studies (/work/<slug>) are linked from the Work shots, a row at the end of Work, the showcase grid and /showcase. Proof comes before feelings: the "why" lands after the visitor has seen the work.

## 4. Colour

Canvas and ink do the work. Sun yellow is for the CTA, highlights under one or two words, and the active nav item. Body copy is ink or ink-muted; ink-faint (60% ink, 4.8:1) is for small mono labels only, never under 0.72rem.

## 5. Type

One family carries the page (Inter Tight). `<em>` / `.hl` on any page = a sun marker stroke under the words (no serif italic anywhere). Size makes the hierarchy: the name is the only element at 18vw+, scene titles clamp to ~5.5rem, body 1.1–1.2rem. Mono labels at 0.7rem+, never below.

## 6. Film language (use sparingly)

- Clapperboard: scene number, take, roll and the slugline. No camera/lens lines.
- Viewfinder over b-roll: corner brackets, REC + timecode, take. The timecode writes to the DOM directly (no React render per frame).
- Letterbox bars close in as the opening leaves, desktop only, max 7vh.
- Cut wipe in Two worlds (200vh sticky on lg+; stacked on phones). Panels clear the nav (pt-24) and size type/video by svh so they fit 720px laptops.
- Videos have no src until first in view (preload none), so hidden layout copies never download.

## 7. Motion

One signature move per scene, quiet reveals everywhere else.
- Reveal: rise 18px + fade, 0.55s, `cubic-bezier(.25,1,.5,1)`, stagger ≤ .05s.
- Rack focus on scene titles: blur 4px → 0 over 0.6s, once. Headlines must never stay soft.
- Scribble draws once over the "A". Clapper snaps once.
- Icons (Lucide, app/globals.css "Icon motion"): arrows nudge toward where they go on hover/focus, X turns, search wiggles, the nav sun spins slowly, check marks draw in on reveal, the offer's UsersRound group pops in. Use individual `translate`/`rotate` properties so they stack with Tailwind classes.
- Everything stops for `prefers-reduced-motion`; content is visible without JS.

## 8. Nav

One black pill on every page: sun icon (home) · Story · Work · Showcase · Chat · **Book a call** (sun pill; "Book" on phones).

## 3. The town (`components/game/`) — replaces the robot as of 2026-11-16

- `lib/game-data.ts`: spots (experiences from `career`, skill shops, the AI Core), evolution `stages`, street `LAYOUT`. No three.js import, so mobile never downloads it.
- `world.ts` builds the street, buildings (canvas window textures with a night glow map), lamps, trees, sky dome, stars, sun/moon. `daylightAt(hours)` maps local time to sky colours and light levels.
- `character.ts`: jointed person (~1.8 units: hips→knees→feet, shoulders→elbows→hands). Stages swap the top (tee, hoodie, jacket, shirt, blazer), widen the shoulders, and add headphones, backpack, glasses, watch, cape, halo, glow. Hosts reuse it in the outfit of their era; shopkeepers wear an apron.
- Buildings: brick / plaster / glass-curtain-wall styles, instanced framed windows with sills (lit at night), shopfronts with sign bands, cornices, parapets, AC units, water tanks. Street: asphalt, paving, curbs, zebra crossings, parked cars, curbside lamps, instanced trees.
- Conversations (`dialogue.tsx`, scripts from `scriptFor()` in `lib/game-data.ts`): E at a door starts an RPG-style chat with Akshay from that year; the camera cuts to a two-shot; the medal is handed over at the end. The AI Core is a chat with the companion AI.
- Open world (`components/game/vehicles.ts`): parked cars you can get into (F) and drive, four traffic cars that keep to their lanes, brake for you and U-turn at glitch walls, and twelve pedestrians who walk the pavements and hop clear of fast cars. Cars have real car-vs-car collision (traffic stops rather than overlap, waits for a clear lane before U-turning, and turns back if stuck for 3 s). Mouse-look third-person camera (click to lock, Esc frees), a rotating radar with yellow blips for unvisited doors, glowing markers at those doors, and a big banner on every medal / cleared street / boss.
- The gun: a sci-fi blaster in the right hand. Hold left-click or J to fire (24-round magazine, R or auto reload), right-click for an over-the-shoulder aim. Aiming is 3D: with the mouse locked, a ray from the camera through the crosshair finds the aim point (bugs, the Box, cars, people, walls or the ground, each with real height), and the bullet flies from the gun to it. The camera drops to an over-the-shoulder view whenever you aim or fire, mouse up/down tilts the aim (~20° up, ~30° down) and the arms follow. Soft aim only within ~4° of the crosshair, plus targets at your feet within 2.5 m in front. Without the mouse, hip-fire aims at the nearest bug's centre. Bullets hit bugs, the Black Box, cars and pedestrians, and stop at buildings. Cars smoke, then blow up after ~10 hits (hurts if you're within 4 m) and get replaced 14 s later; a shot pedestrian is knocked flat, gets up and runs off (no blood), and gunfire makes everyone nearby flee. Damage scales with stage power.
- Fights (`FIGHTS`, `FOES`, `BOSS` in `lib/game-data.ts`; `components/game/combat.ts`): five laser-fence walls block the street. Walk up and the foes behind come out (Bugs, Scope Creep, Flaky Tests, Merge Conflicts, Hallucinations, Prompt Injections); beat them all and the wall drops. left-click / J shoots, Q sends the companion AI as a homing shot, Space jumps shots and shockwaves. Every stage adds power and HP. Knocked out = reboot south of the wall. With all 14 medals the boss wall opens and **The Black Box** wakes in an arena in front of the AI Core: slam + shockwave, orb volleys, charges, summons at 66% / 33%; armoured except while dazed. Beating it opens the Core. Progress persists in `am:town:fights:v1`.
- `engine.ts`: input (WASD/arrows, Shift, Space, E), collisions, follow camera, companion orb, effects. `town.tsx` is the React HUD, panels, minimap, win screen and the mobile card. Progress persists in localStorage (`am:town:medals:v1`).

