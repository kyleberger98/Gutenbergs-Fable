# The Alchemist and the Cursed Abbey

Claude Code handoff following PR #15. Artwork is complete. Treat prices and effect values as playtest proposals.

> “For a fever, take the red one. For a siege, take the one with the shield.”

## Two new stops

On newly generated roads, replace one battle on day two of Act I and one battle on day five of Act II with the Alchemist. Replace one battle on day three of Act I and one battle on day one of Act II with the Cursed Abbey. Do this before shuffling lanes. Keep the Printing House, events, ordinary abbeys, all bosses, Act III and previously saved maps intact. Confirm at least one path reaches each stop. Include route labels and a map key.

## The Alchemist

Roll three distinct bottles once per stop. Take one free sample and optionally buy one other bottle for 30 gold. Allow leaving without taking anything. Show the two belt slots and the outcome before confirming. When full, select a bottle to replace or cancel without losing anything. Save the stock, sold flags, free sample and gold together. This stop does not spend Crown Key.

Start a run with two empty slots. A bottle stays across fights and acts until consumed or replaced. In combat, inspect before spending. Allow one use per player turn for zero energy. A potion is independent of the hero ability and never counts as playing a card. Disable invalid uses and lock during animation. Show the actual target and updated damage estimate.

| Bottle | Effect |
| --- | --- |
| Rose Cordial | Heal up to 9 HP. Disable at full health. Preview the False Saint’s penalty. |
| Midnight Tonic | Gain 2 energy this turn. |
| Basilisk Venom | Deal 12 damage to the selected enemy, ignoring armor and Protect. A single hit with no attack bonuses. |
| Amber Ward | Gain 12 block this turn. No card bonuses. Damage absorbed can earn Resolve. |
| Frostwater | Apply 3 frost to every living enemy using existing frost rules. |
| Featherwine | Draw up to 3 cards within the hand limit. Disable when no draw is possible. |

Keep the existing whole-fight restart model. Reloading a fight restores the exact pre-fight belt along with the pre-fight deck and HP. Saving victory commits the new belt before opening rewards. A lethal bottle must use normal fall and victory handling exactly once.

## The Cursed Abbey

> The monk lays two reliquaries on the altar. Each has a name scratched out beneath it.

Offer two distinct, unowned pairs from the table. Show both sides and their full effects simultaneously. Take one relic and its curse together or leave. If already cursed, also offer a free cleansing of one curse instead of taking a pair. Cleanse leaves the relic intact. A visit resolves once. Do not put these relics in normal reward pools.

| Relic | Benefit | Curse added to the deck | Penalty on first draw each fight |
| --- | --- | --- | --- |
| Courier’s Spur | Gain 1 energy on turns 2 and 3. | Shackles | Lose up to 4 current block. |
| Silver Supper | Heal 3 HP at the end of turn 2 if alive, before the next turn. | Hunger | Lose 2 HP, stopping at 1. |
| Watchful Codex | Draw 1 extra card on even turns. | Bookworm | Lose 1 gold, minimum zero. |

Curses occupy a draw, cannot be played and discard normally. Each penalty fires at most once per fight, including redraws from Featherwine. Show a spent state. Apply Hunger as direct HP loss without attack, damage or hero bonus triggers. Respect the hand limit and reserve the Jester’s wager slot. The Author must pick a playable non-curse card for Redaction if any eligible card exists. A curse never substitutes for a card the player could have saved.

Allow ordinary abbey and merchant erasure to cleanse a curse. Exclude curses from drafts, upgrades, copying, annotations, random illumination and the Mirror Pool. Keep the PR #15 card parser and per-copy serials intact. Save pending offers, committed choices and removals. Never duplicate relics or change existing relic indices.

## Art key

Use the existing locations.webp first row center for the Alchemist and second row right for the Cursed Abbey. Use chronicle.webp bottom row for Rose Cordial, Midnight Tonic and Basilisk Venom, in that order. Both are three by three. Keep square tiles and readable names. Use these assets from assets/expansion/ in both builds.

![Bottles, curses and relics](abbey-items.webp)

abbey-items.webp uses 418 px squares, three columns and three rows. The top row is Amber Ward, Frostwater and Featherwine. The middle row holds Shackles, Hunger and Bookworm. Directly below each curse is its matching relic.

![Alchemist, inspection, bargain and cleansing](abbey-scenes.webp)

abbey-scenes.webp uses 627 px squares in a two-by-two grid. Use the alchemist for shop entry, the hare for bottle inspection, the monk for bargains and the dove for cleansing.

## Review

- Support older saves with empty slots. Keep one source of truth for purchase, consumption and cleansing. Verify cancellation, rapid taps, insufficient gold, full slots and reloads before and after each decision.
- Test the starter heroes, group fights, summoned enemies, lethal Venom, the False Saint, Jester, Author, Sly, Echo, marked card copies and Act III materials. Check relic removal rules and permanent deck counts.
- Show keyboard focus, text alternatives and a compact layout at 375 px with three enemies. Preserve hand access, End Turn and hero abilities. Include all four sheets in build.py. Open a PR with screenshots, results and balance notes. Leave deployment and merging for review.
