# Gutenberg’s Fable

Open index.html in a browser. No server, account, or installation required. Choose Begin a tale on the title screen to select a hero. A new hero selection rolls a new eight-day map. Refreshing resets the run.

Choose a gold-rimmed stop at the bottom and travel upward to the Crown Eater. Each row has three lanes until the boss. Straight roads preserve access to each lane, and random diagonal forks let you change course. Sites shuffle within each row. Day four always grants a relic.

- Duel a wolf, bowman, boar or goose to draft cards. Elites also guard relics.
- Scribes offer a free draft. Abbey monks heal 14 HP or erase a card.
- At a vault, choose a run-long relic. Open Relics during combat to review your bonuses.
- Play cards using energy. Block expires each turn. Burn triggers before the enemy attacks and then decays by one. The Holy Grail leaves the deck for the rest of the fight after use.

The card book on the title and hero screens lists every card by hero and strategy, the shared Bestiary cards, the keywords and all 9 relics. The first three relics are class-specific. All other relics are available to every hero.

## Hero strategies

Every hero starts with Strikes and Guards and drafts their own cards, plus six shared Bestiary cards (Quarrel, Tusk Rush, Pike Guard, Shell Keep, Tithe and Red Dive) that any hero can take. Each hero has three strategies. Every strategy has its own mechanic and a payoff card that scales with it, and some cards link two strategies.

- Knight. **Bulwark**: Fortress keeps block between turns, Hold the Line doubles it, Shield Slam hits for it. **Valor**: War Banner, Crusader's Vow and Gauntlet Blow build Valor, which multi-hit cards like Flurry of Blows multiply. **Martyrdom**: Penance and Hair Shirt trade HP for energy and cards, Crimson Crusade grows with HP lost, and Blood Vow turns every HP loss into Valor.
- Wizard. **Pyromancy**: Fire Sigil and Comet stack burn, Fan the Flames doubles it, Everburn stops it fading, Pyre hits for twice the burn. **Arcana**: Arcane Bolt, Mana Surge and Mana Font bank energy for Meteor, and Echo plays the next card twice. **Hoarfrost**: Frost Bolt, Blizzard and Permafrost blunt enemy attacks, Ice Wall turns frost into block, Shatter cashes it in.
- Thief. **Blades**: Blade Fan adds free Thrown Knives, which feed Sleight of Hand, Thousand Cuts and Grand Finale. **Shadow**: Sly cards like Caltrops and Hidden Cache fire when discarded, Tumble and Calculated Gamble discard on purpose, Cutpurse deals damage on every discard. **The Mark**: Mark adds damage to every hit, so Death Blossom's six hits and thrown knives scale with it.

Cards live in the `cards` table in game.js. Each entry lists the owner hero, its strategy, rules text and an effect function. Powers and "once per fight" cards leave the deck for the rest of the fight.

Game rules and map generation live in game.js. The card and relic illustrations use row-major CSS sprite sheets. The original cards use folios. The six enemy-inspired draft cards follow the order of marginalia.webp in the marginalia array. Stiletto uses its own illustration. Keep relic order aligned with assets/relics.webp. Open the Bestiary from the title or map to inspect four regular foes, four elites and the Crown Eater. The map assigns enemies once per run. Combat effects respect the device reduced motion setting.

## Card art

Use one legible action per miniature. Keep the flat profile, sparse brown pen lines and muted pigment of the manuscript drawings. Reserve lettering, energy costs and effects for HTML. Check grips, limbs, figure silhouettes and sheet edges at phone size before committing a new card. Run `python build.py` from this directory to export the standalone game one directory up.

Cards without a miniature show an illuminated initial in their hero's colour. These still need art: Shield Slam, Hold the Line, Fortress, War Banner, Crusader's Vow, Gauntlet Blow, Flurry of Blows, Penance, Hair Shirt, Crimson Crusade, Blood Vow, Fan the Flames, Pyre, Everburn, Mana Surge, Mana Font, Echo, Arcane Bolt, Meteor, Frost Bolt, Ice Wall, Blizzard, Shatter, Permafrost, Blade Fan, Thousand Cuts, Grand Finale, Calculated Gamble, Tumble, Caltrops, Hidden Cache, Cutpurse, Mark for Death, Deadly Aim, Death Blossom and Hunter's Eye. Thrown Knife reuses the Stiletto miniature. Add a new miniature by giving its card ID a position in `folios`.
