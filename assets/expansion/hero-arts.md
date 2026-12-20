# Hero arts

Claude Code brief after PR #9. Art is complete. The following rules and numbers are proposals for playtesting. Keep all three starter decks, existing traits, strategy cards and relics.

![Nine illustrations for hero actions](hero-arts.webp)

## Where the illustrations go

Use the first row of manuscript.webp for the three hero emblems on selection and in the combat bar. Use hero-arts.webp for the state and action illustrations below. Both are 1152 px square with nine 384 px cells. Background size is 300% on both axes. Show a name and number alongside each illustration. Preserve the full square, especially the edges of the falcon's wings.

| Hero | Left 0% | Middle 50% | Right 100% |
| --- | --- | --- | --- |
| Knight · 0% Y | Deflect | Winged Keep | Lion’s Answer |
| Wizard · 50% Y | Sunfire | Moonice | Twin Serpents |
| Thief · 100% Y | Picklock | Slip Away | Falcon’s Fall |

Place one compact control by the hero, outside the hand. Show progress, the next threshold and the exact effect on the current target. A tap or keyboard activation opens available choices with an option to cancel. Never auto-spend a resource. No animations required to understand the state.

## Knight · Resolve

**Player hint** · Block a blow. Spend Resolve to hold the line or save it for a counterattack.

Start at 0, cap at 6 and carry between turns within the fight. Deflect is a cue, not a button. Add 1 Resolve per 3 damage actually absorbed during the enemy phase after frost. Sum across attackers and carry a remainder of 0 to 2 until the next enemy phase. Discard overflow at cap. Creating block, retaining it with Fortress and losing HP voluntarily generate nothing.

- Winged Keep costs 2 Resolve. Gain 5 block now. Apply normal block bonuses once.
- Lion’s Answer costs 4 Resolve. Deal 12 base damage to one target.

Example: absorb 5 from the guard and 4 from the archer. Start the next turn with 3 Resolve. Take the block now or wait for one more point.

## Wizard · Spellweaving

**Player hint** · Play two different schools to weave a spell. Your first school stays with you between turns.

The first Wizard card primes its school. Another of the same school keeps it primed. A different school completes the pair in either order. Hold one finished spell until cast. Later cards cannot replace it. Clear both schools on casting and allow a new pair to start next turn. Basic and shared cards neither prime nor interrupt. Read school IDs from the base card, including upgrades.

- Sunfire · fire + arcane. Apply 3 burn to one enemy.
- Moonice · arcane + frost. Gain 4 block and apply 2 frost to one enemy.
- Twin Serpents · fire + frost. Deal 5 base damage and apply 1 frost to the same enemy if it survives.

Example: Kindle, Guard, then Star Veil prepares Sunfire with the unchanged starter deck. A second Kindle from Echo cannot complete the pair. Show the primed school beside compatible cards and preview the result before play.

## Thief · Combo

**Player hint** · Spend early for a card or defense, or play five cards for a piercing strike.

Count manual card plays this turn up to 5, including zero-cost cards and Thrown Knives. A finisher consumes the entire chain and ends Combo building for that turn. Unspent Combo expires at turn end. Keep the existing played counter for Sleight of Hand, Juggler’s Ring and Grand Finale independent.

- Picklock at 2 or more. Draw 1. Disable when the hand is full or both piles are empty.
- Slip Away at 3 or more. Gain 6 block.
- Falcon’s Fall at 5. Deal 10 base damage with Pierce.

Example: two Stilettos unlock Picklock. Playing Sidestep instead unlocks Slip Away. Spending Combo never resets Sleight of Hand.

## Shared rules and acceptance tests

- One active use per player turn at zero energy. Abilities are separate from cards. They cannot trigger or consume Echo, Mirror, Sleight, powers, attack counters, draw or discard triggers except for the explicit draw. No automatic draws or extra hand slots. Count each hand play once after successful resolution. Exclude Last Laugh, Sly discards and copies from resource building. Keep Last Laugh’s existing behavior.
- Apply attack bonuses once to damaging actions using the normal hit path. Respect Guard Post protection and armor except for Falcon’s Fall. Follow existing card targeting for status-only effects. Reuse status and victory hooks. A lethal ability grants one reward. Show the actual target, damage after armor, and updated enemy intent. Lock during resolution and prevent double spending.
- Reset all resources on fight start, including a restored fight. No changes to saved decks or encounter choices. Include both sheets in build.py. Preserve the three new boss fights, both group elites, offline export and old saves.
- Test the examples above, partial blocks across turns, capped Resolve, all six school orders, full hand, upgraded cards, passive triggers, the Jester wager, protected targets, killing the Rat King and switching targets. Check keyboard, reduced motion, and a 375 px phone viewport with three foes. Show the control without covering the hand, damage preview or End Turn.
- Open a PR with one in-game screenshot per hero, results and balance notes. Keep the third act separate. Leave merging and deployment for review.
