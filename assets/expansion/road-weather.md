# Weather on the Road

Programming handoff for Claude Code. These are proposed playtest rules. Keep the existing encounter pools, rewards, unlocks and saves. Use the supplied illustrations throughout.

## Where the road leads

Choose once in `fight()`. Check the Author first, then the Tournament and Hunt using the same alternate-route conditions as `foeId()`, then fall back to the act. An offered route that the player declined must never change the scene.

| Encounter | Arena | Weather | Proposed rule on turn 3 |
| --- | --- | --- | --- |
| Act I | King's Road | Drifting leaves | **Briars** · The first Attack cuts a way through. Otherwise lose up to 2 Block at End Turn. |
| Tournament | The Lists | Streamers | **Broken Lance** · Play two Attacks to gain 4 Block at End Turn. |
| Act II | Crown Road | Rising embers | **Hot Coals** · End with 1 or more Energy or lose up to 4 Block. Energy stays available for Lodestone. |
| Wild Hunt | Moon Wood | Flurries | **Whiteout** · Play at most two cards to gain 5 Block at End Turn. |
| Act III | Scriptorium | Falling ink | **Ink Spill** · The fourth card costs 1 extra Energy. Show its price before play. |
| The Author | Star Vault | Floating feathers | **Eclipse** · Play exactly three cards to gain 6 Block at End Turn. |

### The King's Road and the Lists

![King's Road](arena-orchard.webp)
![The Lists](arena-lists.webp)

### The Crown Road and the Wild Hunt

![Crown Road](arena-crown.webp)
![Moon Wood](arena-hunt.webp)

### The Last Scriptorium and the Author

![Scriptorium](arena-scriptorium.webp)
![Star Vault](arena-author.webp)

## Reading the weather

Show the scene in every fight. Leave Act I day one free of rules. In other fights, show a small illustrated forecast beside the turn number from turn 1. Include the trigger turn, action and exact consequence in visible text. On turn 3 update a live preview, e.g. “Whiteout · 2 cards played · End now for +5 Block”. Show projected Block separately. Retire the forecast after this turn. Never cover foe intents or Redaction.

Use the existing played and attacks counters. A committed card counts once, including tokens. Repeated effects, free hero abilities and discard triggers do not count. Resolve Block changes once when End Turn locks, before discards and enemy actions. Clamp at zero. No direct HP loss. Ink Spill alone acts during play. Calculate the surcharge from the current number played and use the same effective cost for display, affordability, payment and playability checks. Never change the card definition. Keep Redaction timing intact.

Use the turn number as the clock. A fresh bout starts at turn 1. No random rolls, timers or new save fields. If combat ends early, skip any pending effect.

## Art and motion

| Forecast emblems | Transparent weather sprites |
| --- | --- |
| ![Emblems](road-signs.webp) | ![Weather](road-motes.webp) |

Both sheets use three columns and two rows, in table order across each row. Use 300% × 200% background size with horizontal positions 0%, 50%, 100% and vertical positions 0%, 100%.

- Replace the keep layer inside the arena only. Use bottom-center cover and a light parchment wash behind the units. Keep the old fallback. Check narrow crops with three foes.
- Place an aria-hidden layer behind fighters with pointer events disabled. Use four to eight staggered sprites. Let leaves sway down, ribbons trail sideways, embers rise and fade, snow drift diagonally, ink drop vertically and feathers rock slowly. Keep the middle clear. Pause in hidden tabs and disable motion for reduced motion. Do not restart weather after each card or attach it to the attack cleanup routine.
- Include all eight WebPs in the CSS replacement list in `build.py` if using CSS URLs. Verify both source and standalone builds offline.

## Review before merging

Show phone and desktop screenshots. Test each scene, declined forks, consecutive bouts, a three-foe encounter, a turn 2 win and a turn 4 expiry. Exercise both outcomes for every rule, including a zero-cost fourth card with zero Energy, Echo, Mirror, retained Block, Lodestone and Redaction. Check all six heroes after #24. Confirm no change to the game state with motion disabled.
