# The Second Telling

Claude Code implementation brief. Six boss transformations, one for each act boss. The numbers below are playtest proposals.

| Redwing | Black Knight | Court Jester |
| --- | --- | --- |
| ![Redwing](phase-redwing.webp) | ![Knight](phase-blackknight.webp) | ![Jester](phase-jester.webp) |
| Crown Eater | False Saint | Author |
| ![Dragon](phase-dragon.webp) | ![Saint](phase-saint.webp) | ![Author](phase-author.webp) |

## When the page turns

Use the exact boss IDs below in boss encounters only. Keep the Eyrie Griffin and other variants unchanged. At fight start show a half-HP tick and a short accessible description of the rule. After a complete card, ability or damage resolution, latch the second form once if the boss is alive and twice its current HP is at most its starting maximum. Count Burn and other indirect damage. Finish repeats and multi-hit effects first. Lethal damage always wins.

Swap the illustration in place, keeping the feet aligned and the existing wide layout for the dragon. Announce the form name once. Preserve HP, statuses, turn order, existing mechanics and target identity. No free action, heal, extra draw or intent reroll. Apply the rule only to newly selected intents from the next turn on. Keep the original attack cycle.

## Signature attacks

The last column gives the player-facing rule. Track counters for that intent only. Include any bonus in the displayed intent before mitigation. Recompute after each action and apply Frost once. Never stack an identical bonus per hit or per render.

| Boss ID | Form | Signature | Counterplay |
| --- | --- | --- | --- |
| redwing | Scarlet Gale | Dive | Dive gains 3 damage unless you have at least 8 Block at End Turn. Keep Ascend intact. |
| blackknight | Splintered Oath | Open Steel | An intact guard adds 3 damage. Break Raven Guard to keep the weakened swing at 12. |
| jester | Last Masque | Encore | Encore gains 3 damage if you play a fourth card this turn. |
| dragon | Crownfire | Inferno | Inferno gains 4 damage unless you play two Attacks this turn. |
| saint | Broken Halo | Judgment | Judgment gains 3 damage if you heal HP this turn. Keep the earlier cup penalty separate. |
| author | The Final Word | Full Stop | Full Stop gains 4 damage if you spend your last Energy. Check remaining Energy at End Turn. Redaction still returns the sealed card on schedule. |

Use committed cards for counts. Echo and Mirror do not count twice. For Block and Energy, snapshot after any end-turn weather adjustment and before discard reactions. Preview the combined outcome before End Turn. Include the counter in text alongside the attack, for example “Inferno 29 · Play 1 more Attack to remove 4”. Do not rely on colour.

## Strike art

![Signature attacks in table order](phase-strikes.webp)

Transparent 768 × 512 sheet. Six 256 px cells in table order across rows. For CSS use 300% × 200% with column positions 0%, 50%, 100% and row positions 0% and 100%.

On phase-two signature attacks use the matching cell instead of the generic projectile. Sweep the feather down, slash the raven diagonally, fan the cards left, send fire toward the hero, drop the halo vertically, or stamp the ink at impact. Time the artwork to the existing hit. Keep the hero and intent visible. No duplicate damage or extra wait. Disable travel and flashes under reduced motion. Keep the static form and readable rule. Use decorative, noninteractive overlays and clean up on exit.

## Verification

- Include all six fighter paths in the standalone build and embed the strike sheet. Reuse existing phase-one art in the bestiary until the player has seen the transformation.
- Check above, exactly at and below half HP, odd maximum HP, lethal crossings, multi-hit, Burn, reload, rematch and repeated renders. A mid-turn change must leave the current intent unchanged.
- Test both outcomes of every rule, including broken guard, Last Laugh, cup healing, sealed cards, Frost, turn-three weather and zero-cost cards. Check every hero across the suite.
- Compare desktop and narrow phone captures, with and without reduced motion. Verify offline and hosted builds. Include test results and before/after screenshots in the PR.
