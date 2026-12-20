# The Book of Deeds

Claude Code handoff after the Crown Fair and Wild Hunt in PR #19. Art is ready. These are proposed progression rules. Keep progression cosmetic and separate from run difficulty.

> The owl keeps every tale, even the ones that ended badly.

## A record that survives the run

Add a Book of Deeds entry to the title screen and a read-only shortcut on the map. Show earned seals out of nine, outfits unlocked out of six and the next milestone for each hero. Include links to the wardrobe and bestiary. After victory or defeat, show newly earned seals and one reachable next goal. Do not interrupt combat with a modal. If nothing is new, skip the reward panel.

Give each hero two outfits. Clear Act I as that hero to unlock the first immediately, even if the run ends in Act II. Defeat the Author with that hero to unlock the second. A prior unlocked ascension of at least 1 is evidence of a win. Grant both outfits and both associated seals for that hero on migration. Do not infer encounter counts, dates, or which bosses the player fought.

## Wardrobe

| Hero | Act I | Victory |
| --- | --- | --- |
| Knight | Swan Guard · knight-swan.webp | Lion Regent · knight-lion.webp |
| Wizard | Grove Keeper · wizard-grove.webp | Sun Reader · wizard-sun.webp |
| Thief | Fox of the Fens · thief-fox.webp | Raven of Midnight · thief-raven.webp |

![Swan Guard](knight-swan.webp) ![Grove Keeper](wizard-grove.webp) ![Fox of the Fens](thief-fox.webp)

![Lion Regent](knight-lion.webp) ![Sun Reader](wizard-sun.webp) ![Raven of Midnight](thief-raven.webp)

Preview all three looks per hero, including the original. Show the exact unlock condition on locked looks. Keep outfit controls separate from starting a run. Equip only on explicit selection. Remember a preference per hero and snapshot it at run start so Continue keeps its look. Fall back to the original on older saves or invalid IDs. Use the same selected image in hero selection, combat and the run result. All six fighters are transparent 512 px squares facing right. Preserve proportions and foot position. Do not change hero IDs, names, animations, card ownership, traits or stats.

## Nine achievement seals

![Achievement seals](honours.webp)

Read honours.webp as three rows of 418 px squares with 0%, 50% and 100% positions on both axes. Use a muted seal with text for locked entries. Show the actual condition and current progress. Cosmetic rewards only.

| Row | Left | Middle | Right |
| --- | --- | --- | --- |
| 1 | Swan Guard | Grove Keeper | Fox of the Fens |
| 2 | Lion Regent | Sun Reader | Raven of Midnight |
| 3 | Field Scholar | Master of the Hunt | Three Crowns |

The first six follow wardrobe milestones. Field Scholar requires 10 distinct bestiary sightings. Master of the Hunt requires wins against Hartboar, Moon Stag and Cockatrice across runs. Three Crowns requires a win with each hero, including migrated wins. Show which beasts or heroes remain. Do not gate any current gameplay behind these seals.

## Collectible bestiary

Keep the existing complete tactical guide, including map boss previews. Add a collection view with All, Unseen, Seen and Defeated filters. Each entry has one highest state. The sightings total includes defeated species. Show the existing portrait, name, act, tell and a short field note when defeated. Examples:

- Risen Levy · “The second time he fell, the bell kept quiet.”
- Ink Imp · “Somewhere, a brush is missing a bristle.”
- The Author · “The last page was blank when we found it.”

Use stable enemy IDs. Count unique reachable fighters, including elder variants, summons, tournament challengers, beasts and Act III. Group labels, map stops, repeated appearances and shared artwork do not create extra records. A creature is seen only when present in a fight, including mid-fight summons. Browsing or previewing never counts.

Use actual damage deaths for defeat credit. Include burn, hero abilities, potions and cleave. Fleeing rats and dissolving imps remain seen. A revived Levy can only earn one seal of defeat. Record valid sightings and defeats even in a lost run. Replaying a fight after reload cannot increase a distinct-ID total. Preserve existing Passing Bell, resurrection and retreat logic.

## Scenes and persistence

![Book of Deeds scenes](chronicle-scenes.webp)

Use chronicle-scenes.webp as four 627 px squares. Top left is the tracking hare for an empty collection. Top right is the owl for the bestiary. Bottom left is the mouse for new honours. Bottom right is the fox for the wardrobe. Use one vignette at a time. Include both sheets and the six nested heroes in build.py.

Use a separate versioned local profile, independent of the active run and ascension keys. Store sets of IDs, earned milestones and equipped choices. Keep writes idempotent. Award milestones at confirmed fight outcomes before a reward screen or save clear. Never remove earned items on abandonment, death or lower-difficulty replay. Old saves, malformed profile data and unavailable storage must not block play. Keep session progress in memory when storage fails and explain that it will not persist. Label progress as local to this browser. No accounts, external services or automatic data deletion.

## Review

- Test fresh and veteran profiles, all six unlocks, partial wins, all three legacy ascensions, same-session unlocks, reloads and a pre-update run. Confirm no false grants on title, abandon, boss preview or a loss to the Author.
- Check a summoned rat that flees, a killed imp, revived Levy, multiple kills, all three hunts and a tournament retirement. Verify exactly nine seals and correct distinct totals.
- Check all nine looks including originals on narrow phones and desktop, keyboard navigation, readable locked labels and reduced motion. Test both the repository build and exported standalone HTML.
- Submit a PR with wardrobe, bestiary and results screenshots plus test outcomes. Leave merge and deployment for review.
