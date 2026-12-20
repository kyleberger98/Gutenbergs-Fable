# Act III · The Last Scriptorium

Claude Code handoff. Integrate after the hero abilities work in #10. Use these illustrations and the existing combat sprites. Rules and numbers are proposed for playtesting.

> The door at the end of the Crown Road opens onto a staircase. On the desk above, someone has already written how you die.

## Six days

Keep the finale compact. Show the Author on the map from the first day. Every path meets the Illuminator halfway through, then fans out again. Carry the deck, relics, gold, difficulty and hero forward.

| Day | Stops |
| --- | --- |
| 1 | Two different Crown Road duels and a merchant |
| 2 | Abbey, vault or elite |
| 3 | The Mad Illuminator, a mandatory elite |
| 4 | One of three materials, each with a visible effect |
| 5 | Abbey, merchant or scribe |
| 6 | The Author |

Shuffle three-stop rows once. Use the existing noncrossing forks between equal rows. Connect all three lanes to the center at a merge and the center to all three lanes at a split. Handle the one-to-three split explicitly. Space rows from 92% to 8% vertically using row count. Keep lanes around 26%, 50% and 74% with at most 2% jitter to clear the border. Check every stop is reachable.

Day 4 grants one material for the final battle only. Show all effects before the player chooses. Save the choice on the visited node. Use a visible counter or spent state in combat.

- Gold Leaf starts the fight with 12 block after normal turn setup.
- Scarlet Ink starts the Author with 6 burn in addition to existing bonuses.
- Binder’s Shears cancel the first Redaction and preserve the full hand.

## The Mad Illuminator

> The painter lifts his brush. Something small and wet crawls out of the green.

Start with the painter alone at 80 HP. Repeat Paint an Imp, Vermilion Stroke (14), and Spatter (9). Use the Rat King summon machinery. Paint adds one Ink Imp with 12 HP that bites for 5 from the following round. Cap at two live imps and three paintings total. When capped at intent selection, show Spatter instead and lock that intent. Imps dissolve when the painter falls. No extra kill triggers for dissolving. One elite reward sequence.

## The Author

> He leaves a space for your name. The rest of the sentence is dry.

Start at 150 HP. Repeat Redaction (8), Quill Strike (16), and Full Stop (22). During Redaction, flag the leftmost card at the start of the player turn after drawing. Show “Play this now or lose it for one turn.” Follow that single copy through hand reordering. Playing it avoids the seal. Discarding it triggers normal discard effects and leaves nothing to seal.

At End Turn, if still held, reserve the marked copy immediately before dropAll(). Confirm the seal only if the Author survives to act. Clear any reservation on combat exit. Show its illustration crossed out beside the hand. It does not trigger Sly, consume a draw or reduce the next hand size. After the next enemy phase, put that exact card into discard before drawing. Respect upgraded IDs and temporary card expiry. Never edit the permanent deck. No seal if burn kills the Author before the action. The Shears prevent the first warning and seal, while the 8 damage attack still happens.

Victory copy:

> The hare takes the quill. For once, the last line is yours.

## Artwork

Use all paths relative to assets/expansion/. Keep text in HTML. Add the three sheets to the offline CSS export and the three actors to the nested fighter list in build.py. No tint from Act II.

- scriptorium-map.webp is a 1122 × 1402 background. Draw routes over the parchment at runtime.
- mad-illuminator.webp, ink-imp.webp and author.webp are existing transparent fighters.
- scriptorium-scenes.webp is a 2 × 2 sheet. Read across each row. Use the door for chapter entry, the painter and Author for their encounter introductions, then the escaping hare for victory. Keep introductions skippable.
- scriptorium-icons.webp is a 3 × 3 sheet of 418 px tiles. Use positions 0%, 50%, 100% along each axis.

| Row | Left | Center | Right |
| --- | --- | --- | --- |
| Top | Painter map stop | Paint an Imp | Vermilion Stroke |
| Middle | Author map stop | Redaction | Quill Strike |
| Bottom | Gold Leaf | Scarlet Ink | Binder’s Shears |

![Chapter scenes](scriptorium-scenes.webp)

![Combat and material icons](scriptorium-icons.webp)

[Map background](scriptorium-map.webp)

## Release checks

- Replace the two-act assumptions in rewards, take, nextAct, boss selection, bestiary, help and ending copy. Both earlier bosses lead to their reward and rare draft. Taking or skipping the draft advances exactly once. Use the existing half-missing-HP recovery rule including Ascension 9. Only defeating the Author grants victory and unlocks the next ascension.
- Preserve existing unlocks and active Act I and II saves. Keep map choices stable across reloads. Test saves before and after each boss reward, after choosing a material, and mid-fight. Rebuild fight-only state on the existing restart-from-turn-one path.
- Test all three heroes and materials, identical cards, upgrades, Sly, Echo, lethal burn, summon limits, switching targets, reduced motion, keyboard controls, and the offline file. Verify the six-row layout and three-enemy arena at 375 px wide.
- Submit a PR with screenshots of the route split, painting, redaction and ending. Report balance changes and test results. Leave merging and deployment for review.
