# Gutenberg’s Fable · The Unwritten Chapter

Art handoff for Claude Code. This folder contains proposed expansion art only. The live game does not yet load these files.

![Illustration index](Preview.jpg)

## Asset index

All paths are relative to assets/expansion/. The first two rows of the preview are individual transparent 512 × 512 WebP files facing left. Use the exact names below with the .webp extension. Preserve the full frame and align the feet. Scale the rat to about half the height of the guard.

- Bosses · rat-king, black-knight, false-saint, court-jester, mad-illuminator, author
- Enemies · pavise-guard, yew-archer, bone-cantor, risen-levy, rat, ink-imp

Each remaining preview row represents one 1152 × 1152 WebP sheet. Read its nine 384 × 384 square tiles left to right, then top to bottom. Use 300% background size on both axes and 0%, 50%, 100% positions. Keep the parchment intact. Use the text label alongside each icon.

| Sheet | Top row | Middle row | Bottom row |
| --- | --- | --- | --- |
| locations.webp | blacksmith, alchemist, tournament | ruined-library, gambler, cursed-abbey | printing-house, wandering-beast, scriptorium |
| manuscript.webp | resolve, spellweaving, combo | illumination, redaction, marginalia | misprint, duplicate, forbidden-ink |
| combat.webp | target, cleave, pierce | stun, protect, heal | raise-dead, summon, pack-bond |
| chronicle.webp | unlock, achievement, bestiary | daily, history, secret-ending | healing-potion, mana-potion, poison-potion |

## Claude Code brief

Start from current main. Keep the supplied illustrations and existing art. Work in reviewable pull requests. Preserve the existing solo fights, hero decks, saves, two acts and offline export. No emoji or letter placeholders. Use the preview for reference only.

### First pull request · Fight a guard and an archer

- Add a two-enemy encounter on the King’s Road. The Pavise Guard protects the Yew Archer on alternate turns. Show each enemy's intended action, HP, protection and applied effects separately. Give the player a useful choice between breaking the guard and timing a shot at the archer.
- Use stable enemy IDs. Select an enemy by tap or keyboard before playing an attack. Clearly indicate the target, allow switching without spending energy, and select the survivor automatically. Self cards need no targeting. Keep one-tap solo play.
- Resolve enemy actions in a visible order. Only living enemies act. Block belongs to the player for the entire enemy phase. Burn, frost, mark and armor belong to each enemy. Show projected damage after mitigation. Animate toward the correct target.
- Exercise single-target, piercing and cleave attacks. Decide and document how repeated hits, Echo and Thrown Knife work if the original target dies. Award loot once after the last enemy falls.
- Update build.py to embed the nested images used by the game. Verify both index.html and the generated offline file. Test a narrow phone screen, keyboard controls, reduced motion, old saves, a reload during battle, lethal burn, both kill orders and each hero. Include screenshots and test results. Stop for review before expanding the encounter pool.

### Follow-up proposals

1. Add Bone Cantor with Risen Levy, limited resurrection, and a Rat King with capped summons. Give the Black Knight alternating stances, the False Saint a telegraphed healing penalty and the Court Jester temporary trick cards. Reuse the existing Crown Eater for phase changes. The Mad Illuminator paints Ink Imps. The Author threatens to redact a card for one turn in the final Scriptorium.
2. Use the first manuscript row for Knight Resolve from blocking, Wizard Spellweaving from mixing schools and Thief Combo from consecutive plays. Preview each payoff. Use the remaining rows for branching upgrades, canceling intent, permanent notes, risky misprints, duplication and paying health for ink.
3. Offer the new map stops as optional routes with visible costs and an exit. Give the alchemist three potions. Keep the existing map and save format compatible. Use the chronicle emblems for unlocks, achievements, the bestiary, a daily challenge, history and the secret ending.
4. Review balance, mobile layout and accessibility after each stage. No deployment or merging without review.

