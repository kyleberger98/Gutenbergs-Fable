# The Crown Fair and the Wild Hunt

Claude Code handoff after PR #17. Art is complete. All numbers are for playtesting. Keep the existing Alchemist, Cursed Abbey, Printing House, Burning Library, wagers and Act III.

## Mark the road

On newly generated maps, attach these alternatives after lane shuffling. Show both choices before committing. Selecting a pin opens a preview. After confirming, resolve only the chosen encounter. Keep the original node, links and event ID intact for the ordinary route. No extra days.

- Act I day 2 · Offer the Gambler alongside the event.
- Act I day 5 · Offer the Tournament alongside the duel.
- Act II day 3 · Offer the Ruined Library alongside the event.
- Act II days 4–6 · Show a roaming beast on one stop per day. See the hunt below.

Use the existing locations.webp sheet. Tournament is top right, Gambler center, Ruined Library middle left and Hunt bottom center. Put the small alternate badge beside the ordinary pin, with both names in the route list and keyboard label. Keep the original stops reachable. Leave saved maps without these fields alone.

## Tournament

> The herald calls your name. The hare has already drawn his sword.

Preview three opponents, current HP and total purse. A player can take the purse after either of the first two wins or risk another duel. A defeat ends the run. Each round is a fresh fight with current HP, deck, belt and relics. Refresh combat-only abilities. Apply existing victory healing once per round. No free rest, draft or separate gold between rounds.

| Round | Fighter and sprite | HP | Repeating base intents | Total purse on leaving |
| --- | --- | --- | --- | --- |
| Blue Ribbon | Hare Squire · hare-squire.webp | 22 | Feint 0, Jab 8, Lunge 11 | 25 gold |
| Chequer Shield | Chequer Knight · chequer-knight.webp | 32 | Mace 10, Brace 0 granting 6 armor, Slam 15 | 50 gold and a normal draft |
| Peacock Helm | Peacock Champion · peacock-champion.webp | 44 | Cut 9, Salute 0, Flourish 19 | 75 gold and a rare draft |

Use normal difficulty modifiers once. Preview the next fighter before continuing. Pay only the final purse once. Save the intermission separately so a reload after round two cannot repeat healing or collect two purses. Spending a potion in a completed round persists.

## The Gambler

> The fox turns up a four. “Higher or lower?” he asks. “No second guesses.”

Use in-run gold only. Shuffle the ranks 1 through 9 without replacement. Reveal one starting rank from 3 through 7. Show the remaining ranks and exact higher and lower odds. Pay 15 gold for one prediction or take the original event. At 4, higher wins on five of eight cards and lower on three. A miss loses the stake. A win lets the player collect 24 gold total or risk that pot on one final prediction for 40 gold total. Reveal the new rank and updated odds before the second choice. If it is 1 or 9, settle at 24 automatically. No additional stake. Save the order, stake and payout state. Disable play below 15 gold. No access to the original event after staking.

## The Ruined Library

> Someone has torn out every page but the one you need.

Show three open books. Each offers one fully previewed, unmodified card from its own list, rolled once. Take any one for 4 HP, or keep the original event. Disable payment at 4 HP or less. Keep earned cards available throughout the run with normal upgrades and printing. No new hero trait is granted.

| Book | Card pool |
| --- | --- |
| Red · The Sword | Shield Bash, Riposte, Sun Lance |
| Blue · The Star | Kindle, Star Veil, Frost Bolt |
| Green · The Fox | Stiletto, Sidestep, Deadly Aim |

Keep original class and school tags. Check cards from another hero in combat, the press, the upgrade picker and deck lists. This gives a Knight access to a zero-cost Stiletto without changing the usual draft pool.

## The Wild Hunt

Roll one beast at Act II generation. Pick a day-four stop and follow existing connected edges through day six. Prefer a diagonal when available. Store all three positions and reveal the trail from the start. Highlight its current position and show future tracks dimmed. Advance once per completed map row, never per render, battle turn or reload. Choosing a regular stop lets the beast move on. Winning a hunt clears all later markers. If missed, the beast leaves after day six.

Show the beast, pattern, relic and the ordinary stop being given up. On victory grant the matching unique relic plus 30 gold instead of the original stop or an elite reward. Keep these relics out of other pools. Append stable relic IDs without shifting existing save indices.

| Beast | HP | Repeating intent cycle | Trophy |
| --- | --- | --- | --- |
| Hartboar · hartboar.webp | 68 | Root 0, Charge 24, Gore 12. Deal 15 actual HP damage during Root to reduce the next Charge to 12. Show progress. | Gilt Tusk · Your first attack card each fight gains Pierce for that play. |
| Moon Stag · moon-stag.webp | 62 | Moonrise 0 granting 10 armor, Hoof 13, Moonfall 12 plus remaining armor. Consume remaining armor at Moonfall. | Crescent Antler · Gain 6 block at the start of turn two. |
| Cockatrice · cockatrice.webp | 58 | Glare 6, Talons 12, Crow 18. The first draw from a card during the Glare turn lowers Glare to zero. Show the condition before play. | Eye Feather · The first time a card draws another card each fight, gain 1 energy. |

Use HP damage after armor for Root. Update Moonfall previews as armor changes. Count successful draws from player cards, excluding routine turn draws, potions and hero actions. Apply frost and block once after intent modifiers. Test these effects against Protect, Echo, Cleave and annotated cards.

## Art and review

The six individual transparent fighters are 512 px square and face left. Add them to the nested actor export. Include both sheets and locations.webp in the offline build. Use text labels alongside the illustrations.

![Four stop scenes](fair-scenes.webp)

fair-scenes.webp uses 627 px squares. Top row is Tournament and Gambler. Bottom row is Ruined Library and Wild Hunt.

![Round awards, books and trophies](fair-prizes.webp)

fair-prizes.webp uses 418 px squares. Read each row in the same order as the tables above. Round awards are progress markers, not persistent relics.

Test both choices at each stop, unreachable hunt lanes, repeated clicks, old saves, reload at every commitment, all three heroes and Act III progression. Verify no double payout, forced detour or unintended access to both rewards. Include phone screenshots at 375 px, keyboard checks, offline results and balance notes in a PR. Leave merging and deployment for review.
