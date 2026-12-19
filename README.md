# Gutenberg’s Fable

Open index.html in a browser. No server, account, or installation required. Choose Begin a tale on the title screen to select a hero. A new hero selection rolls a new eight-day map. Refreshing resets the run.

Choose a gold-rimmed stop at the bottom and travel upward to the Crown Eater. Each row has three lanes until the boss. Straight roads preserve access to each lane, and random diagonal forks let you change course. Sites shuffle within each row. Day four always grants a relic.

- Duel a wolf, bowman, boar or goose to draft cards. Elites also guard relics.
- Scribes offer a free draft. Abbey monks heal 14 HP or erase a card.
- At a vault, choose a run-long relic. Open Relics during combat to review your bonuses.
- Play cards using energy. Block expires each turn. Burn triggers before the enemy attacks and then decays by one. The Holy Grail leaves the deck for the rest of the fight after use.

The index on the hero screen previews all 22 cards and 9 relics. The first three relics are class-specific. All other relics are available to every hero.

Game rules and map generation live in game.js. The card and relic illustrations use row-major CSS sprite sheets. The original cards use folios. The six enemy-inspired draft cards follow the order of marginalia.webp in the marginalia array. Stiletto uses its own illustration. Keep relic order aligned with assets/relics.webp. Open the Bestiary from the title or map to inspect four regular foes, four elites and the Crown Eater. The map assigns enemies once per run. Combat effects respect the device reduced motion setting.

## Card art

Use one legible action per miniature. Keep the flat profile, sparse brown pen lines and muted pigment of the manuscript drawings. Reserve lettering, energy costs and effects for HTML. Check grips, limbs, figure silhouettes and sheet edges at phone size before committing a new card. Run `python build.py` from this directory to export the standalone game one directory up.
