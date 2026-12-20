# Gutenberg’s Fable

Open index.html in a browser. No server, account, or installation required. Choose Begin a tale on the title screen to select a hero. The run saves in the browser after every stop, so Continue the tale on the title screen picks it up again. A fight in progress restarts from its first turn.

A run crosses three acts. Act I, the King’s Road, ends with one of three bosses: Redwing, Queen of the Eyrie, the Black Knight or the Court Jester. Act II, the Crown Road, has older, meaner versions of the same beasts and ends with the Crown Eater or the False Saint. Act III, the Last Scriptorium, is a six-day finale that ends with the Author. Each act rolls its boss once when its map is drawn, and the map shows the boss's emblem, name and a tactical hint from day one. Between acts you recover half your missing HP. Only defeating the Author wins the run and opens the next ascension level.

Choose a gold-rimmed stop at the bottom and travel upward. In Acts I and II each row has three lanes until the boss. Straight roads preserve access to each lane, and random diagonal forks let you change course. Sites shuffle within each row. Day four always grants a relic.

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

Each act picks one boss at random, with equal odds, and stores it on the map's final stop, so saves and reloads keep it. Runs saved before this change keep Redwing and the Crown Eater. The bestiary lists all five, and the Act III fighters under their own act.

- **The Black Knight** (Act I, 90 HP) alternates Raven Guard and Open Steel. Each guard turn starts with 10 armor and a bash for 6. Breaking all of that armor during the guard turn drops his next Open Steel from 22 to 12, and the preview under him changes at once. Armor that is still standing expires before Open Steel. Pierce and burn go around the armor, so they never break it. Damage that empties it does, including Cutpurse and Thousand Cuts.
- **The Court Jester** (Act I, 82 HP) cycles Toss 8, Fool’s Wager 6 and Encore 15. On the wager turn his intent shows 15 (6 plus a 9 bonus), and a Last Laugh card is dealt after your normal draw. The draw leaves room for it. Last Laugh costs 1, deals 6 to the Jester and cancels the bonus, so the intent drops to 6. It stays in your hand through Calculated Gamble and Tumble, never triggers Cutpurse or Smoke Pouch, and isn't doubled by Echo or the Mirror of Echoes; those stay ready for your next card. It vanishes when played, at the end of the turn or on victory, and never reaches your deck, the merchant or a reward.
- **The False Saint** (Act II, 118 HP) cycles Procession 15, Poisoned Grace 11 and Judgment 24. On the cup turn, each HP you actually restore during the fight adds 2 to her Poisoned Grace, up to +10. Healing at full HP adds nothing. The Thornheart cue shows the total, the attack can be blocked, and the penalty resets after she strikes. Healing after a victory, at abbeys, merchants or events, and between acts never counts.

Each boss shows its combat cue from three-challengers.webp beside the intent, with a short name and the number for screen readers. Act rewards and recovery between acts work the same for every Act I and Act II boss.

### Encounter relics

Each elite adds its own relic to the usual elite relic choices while you don't own it. Neither appears in vaults, bosses or the merchant.

- **Passing Bell** (Quiet Crypt): the first time an enemy falls in each fight, gain 5 block. It rings once even when a Cleave kills several enemies, and fleeing rats don't ring it.
- **Crown Key** (Gutter Court): the first purchase from each merchant costs 15 less gold, never below zero. The lower price is shown on every item until something sells, and backing out of a purchase keeps the discount.

### Encounter balance

The numbers in assets/expansion/crypt-court.md were a proposal for playtesting. In simulated fights both elites cost much less HP than the other elites in their act, so they were raised: Bone Cantor 32 to 36 HP with Chant 7 and Toll 10 (from 5 and 9); Risen Levy 18 to 20 HP with a thrust of 8 (from 7); Rat King 55 to 64 HP with Sceptre 13, Bite 9 and Swipe 7 (from 10, 7 and 6). Rats and the 9 HP raise are unchanged. The half-rate damage growth for group fights also makes the Guard Post a little gentler late in Act I.

