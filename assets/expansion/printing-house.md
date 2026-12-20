# The Printing House

Claude Code handoff after the hero abilities and Act III work. Art is complete. Costs and effects are starting points for playtesting.

> The printer holds up two pages. “Same words,” he says. “Different ending.”

## A choice at the abbey

When manually illuminating one of the eight starting card types, compare the current card, the existing gilded (+) upgrade and the alternate edition below. Keep the existing upgrade name, rules and illustration on the gilded side. Display the alternate name, cost, full effects and new picture on the other side. Confirm the chosen copy once. Back returns to selection without spending the visit. Either edition closes that copy to further illumination. The same rules apply to drafted copies of these types and the Old Illuminator. Other cards retain their current upgrades. Random illuminations keep choosing the existing + version.

| Original | Alternate edition | Energy | Full replacement effect |
| --- | --- | --- | --- |
| Strike | Needlepoint | 1 | Deal 8 damage with Pierce. |
| Guard | Watch Goose | 1 | Gain 5 block and draw 1. |
| Shield Bash | Battering Ram | 1 | Deal 4 damage to every enemy. Gain 3 block once. |
| Rampart | Moving Keep | 1 | Gain 10 block. |
| Kindle | Salamander | 1 | Apply 9 burn. No direct hit. |
| Star Veil | Moon Almanac | 1 | Gain 5 block and draw 2. |
| Stiletto | Bullseye | 0 | Deal 3 damage, then apply 1 Mark to the surviving target. |
| Sidestep | Fox Trot | 0 | Gain 4 block. No draw. |

Retain the original type, school, owner and strategy. No second upgrade. The Wizard can still weave with Salamander and Moon Almanac. Use the existing targeting and armor rules, including for burn-only attacks. Show both paths in the card book.

## A stop on each of the first two roads

Replace the day-five event in Act I and day-six event in Act II with a single Printing House before lane shuffling. Preserve all other stops, existing rolled maps and Act III. Use the wooden press from locations.webp (bottom left). Show both services, exact costs, gold remaining, and a free exit. One confirmed service per visit. This is not a merchant, so Crown Key stays available.

- **Print a copy** costs 65 gold. Add an independent copy of one permanent card with the same edition. The press copies the type but leaves handwritten notes behind. Preview the result before charging. The existing magical pool may still copy a card exactly, including its note, for its existing maximum HP cost.
- **Add marginalia** costs 35 gold. Pick one unannotated permanent card and one of three distinct notes rolled once per stop from the six below. Keep the selection stable on Back and reload. A note belongs to one physical copy for the rest of this run. Illumination preserves it. No stacking or replacement. A card can have both a note and an edition.

Each note fires only on the first manual play of that physical copy per fight. Echo, Mirror, auto-discard, Sly and hero actions never repeat or consume a note. Resolve after the entire play, before victory processing. No effect on defeat. Mark spent notes visibly. The player can inspect the full text in hand and in the deck.

| Note | Effect |
| --- | --- |
| Rose | Deal 3 damage to the original struck enemy if alive. Respect armor. No extra attack triggers. |
| Shell | Gain 4 block. |
| Feather | Draw 1, respecting the hand limit. |
| Dragon | Gain 5 gold, including on a winning play. |
| Moon | Bank 1 energy for the next turn. |
| Grapes | Heal up to 2 HP. Respect the False Saint’s healing penalty. |

**Example.** Illuminate one of two Strikes into Needlepoint. Add Shell to that copy. The other Strike is unchanged. At the next press, copying Needlepoint creates an unannotated Needlepoint. The annotated original grants block only once even if drawn again.

## Art key

Read each sheet left to right, then down. Preserve square tiles. Use the supplied pictures, plain text labels and a separate status indicator. Keep notes off the cost tab and artwork. No emoji or new illustrations.

| File | Grid | Rows in order |
| --- | --- | --- |
| press-cards.webp | 3 × 3 | Needlepoint, Watch Goose, courier hare for the confirmation preview / Battering Ram, Moving Keep, Salamander / Moon Almanac, Bullseye, Fox Trot |
| press-notes.webp | 3 × 2 | Rose, Shell, Feather / Dragon, Moon, Grapes |
| press-scenes.webp | 2 × 2 | Printing House entrance, illumination / duplication, marginalia |

![Printing House scenes](press-scenes.webp)

[Alternate editions](press-cards.webp) · [Margin notes](press-notes.webp)

## Implementation checks

- Extend the current card lookup and base ID helpers. Load plain IDs and old + saves unchanged. Keep per-copy state distinct across hand, draw, discard, shuffle, erasure and the Author’s Redaction. Preserve every owned copy on save and restart. Exclude temporary cards, including Thrown Knife and Last Laugh, from press services.
- Verify double taps, cancel, exact gold, insufficient funds, no eligible cards and reloads before and after confirmation. Apply payment, card change and stop completion together. Do not permit rerolling a visit or claiming a service twice.
- Test the eight alternatives, both manual upgrade entry points, random upgrades, duplicate cards, all six notes, Echo, Sly, lethal damage, multi-target hits and all three hero abilities. Keep current ascension behavior.
- Include all three new sheets and the existing locations sheet in the offline build. Test the comparison at 375 px wide, keyboard navigation, reduced motion and Act III saves. Open a PR with screenshots and test results. Leave merging and deployment for review.
