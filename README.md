# Gutenberg’s Fable

Open index.html in a browser. No server, account, or installation required. Choose Begin a tale on the title screen to select a hero. The run saves in the browser after every stop, so Continue the tale on the title screen picks it up again. A fight in progress restarts from its first turn.

A run crosses two acts of eight days each. Act I, the King’s Road, ends with Redwing, Queen of the Eyrie. Act II, the Crown Road, has older, meaner versions of the same beasts and ends with the Crown Eater. Between acts you recover half your missing HP.

Choose a gold-rimmed stop at the bottom and travel upward. Each row has three lanes until the boss. Straight roads preserve access to each lane, and random diagonal forks let you change course. Sites shuffle within each row. Day four always grants a relic.

- Duels pay gold and a card draft. Elites also guard relics. Bosses pay a relic and a draft of rare cards.
- Scribes offer a free draft. Abbey monks heal 14 HP, erase a card, or illuminate one.
- Merchants sell cards, relics and one erasure for gold. One card is always on sale.
- Wayside stops hold short stories with choices. Each one appears at most once per run.
- At a vault, choose a run-long relic. Open Relics during combat to review your bonuses.
- Play cards using energy. Block expires each turn. Burn triggers before the enemy attacks and then decays by one. The Holy Grail leaves the deck for the rest of the fight after use.

The card book on the title and hero screens lists every card by hero and strategy with its strategy relics, the shared Bestiary cards, the keywords, all relics and the ascension levels.

## Fights with more than one enemy

The Guard Post on the King’s Road puts a Pavise Guard and a Yew Archer in one duel. Single-enemy fights work exactly as before: tap a card and it plays.

- **Targeting.** Each enemy is a button. Tap one, or Tab to it and press Enter, to aim at it. The arrow keys move the target between living enemies. Switching costs nothing. When the target falls, the next living enemy is selected. Self cards ignore the target.
- **Protect.** While the guard’s pavise is raised, single-target attacks aimed at his allies strike him instead. He lowers it to bash and raises it again on alternate turns. A guard with no living ally gains 6 armor when he raises it.
- **Pierce** attacks (Sun Lance, Arcane Bolt, Deadly Aim, Quarrel) ignore armor and a raised pavise. **Cleave** attacks (Meteor, Caltrops, Tusk Rush) hit every enemy.
- **Enemy phase.** Enemies act left to right, numbered on their intent seals. Burn ticks on each enemy just before it acts, and an enemy burned to 0 skips its action. Your block covers the whole enemy phase. Burn, frost, Mark and armor belong to each enemy. The line under the arena shows the total incoming damage after frost and your block.
- **When the target falls mid-card.** Remaining hits of a repeated attack (Flurry of Blows, Death Blossom) move to the next living enemy. A second play from Echo or the Mirror of Echoes resolves against the next living enemy. A Thrown Knife is an ordinary card: it hits whoever is targeted when it is played. Effects that aren’t attacks (Cutpurse, Thousand Cuts, Bleeding Heart, Sleight of Hand on a non-attack) hit the current target. Start-of-turn and start-of-fight effects (Permafrost, Hunter’s Eye, Winter Crown, Hunter’s Horn, Pilgrim’s Lamp) apply to every enemy.
- Gold and the card draft are awarded once, after the last enemy falls.

## Hero strategies

Every hero starts with Strikes and Guards and drafts their own cards, plus six shared Bestiary cards (Quarrel, Tusk Rush, Pike Guard, Shell Keep, Tithe and Red Dive) that any hero can take. Each hero has three strategies. Every strategy has its own mechanic, a payoff card that scales with it and two relics that push it further. Some cards link two strategies.

- Knight. **Bulwark**: Fortress keeps block between turns, Hold the Line doubles it, Shield Slam hits for it. **Valor**: War Banner, Crusader's Vow and Gauntlet Blow build Valor, which multi-hit cards like Flurry of Blows multiply. **Martyrdom**: Penance and Hair Shirt trade HP for energy and cards, Crimson Crusade grows with HP lost, and Blood Vow turns every HP loss into Valor.
- Wizard. **Pyromancy**: Fire Sigil and Comet stack burn, Fan the Flames doubles it, Everburn stops it fading, Pyre hits for twice the burn. **Arcana**: Arcane Bolt, Mana Surge and Mana Font bank energy for Meteor, and Echo plays the next card twice. **Hoarfrost**: Frost Bolt, Blizzard and Permafrost blunt enemy attacks, Ice Wall turns frost into block, Shatter cashes it in.
- Thief. **Blades**: Blade Fan adds free Thrown Knives, which feed Sleight of Hand, Thousand Cuts and Grand Finale. **Shadow**: Sly cards like Caltrops and Hidden Cache fire when discarded, Tumble and Calculated Gamble discard on purpose, Cutpurse deals damage on every discard. **The Mark**: Mark adds damage to every hit, so Death Blossom's six hits and thrown knives scale with it.

## Rarity and illumination

Cards are Common, Uncommon or Rare. Duels lean toward commons, elites toward uncommons, and bosses offer only rares. Every card has an illuminated version, shown with a + and a green name, that improves its numbers or lowers its cost. Abbeys, the Old Illuminator and the Wayside Shrine illuminate cards.

## Ascension

Win a run to open the next ascension level for that hero, up to 10. Each level adds one rule on top of every level below it: tougher elites and bosses, harder-hitting duel foes, smaller heals, less gold, higher prices and no rest between acts. Pick the level under the hero on the hero screen.

## Code

Cards live in the `cards` table in game.js. Each entry lists the owner hero, strategy, rarity, rules text, an effect function and its illuminated version. Relics are in `relics`, beasts in `beasts`, the two acts in `acts`, wayside stories in `events` and ascension rules in `ascensions`. Powers and "once per fight" cards leave the deck for the rest of the fight.

The card and relic illustrations use row-major CSS sprite sheets. The original cards use folios. The six enemy-inspired draft cards follow the order of marginalia.webp in the marginalia array. Stiletto uses its own illustration. Keep relic order aligned with assets/relics.webp. Second-act beasts reuse first-act art with a darker CSS treatment, and the Act II map has a dusk tint. Open the Bestiary from the title or map to see both acts. The map assigns enemies once per run. Combat effects respect the device reduced motion setting.

## Card art

Use one legible action per miniature. Keep the flat profile, sparse brown pen lines and muted pigment of the manuscript drawings. Reserve lettering, energy costs and effects for HTML. Check grips, limbs, figure silhouettes and sheet edges at phone size before committing a new card. Run `python build.py` from this directory to export the standalone game one directory up. It also embeds the expansion images the game uses (the Guard Post fighters and combat.webp icons).

The 36 strategy cards use six sheets, assets/strategies1.webp to strategies6.webp, each 1536 × 1024 with a 3 × 2 grid read left to right, the same layout as marginalia.webp. The `plates` array in game.js lists which card sits in each cell. Replace a sheet with a new painting in the same layout to restyle its six cards without touching the code.

The 18 strategy relics use regalia1.webp and regalia2.webp in table order, nine per sheet. The three squares in wayside.webp illustrate Merchant, Wayside and Thrown Knife. All six strategy sheets and these additional images were newly illustrated with OpenAI image generation using marginalia.webp as the style reference.