The False Saint's proposed Procession 13, Poisoned Grace 10 and Judgment 21 made her clearly easier than the Crown Eater in simulation, so she hits for 15, 11 and 24. The Black Knight and Court Jester keep the brief's numbers. The simulated player never plans guard breaks, so the Knight is a little harder for it than Redwing, and should be easier for a person.

## Act III: The Last Scriptorium

After either Act II boss and its rewards, the door at the end of the Crown Road opens onto a staircase. The deck, relics, gold, ascension level and hero carry over.

| Day | Stops |
| --- | --- |
| 1 | Two different Crown Road duels and a merchant |
| 2 | Abbey, vault or a Crown Road elite |
| 3 | The Mad Illuminator, on every road |
| 4 | One of three materials for the final battle |
| 5 | Abbey, merchant or scribe |
| 6 | The Author |

All three lanes merge at the Illuminator and split again into the three materials. The Act III duels and elite fight at the strength the Crown Road ends with. The Illuminator and the Author keep their listed numbers on any day, like the other bosses, and ascension still applies to them.

- **The Mad Illuminator** (105 HP) starts alone and repeats Paint an Imp, Vermilion Stroke 17 and Spatter 11. Each painting adds an Ink Imp (14 HP, bite 6) that acts from the next round. He paints at most three in a fight, with no more than two alive at once. When he can't paint at the start of your turn he shows Spatter instead and keeps it for that turn. The imps dissolve when he falls, and that doesn't count as killing them, so the Passing Bell rings only once. The fight gives one elite reward.
- **Materials.** Day 4 has a stop for each material, and the route list shows all three effects before you choose. The choice is saved on the stop you visit and only applies in the Author's fight, where the hero line shows its state. Gold Leaf gives 12 block on the first turn, after the usual turn setup. Scarlet Ink starts the Author with 6 burn, on top of the Pilgrim's Lamp. Binder's Shears cancel the first Redaction, so no card is marked, but its 8 damage still lands.
- **The Author** (165 HP) repeats Redaction 8, Quill Strike 17 and Full Stop 24. On a Redaction turn the leftmost card in your hand is marked after the draw, with "Play this now or lose it for one turn." The mark follows that one copy as other cards leave the hand. Playing it saves it. Discarding it with Tumble or Calculated Gamble fires its discard effects as usual and leaves nothing to seal. If it's still in your hand at End Turn it is set aside before the discard, so Sly doesn't fire, and it is sealed only if the Author survives to act. A sealed card shows crossed out beside the hand for your next turn and returns to the discard pile before the draw after his following turn. Your hand size doesn't change, illuminated cards come back as themselves, a sealed Thrown Knife simply expires, and your deck is never edited. Leaving the fight clears any sealed card.
- Each set piece opens with its scene from scriptorium-scenes.webp over the fight. Begin, Close or Escape skips it. The door scene opens the chapter, and the escaping hare closes a won run: "The hare takes the quill. For once, the last line is yours."

Runs saved before Act III existed keep their map, and winning their Act II boss now leads to Act III. Ascension unlocks are unchanged.

### Act III balance

The numbers in assets/expansion/scriptorium.md were a proposal for playtesting. In single fights against the simulated player (120 per hero, with 10 to 14 extra cards in the deck), the Mad Illuminator at 80 HP cost 5 to 9 HP, far less than a late Crown Road elite (14 to 25 HP), and the Author at 150 HP played like an Act II boss.

The shipped values: the Illuminator has 105 HP, Vermilion Stroke 17 and Spatter 11, and his imps have 14 HP and bite for 6. The Author has 165 HP, Quill Strike 17 and Full Stop 24, and Redaction stays at 8. With these, the Illuminator costs a little less HP than a late Crown Road elite, since every road has to fight him, and the simulated player beats the Author a few points less often than the Act II bosses.

Over 300 full runs per hero at ascension 0, the simulated player reaches Act III in 49% of Knight runs, 47% of Wizard runs and 56% of Thief runs, and wins 33%, 32% and 35%. About two thirds of the runs that reach Act III finish it, close to the share of runs that get through Act II. Each material saves a few HP against the Author. The simulated player doesn't plan around Redaction, so the warning and Binder's Shears should help a person more than they help it.

## Hero strategies

