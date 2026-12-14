# Lock the Character, Lock the Look

[![make.fun](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976) [![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/kampungamanah/lock-character-b21/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976) [![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/kampungamanah/lock-character-b21/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)

Built for the make.fun bounty [Lock the Character, Lock the Look](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976), where reusable AI video formulas are compared two at a time on character consistency, sound and lip-sync, visual quality, reusability, and clarity.

## What this entry does

`main.ts` writes one reusable AI video formula (994 characters, inside the 1,000-character gate) to `/output/entry.txt`. The formula keeps an animated character recognizable in every shot of a short story:

- **Identity lock** — a fixed identity block (face, hair, distinguishing mark, outfit anchors, palette hex, proportions) pasted verbatim into every prompt, with an explicit list of what may change per scene (action, expression, background, props) and what may not. A concrete example character (Nara) shows the lock working.
- **Reference sheet** — front/side/back views plus three expressions on a white background, with three hero frames kept as generation references.
- **Shot template** — slots for identity, action, camera, lighting, style, and a negative prompt, plus continuity rules: same seed and reference image every shot, LoRA/adapter weight, locked wardrobe/props/background, and last-frame-to-next-shot transitions.
- **Sound** — one voice profile for all lines, dialogue timing limits, audio-first lip-sync, and ambience/music/SFX levels cued to the action.
- **Finish** — denoise, deflicker, 2x upscale, 24fps interpolation, targeted re-rolls for drift, and export settings, followed by a short troubleshooting checklist (face drift, outfit swap, age slide, flicker).

## Run it

```bash
node main.ts
cat /output/entry.txt
```

Requires Node 22.18 or later (runs TypeScript directly). The entrypoint asserts the gate limits (1–1,000 characters, non-blank) before writing.

## License

MIT — see [LICENSE](LICENSE).
