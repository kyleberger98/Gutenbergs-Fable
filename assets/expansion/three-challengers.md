# Three challengers

Claude Code handoff after PR #7. Art is ready. Mechanics and numbers below are proposed for playtesting.

![Three bosses, their map emblems and combat tells](three-challengers.webp)

## Art key

Use assets/expansion/three-challengers.webp as nine square 384 px tiles. Set background size to 300% on both axes. Use the existing transparent WebPs in the same folder for fighters. Keep the map emblems square with room around their edges. Give each intent a short name and a numerical consequence, including for screen readers.

| Fighter | Map at 0% X | 50% X | 100% X |
| --- | --- | --- | --- |
| black-knight.webp · 0% Y | Plumed helm | Raven Guard | Open Steel |
| false-saint.webp · 50% Y | Broken Halo Abbey | Poisoned Grace | Thornheart |
| court-jester.webp · 100% Y | Striped pavilion | Fool’s Wager | Last Laugh |

## Pick once and let the player prepare

Roll one boss uniformly when generating each act. Act I has Redwing, Black Knight or Court Jester. Act II has Crown Eater or False Saint. Store the choice on the existing final node. Preserve saved node IDs, including old runs. Display the name, emblem and tactical hint from day one without making the node selectable early. List all five bosses in the bestiary. Keep the current act rewards, recovery, victory and ascension behavior. Replace fixed boss names in help, transitions and ending copy when needed.

## Black Knight · Act I · 90 HP

**Hint** · Break his guard to weaken his next swing.

Alternate Raven Guard and Open Steel. Start each Guard round with 10 armor and telegraph a 6 damage bash. Depleting the armor during that player turn lowers the following Open Steel attack from 22 to 12. Show the change immediately. Unbroken armor expires before Open Steel. Pierce and burn bypass armor and do not count as breaking it. Show the next swing preview separately from current damage. Use existing frost and block calculations once.

## Court Jester · Act I · 82 HP

**Hint** · Spend one energy to turn his prank against him, or block the hit.

Cycle through Toss (8 damage), Fool’s Wager (base 6) and Encore (15). On the Wager round only, add a temporary Last Laugh card after the normal draw. Use the hare illustration. It costs 1 energy, deals 6 damage to the Jester and cancels a +9 attack bonus. Display the full intended 15 until paid, then 6. The diamond marks the intent. Keep the wager visible through discards and redraws without generating extra cards. Reserve room for it. Remove it on use, turn end or victory. No upgrade, duplication, permanent deck entry or reward. Check it with Echo, Sly, free plays and a full hand.

## False Saint · Act II · 118 HP

**Hint** · Save healing for the turn after the serpent’s cup.

Cycle through Procession (13 damage), Poisoned Grace (10) and Judgment (21). On the cup turn only, announce that each HP actually restored to the player adds 2 damage to this turn’s attack, capped at +10 total. Show the thorn heart with the accumulated penalty. A heal at full HP adds zero. Healing still works. Count combat healing from cards and relics, including passive effects after the warning is active. Reset after the attack. Never penalize victory healing, shops, abbeys or between-act recovery. The added damage can be blocked.

## Review checklist

- Extend both build.py asset lists for the three nested fighters and the CSS sheet. Preserve standalone HTML, phone layout, reduced motion and tap or keyboard access. Use existing art only.
- Force each boss in tests. Verify old saves and new saves before a boss, during a fight and between acts. Check names, final rewards, and exactly one ascension unlock on victory.
- Test armor at 1 and 0, Pierce, burn, Last Laugh played or ignored, passive healing, overheal, lethal damage and intent totals after frost and block. Recheck Guard Post, Quiet Crypt and Gutter Court.
- Submit a PR with phone screenshots, test results and balance notes. Leave merging and deployment for review. Reserve the Mad Illuminator and the Author for the next chapter.