Every hero starts with Strikes and Guards and drafts their own cards, plus six shared Bestiary cards (Quarrel, Tusk Rush, Pike Guard, Shell Keep, Tithe and Red Dive) that any hero can take. Each hero has three strategies. Every strategy has its own mechanic, a payoff card that scales with it and two relics that push it further. Some cards link two strategies.

- Knight. **Bulwark**: Fortress keeps block between turns, Hold the Line doubles it, Shield Slam hits for it. **Valor**: War Banner, Crusader's Vow and Gauntlet Blow build Valor, which multi-hit cards like Flurry of Blows multiply. **Martyrdom**: Penance and Hair Shirt trade HP for energy and cards, Crimson Crusade grows with HP lost, and Blood Vow turns every HP loss into Valor.
- Wizard. **Pyromancy**: Fire Sigil and Comet stack burn, Fan the Flames doubles it, Everburn stops it fading, Pyre hits for twice the burn. **Arcana**: Arcane Bolt, Mana Surge and Mana Font bank energy for Meteor, and Echo plays the next card twice. **Hoarfrost**: Frost Bolt, Blizzard and Permafrost blunt enemy attacks, Ice Wall turns frost into block, Shatter cashes it in.
- Thief. **Blades**: Blade Fan adds free Thrown Knives, which feed Sleight of Hand, Thousand Cuts and Grand Finale. **Shadow**: Sly cards like Caltrops and Hidden Cache fire when discarded, Tumble and Calculated Gamble discard on purpose, Cutpurse deals damage on every discard. **The Mark**: Mark adds damage to every hit, so Death Blossom's six hits and thrown knives scale with it.

## Hero abilities

Each hero has a combat ability with its own control in a row under the arena, marked with the hero’s emblem. Tap it, or Tab to it and press Enter, to open the choices. Nothing is spent until you pick one, and Cancel or Escape closes the list. Abilities cost no energy, and each hero can use one per turn.

- **Knight: Resolve.** In the enemy phase, after frost, every 4 damage your block absorbs earns 1 Resolve. Up to 3 leftover damage carries to the next enemy phase, shown as Deflect on the control. Resolve caps at 6 and lasts the whole fight. Winged Keep spends 2 Resolve for 4 block. Lion’s Answer spends 5 Resolve to deal 12 damage to one enemy.
- **Wizard: Spellweaving.** A Wizard Fire, Arcane or Frost card primes its school. Another card of the same school keeps it primed, and a card of a different school weaves a spell. The Wizard holds one spell at a time, and it waits, across turns too, until it is cast. Casting clears the school, and a new pair starts next turn. Strikes, Guards and Bestiary cards neither prime nor interrupt. Sunfire (Fire + Arcane) applies 5 burn. Moonice (Arcane + Frost) gives 6 block and applies 3 frost. Twin Serpents (Fire + Frost) deals 8 damage, then applies 2 frost if the enemy survives. Each Wizard card in the hand shows the school it primes or the spell it would weave.
- **Thief: Combo.** Each card played from the hand adds 1 Combo, up to 5, including 0-cost cards and Thrown Knives. Combo expires at the end of the turn. Picklock (2 Combo) draws a card, Slip Away (3) gives 6 block and Falcon’s Fall (5) deals 10 Pierce damage. Each one spends the whole chain, and Combo stops building for the rest of that turn. Picklock is unavailable with a full hand or when the draw and discard piles are both empty. Sleight of Hand works as before and doesn’t interact with Combo.

Shared rules:

- Abilities aren’t cards. They don’t trigger or use up Echo, the Mirror of Echoes, Sleight of Hand, powers, attack counters, or draw and discard effects, and Bastion Bracer doesn’t add to their block. Picklock’s draw is an ordinary draw. Relics that react to applying burn or frost (Ember Censer, Rime Locket) still apply.
- Last Laugh, Sly discards and copies from Echo or the Mirror of Echoes don’t build Combo or prime a school.
- Ability attacks go through the normal hit once: Valor, Mark and the Fire Opal add to them, and armor and a raised pavise stop them as usual. Falcon’s Fall pierces both. Sunfire and Moonice affect the current target. Each choice shows its target, the damage after armor and the enemy’s new intent before you commit.
- An ability that defeats the last enemy ends the fight with the usual single reward. The control locks while an ability resolves, so a resource can’t be spent twice. Every resource resets when a fight starts, including a fight restored from a save. Abilities never change the deck or the save.

