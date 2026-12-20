# The Bell and the Crown

Claude Code handoff for the second group encounter update after PR #5. The illustrations are ready. The following gameplay is proposed for playtesting.

![Crypt and court art](crypt-court.webp)

## Art key

Use assets/expansion/crypt-court.webp as six 512 px squares. Background size is 300% by 200%. Keep captions in HTML. Show the first column on map nodes, route choices and bestiary listings, the second in battle, and the third on the reward screen and in the relic list.

| Row | Map · 0% | Battle · 50% | Relic · 100% |
| --- | --- | --- | --- |
| Top · 0% | The Quiet Crypt | Fallen Levy | Passing Bell |
| Bottom · 100% | The Gutter Court | Call the Court | Crown Key |

Use the four existing transparent sprites in this directory. Keep the fallen skull out of the target order and the herald out of the enemy roster.

## The Quiet Crypt

An Act I elite. The Bone Cantor (bone-cantor.webp, 32 HP) opens with a Risen Levy (risen-levy.webp, 18 HP). The Levy hits for 7. The Cantor alternates a 5 damage chant with a 9 damage toll. The player can rush the Cantor or knock down the cheaper attacker to buy a turn.

When the Levy first dies, show the skull where it stood. At the next player turn, replace the living Cantor’s intent with Raise Dead and show the existing combat sheet’s resurrection icon. The player has a full turn to stop it. If the Cantor survives its action, return the Levy once at 9 HP with fresh statuses. It acts from the following round. Killing the Cantor cancels resurrection. With both dead, finish immediately.

Passing Bell · The first time an enemy falls each fight, gain 5 block. Trigger once even if a cleave kills several enemies.

## The Gutter Court

An Act II elite. The Rat King (rat-king.webp, 55 HP) and a single rat (rat.webp, 10 HP) share the arena. Rats bite for 4. The King cycles through Call the Court, a 10 damage sceptre strike and a 7 damage bite. On a call, show the trumpeter and summon one rat. Allow two summons per fight and at most two live rats. When capped, show a 6 damage attack instead at intent selection. Lock the displayed intent for that turn. A new rat waits until the following round. Surviving rats flee when the King falls. Flight grants no kill effects.

Crown Key · The first purchase from each merchant costs 15 less gold, down to zero. Show the final price before purchase and consume the discount only after a successful sale.

## Integration and review

- Extend the existing groups and acts tables. Keep Redwing, the Crown Eater, the Guard Post and solo fights available. Add one encounter-specific relic to the usual elite choice panel if unowned. Preserve the skip option and existing relic IDs.
- Keep stable IDs, fresh summon status, correct target fallback and visible attack order. Never replace a defeated target halfway through an attack with a newly raised enemy. Recalculate incoming damage using the current burn, frost and block rules.
- Extend both build.py allowlists for the four fighters and the new CSS sheet. Keep the offline build, old saves, reduced motion and keyboard navigation working.
- Test death by burn before a raise, simultaneous kills, a second Levy death, a full rat line, killing the King mid-combo, and one reward per fight. Check narrow phones with all three foes. Test the relics, reloads, each hero and the original Guard Post. Include screenshots and results in a PR. Leave merging and deployment for review.

Next art and encounter brief after this pair · Black Knight, False Saint and Court Jester.
