# Gutenberg’s Fable

Open index.html in a browser. No server, account, or installation required. Choose Begin a tale on the title screen to select a hero. The run saves in the browser after every stop, so Continue the tale on the title screen picks it up again. A fight in progress restarts from its first turn.

A run crosses two acts of eight days each. Act I, the King’s Road, ends with one of three bosses: Redwing, Queen of the Eyrie, the Black Knight or the Court Jester. Act II, the Crown Road, has older, meaner versions of the same beasts and ends with the Crown Eater or the False Saint. Each act rolls its boss once when its map is drawn, and the map shows the boss's emblem, name and a tactical hint from day one. Between acts you recover half your missing HP.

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
- **Locked intents.** Each enemy picks its intent at the start of your turn and keeps it until it acts. Enemies that are summoned or raised during the enemy phase wait until the next round to act, and start with no burn, frost, Mark or armor.
- Enemy fights with more than one enemy grow in damage along the road at half the rate of single enemies, since every enemy adds the growth.

### The Quiet Crypt (Act I elite)

A Risen Levy (20 HP, spear thrust 8) stands in front of a Bone Cantor (36 HP, alternating Chant 7 and Toll 10). When the Levy first falls its skull stays where it stood. It is not a target. At your next turn the Cantor's intent becomes Raise Dead, so you have a full turn to stop it. If the Cantor survives to act, the Levy returns once at 9 HP with fresh statuses and acts from the following round. Killing the Cantor cancels the raise. There is only ever one raise per fight.

### The Gutter Court (Act II elite)

A Gutter Rat (10 HP, bite 4) guards the Rat King (64 HP), who cycles Call the Court, Sceptre 13 and Bite 9. A call shows the herald and brings one more rat, placed in front of the King, at most twice per fight and never past two live rats. When a call can't happen at the start of your turn, the King shows Swipe 7 instead and keeps it for that turn. When the King falls, any surviving rats flee: they leave the fight without counting as kills.

### Bosses

Each act picks one boss at random, with equal odds, and stores it on the map's final stop, so saves and reloads keep it. Runs saved before this change keep Redwing and the Crown Eater. The bestiary lists all five.

- **The Black Knight** (Act I, 90 HP) alternates Raven Guard and Open Steel. Each guard turn starts with 10 armor and a bash for 6. Breaking all of that armor during the guard turn drops his next Open Steel from 22 to 12, and the preview under him changes at once. Armor that is still standing expires before Open Steel. Pierce and burn go around the armor, so they never break it. Damage that empties it does, including Cutpurse and Thousand Cuts.
- **The Court Jester** (Act I, 82 HP) cycles Toss 8, Fool’s Wager 6 and Encore 15. On the wager turn his intent shows 15 (6 plus a 9 bonus), and a Last Laugh card is dealt after your normal draw. The draw leaves room for it. Last Laugh costs 1, deals 6 to the Jester and cancels the bonus, so the intent drops to 6. It stays in your hand through Calculated Gamble and Tumble, never triggers Cutpurse or Smoke Pouch, and isn't doubled by Echo or the Mirror of Echoes; those stay ready for your next card. It vanishes when played, at the end of the turn or on victory, and never reaches your deck, the merchant or a reward.
- **The False Saint** (Act II, 118 HP) cycles Procession 15, Poisoned Grace 11 and Judgment 24. On the cup turn, each HP you actually restore during the fight adds 2 to her Poisoned Grace, up to +10. Healing at full HP adds nothing. The Thornheart cue shows the total, the attack can be blocked, and the penalty resets after she strikes. Healing after a victory, at abbeys, merchants or events, and between acts never counts.

Each boss shows its combat cue from three-challengers.webp beside the intent, with a short name and the number for screen readers. Act rewards, recovery between acts, the ending and ascension unlocks work the same for every boss.

### Encounter relics

Each elite adds its own relic to the usual elite relic choices while you don't own it. Neither appears in vaults, bosses or the merchant.

- **Passing Bell** (Quiet Crypt): the first time an enemy falls in each fight, gain 5 block. It rings once even when a Cleave kills several enemies, and fleeing rats don't ring it.
- **Crown Key** (Gutter Court): the first purchase from each merchant costs 15 less gold, never below zero. The lower price is shown on every item until something sells, and backing out of a purchase keeps the discount.

### Encounter balance

The numbers in assets/expansion/crypt-court.md were a proposal for playtesting. In simulated fights both elites cost much less HP than the other elites in their act, so they were raised: Bone Cantor 32 to 36 HP with Chant 7 and Toll 10 (from 5 and 9); Risen Levy 18 to 20 HP with a thrust of 8 (from 7); Rat King 55 to 64 HP with Sceptre 13, Bite 9 and Swipe 7 (from 10, 7 and 6). Rats and the 9 HP raise are unchanged. The half-rate damage growth for group fights also makes the Guard Post a little gentler late in Act I.

The False Saint's proposed Procession 13, Poisoned Grace 10 and Judgment 21 made her clearly easier than the Crown Eater in simulation, so she hits for 15, 11 and 24. The Black Knight and Court Jester keep the brief's numbers. The simulated player never plans guard breaks, so the Knight is a little harder for it than Redwing, and should be easier for a person.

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

Use one legible action per miniature. Keep the flat profile, sparse brown pen lines and muted pigment of the manuscript drawings. Reserve lettering, energy costs and effects for HTML. Check grips, limbs, figure silhouettes and sheet edges at phone size before committing a new card. Run `python build.py` from this directory to export the standalone game one directory up. It also embeds the expansion images the game uses: the Guard Post, Crypt, Court and boss fighters, combat.webp, crypt-court.webp and three-challengers.webp.

The 36 strategy cards use six sheets, assets/strategies1.webp to strategies6.webp, each 1536 × 1024 with a 3 × 2 grid read left to right, the same layout as marginalia.webp. The `plates` array in game.js lists which card sits in each cell. Replace a sheet with a new painting in the same layout to restyle its six cards without touching the code.

The 18 strategy relics use regalia1.webp and regalia2.webp in table order, nine per sheet. The three squares in wayside.webp illustrate Merchant, Wayside and Thrown Knife. All six strategy sheets and these additional images were newly illustrated with OpenAI image generation using marginalia.webp as the style reference.