### Ability balance

The numbers in assets/expansion/hero-arts.md were a starting point. A simulated player ran full runs at ascension 0 with the abilities on and off. With the abilities off it won 37% of runs as the Knight, 28% as the Wizard and 42% as the Thief (300 runs each). With the brief’s numbers the Knight rose to 58%, the Wizard to 39% and the Thief to 51% (150 runs each). The Knight earned Resolve fast and fired Lion’s Answer most turns it could, while 3 burn or 4 block was worth less than a card for the Wizard.

The shipped values: the Knight earns 1 Resolve per 4 absorbed (from 3), Winged Keep gives 4 block (from 5) and Lion’s Answer costs 5 Resolve (from 4). Sunfire applies 5 burn (from 3), Moonice gives 6 block and 3 frost (from 4 and 2), and Twin Serpents deals 8 and applies 2 frost (from 5 and 1). The Thief’s numbers are unchanged. With these the simulated player wins 53% as the Knight, 42% as the Wizard and 53% as the Thief (300 runs each), so each ability adds 11 to 16 points. The simulated player never saves a primed school or a Combo chain for a better turn, so a person should get more out of Spellweaving and Combo than it does. All of these numbers live in `artNums` in game.js.

## Rarity and illumination

Cards are Common, Uncommon or Rare. Duels lean toward commons, elites toward uncommons, and bosses offer only rares. Every card has an illuminated version, shown with a + and a green name, that improves its numbers or lowers its cost. Abbeys, the Old Illuminator and the Wayside Shrine illuminate cards.

## Ascension

Win a run to open the next ascension level for that hero, up to 10. Each level adds one rule on top of every level below it: tougher elites and bosses, harder-hitting duel foes, smaller heals, less gold, higher prices and no rest between acts. Pick the level under the hero on the hero screen.

## Code

Cards live in the `cards` table in game.js. Each entry lists the owner hero, strategy, rarity, rules text, an effect function and its illuminated version. Relics are in `relics`, beasts in `beasts`, the two acts in `acts`, wayside stories in `events` and ascension rules in `ascensions`. Powers and "once per fight" cards leave the deck for the rest of the fight.

The card and relic illustrations use row-major CSS sprite sheets. The original cards use folios. The six enemy-inspired draft cards follow the order of marginalia.webp in the marginalia array. Stiletto uses its own illustration. Keep relic order aligned with assets/relics.webp. Second-act beasts reuse first-act art with a darker CSS treatment, and the Act II map has a dusk tint. Open the Bestiary from the title or map to see both acts. The map assigns enemies once per run. Combat effects respect the device reduced motion setting.

## Card art

Use one legible action per miniature. Keep the flat profile, sparse brown pen lines and muted pigment of the manuscript drawings. Reserve lettering, energy costs and effects for HTML. Check grips, limbs, figure silhouettes and sheet edges at phone size before committing a new card. Run `python build.py` from this directory to export the standalone game one directory up. It also embeds the expansion images the game uses: the Guard Post, Crypt, Court and boss fighters, combat.webp, crypt-court.webp, three-challengers.webp, hero-arts.webp (the ability tiles, one row per hero), manuscript.webp (the hero emblems in its top row), and the Act III fighters with scriptorium-map.webp, scriptorium-scenes.webp and scriptorium-icons.webp.

The 36 strategy cards use six sheets, assets/strategies1.webp to strategies6.webp, each 1536 × 1024 with a 3 × 2 grid read left to right, the same layout as marginalia.webp. The `plates` array in game.js lists which card sits in each cell. Replace a sheet with a new painting in the same layout to restyle its six cards without touching the code.

The 18 strategy relics use regalia1.webp and regalia2.webp in table order, nine per sheet. The three squares in wayside.webp illustrate Merchant, Wayside and Thrown Knife. All six strategy sheets and these additional images were newly illustrated with OpenAI image generation using marginalia.webp as the style reference.
