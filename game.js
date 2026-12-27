const main=document.querySelector('main'), modal=document.querySelector('dialog')
const heroes=[
  ['Knight',48,'#923529','Sun Guard','Start each turn with 2 block.','bash','wall',[
    ['bulwark','Bulwark','Stack block, keep it with Fortress, then strike with it.'],
    ['valor','Valor','Build Valor so every hit lands harder.'],
    ['martyr','Martyrdom','Pay in blood for energy, cards and power.']]],
  ['Wizard',48,'#2c4675','Moonfire','Burn deals 2 extra damage each turn it triggers.','ember','veil',[
    ['fire','Pyromancy','Pile on burn, then fan and feed the flames.'],
    ['arcane','Arcana','Bank energy and echo spells into a Meteor.'],
    ['frost','Hoarfrost','Blunt every attack with frost, then shatter it.']]],
  ['Thief',36,'#345744','Sleight of Hand','Each card after your second deals 4 extra damage.','shiv','dash',[
    ['blades','Blades','Flood the turn with cheap cards and thrown knives.'],
    ['shadow','Shadow','Profit from the cards you never play.'],
    ['mark','The Mark','Mark the target so every hit bites deeper.']]],
  // The Travelling Company. Each has one strategy, named for their ability.
  ['Plague Doctor',48,'#3b4652','Beak Brooch','Begin each fight with 2 Doses.','drop','mask',[
    ['bag','The Black Bag','Bank Doses between turns, then spend them on a Poultice or a Black Draught.']]],
  ['Bard',48,'#a4531f','Pocket Lute','Begin each fight with 2 Beats.','trumpet','harp',[
    ['phrase','Call and Response','Switch between attacks and skills to earn Beats, then spend them on a Refrain or a Finale.']]],
  ['Beastmaster',50,'#6e4d24','Amber Paw','The first command each fight grants 8 block.','hawk','glove',[
    ['bond','The Wild Bond','Command the Falcon, the Bear or the Wolf each turn, and play the cards that follow them.']]]
]
// Stable picture keys, never derived from display names. Paths are relative to assets/.
const heroPics=['knight','wizard','thief','expansion/doctor','expansion/bard','expansion/beastmaster']
// Each beast: name, HP, intents (label, base damage, animation), tip, options.
// Options: art (sprite to show), elder (darker second-act variant), armor (Fortify), drain (Tithe heal cap).
const beasts={
 wolf:['Briar Wolf',44,[['Claw',9,'claw'],['Bite',13,'claw'],['Snap',7,'claw']],'Its bite is strongest on the second turn.'],
 hare:['Hedge Bowman',36,[['Bolt',14,'boltShot'],['Reload',0,'reload'],['Volley',17,'volley']],'Block the first bolt. Strike while he reloads.'],
 boar:['Bramble Boar',52,[['Paw ground',0,'windup'],['Charge',21,'charge'],['Tusk',10,'gore']],'It paws the earth before a heavy charge.'],
 goose:['Pike Goose',42,[['Jab',7,'thrust'],['Thrust',10,'thrust'],['Skewer',17,'thrust']],'Each thrust grows stronger until the third.'],
 axeman:['Crown Axeman',62,[['Axe',14,'axe'],['Hook',9,'axe'],['Cleave',19,'axe']],'His third blow is the one to guard.'],
 snail:['Siege Snail',66,[['Fortify',0,'fortify'],['Boulder',23,'stone'],['Crush',14,'charge']],'Raises 8 armor for the turn after Fortify. Burn passes through.'],
 bishop:['Hollow Bishop',54,[['Tithe',11,'drain'],['Judgment',19,'lightning'],['Tithe',11,'drain']],'Tithe heals him for up to 4 damage that gets past your block.'],
 redwing:['Redwing, Queen of the Eyrie',88,[['Talons',13,'claw'],['Ascend',0,'rise'],['Dive',25,'dive'],['Rake',10,'claw']],'She takes flight before every dive. Hold your strongest defense for the landing.',{art:'griffin'}],
 dragon:['The Crown Eater',120,[['Fire',15,'breath'],['Bite',20,'claw'],['Claw',11,'claw'],['Inferno',25,'breath']],'The fourth attack is a blast of fire.']
}
// Second-act beasts reuse first-act art with a darker treatment and stronger numbers.
function elder(id,base,name,tip,o={}){
 const [,hp,hits]=beasts[base]
 beasts[id]=[name,Math.round(hp*1.25),hits.map(([l,n,m])=>[l,Math.round(n*1.15),m]),tip,{art:(beasts[base][4]||{}).art||base,elder:1,...o}]
}
elder('wolf2','wolf','Dire Wolf','Its bite is strongest on the second turn.')
elder('hare2','hare','Hedge Captain','Block the first bolt. Strike while he reloads.')
elder('boar2','boar','Iron Boar','It paws the earth before a heavy charge.')
elder('goose2','goose','Pike Marshal','Each thrust grows stronger until the third.')
elder('axeman2','axeman','Crown Headsman','His third blow is the one to guard.')
elder('snail2','snail','Bastion Snail','Raises 12 armor for the turn after Fortify. Burn passes through.',{armor:12})
elder('bishop2','bishop','Hollow Archbishop','Tithe heals him for up to 6 damage that gets past your block.',{drain:6})
elder('griffin2','redwing','Eyrie Griffin','It takes flight before diving. Save your strongest defense for the landing.')
beasts.griffin2[1]=78;beasts.griffin2[2]=[['Talons',17,'claw'],['Ascend',0,'rise'],['Dive',29,'dive']]
// The Guard Post: a Pavise Guard who shields a Yew Archer on alternate turns.
beasts.pavise=['Pavise Guard',30,[['Shield bash',9,'bash'],['Raise pavise',0,'protect']],'While his pavise is raised, attacks on his allies strike him instead. He lowers it to bash, then raises it again.',{art:'expansion/pavise-guard',guard:1}]
beasts.archer=['Yew Archer',22,[['Nock',0,'reload'],['Loose',15,'boltShot'],['Pin',7,'boltShot']],'Looses a heavy arrow on its second turn. Time your shot for when the pavise is down.',{art:'expansion/yew-archer'}]
// The Quiet Crypt: a Bone Cantor who can raise its Risen Levy once.
// Numbers were raised from the brief's proposal after simulated play (see the README).
beasts.levy=['Risen Levy',20,[['Spear thrust',8,'thrust']],'Strikes every turn. When it falls, the Cantor tries to raise it once.',{art:'expansion/risen-levy',corpse:1}]
beasts.cantor=['Bone Cantor',36,[['Chant',7,'lightning'],['Toll',10,'stone']],'Alternates a chant and a toll. After the Levy falls it spends a turn on Raise Dead, unless you silence it first.',{art:'expansion/bone-cantor',raiser:1}]
// The Gutter Court: a Rat King who calls up to two more rats. The rats flee when the King falls.
beasts.rat=['Gutter Rat',10,[['Bite',4,'claw']],'Bites every turn. Flees when the King falls.',{art:'expansion/rat',vanish:1,small:1}]
beasts.ratking=['The Rat King',64,[['Call the Court',0,'summon'],['Sceptre',13,'axe'],['Bite',9,'claw']],'Calls a rat to court, strikes with his sceptre, then bites. With two rats at his side or both calls spent he swipes for {swipe} instead.',{art:'expansion/rat-king',king:1,swipe:7,calls:{minion:'rat',live:2,total:2,arrive:' A rat answers the call.',scatter:' The court scatters.'}}]
// Groups put more than one beast in a fight. Members act left to right.
// map: position of the group's illustration in crypt-court.webp, shown on the map, in routes and in the bestiary.
const groups={
 guardpost:{name:'Guard Post',members:['pavise','archer'],tip:'The guard’s pavise is raised. Break the guard, or wait for it to drop and shoot the archer.'},
 crypt:{name:'The Quiet Crypt',members:['levy','cantor'],map:'0% 0%',relic:'bell',tip:'Rush the Cantor, or drop the Levy to buy a turn. If the Levy falls, the Cantor will try to raise it.'},
 court:{name:'The Gutter Court',members:['rat','ratking'],map:'0% 100%',relic:'key',tip:'The King calls his court. Cut down the rats or go straight for the crown: when he falls, they flee.'}
}
// Alternate bosses. tell: row of three-challengers.webp (map emblem, then the two combat cues).
beasts.blackknight=['The Black Knight',90,[['Raven Guard',6,'bash'],['Open Steel',22,'axe']],'Raises his raven shield with 10 armor and bashes for {0}, then swings Open Steel for {1}. Break the armor during the guard turn and the swing drops to {low}.',{art:'expansion/black-knight',knight:1,tell:'0%',hint:'Break his guard to weaken his next swing.'}]
beasts.jester=['The Court Jester',82,[['Toss',8,'knife'],['Fool’s Wager',6,'slash'],['Encore',15,'crosscut']],'Tosses for {0}, wagers {1} with a +9 bonus, then performs an Encore for {2}. On the wager turn you get a Last Laugh card that cancels the bonus.',{art:'expansion/court-jester',jester:1,tell:'100%',hint:'Spend one energy to turn his prank against him, or block the hit.'}]
beasts.saint=['The False Saint',118,[['Procession',15,'stone'],['Poisoned Grace',11,'fire'],['Judgment',24,'lightning']],'Walks in procession for {0}, offers a poisoned cup for {1}, then passes Judgment for {2}. On the cup turn every HP you heal adds 2 to her attack, up to 10.',{art:'expansion/false-saint',saint:1,tell:'50%',hint:'Save healing for the turn after the serpent’s cup.'}]
beasts.redwing[4].hint='Hold your strongest defense for her dive.'
beasts.dragon[4]={hint:'Brace for the Inferno on every fourth turn.'}
// Act III, the Last Scriptorium. icon: map stop in scriptorium-icons.webp. cues: intent label → combat icon.
// set: a set-piece fight that keeps its listed numbers on any day, like a boss.
// The brief proposed Illuminator 80 HP (14, 9), imps 12 HP (5), Author 150 HP (8, 16, 22); these are the playtested values.
// calls: summons (minion, most alive at once, most in all, the intent shown instead when capped, log lines).
beasts.illuminator=['The Mad Illuminator',105,[['Paint an Imp',0,'summon'],['Vermilion Stroke',17,'slash'],['Spatter',11,'ink']],'Paints an Ink Imp, then a Vermilion Stroke for {1} and a Spatter for {2}. Two imps at most at once and three in all; when he can’t paint he spatters instead. The imps dissolve when he falls.',{art:'expansion/mad-illuminator',set:1,icon:'0% 0%',cues:{'Paint an Imp':'50% 0%','Vermilion Stroke':'100% 0%'},calls:{minion:'imp',live:2,total:3,fallback:'Spatter',arrive:' An Ink Imp crawls out of the green.',scatter:' The imps dissolve.'},intro:['100% 0%','The painter lifts his brush. Something small and wet crawls out of the green.'],hint:'Cut down the painter and his imps go with him.'}]
beasts.imp=['Ink Imp',14,[['Bite',6,'claw']],'Bites every turn from the round after it is painted. Dissolves when the Illuminator falls.',{art:'expansion/ink-imp',vanish:1,small:1}]
beasts.author=['The Author',165,[['Redaction',8,'ink'],['Quill Strike',17,'thrust'],['Full Stop',24,'stone']],'Redacts for {0} and marks the leftmost card in your hand: play it that turn or lose it for a turn. Then a Quill Strike for {1} and a Full Stop for {2}.',{art:'expansion/author',author:1,icon:'0% 50%',cues:{'Redaction':'50% 50%','Quill Strike':'100% 50%'},intro:['0% 100%','He leaves a space for your name. The rest of the sentence is dry.'],hint:'On Redaction turns, play the marked card or lose it for a turn.'}]
// The Crown Fair's Tournament: three fresh duels. Each gets the normal duel scaling for its day and ascension, once.
beasts.squire=['Hare Squire',22,[['Feint',0,'windup'],['Jab',8,'thrust'],['Lunge',11,'thrust']],'Feints, jabs, then lunges.',{art:'expansion/hare-squire'}]
beasts.chequer=['Chequer Knight',32,[['Mace',10,'axe'],['Brace',0,'fortify'],['Slam',15,'bash']],'Swings his mace, braces behind 6 armor, then slams.',{art:'expansion/chequer-knight',armor:6}]
beasts.peacock=['Peacock Champion',44,[['Cut',9,'slash'],['Salute',0,'windup'],['Flourish',19,'crosscut']],'Cuts, salutes the crowd, then flourishes.',{art:'expansion/peacock-champion'}]
// The Wild Hunt's three beasts. Each roams Act II days 4 to 6, scales like an elite on its day and gives its own trophy.
beasts.hartboar=['Hartboar',68,[['Root',0,'windup'],['Charge',24,'charge'],['Gore',12,'gore']],'Roots, charges, then gores. Deal 15 damage to its HP while it roots and its next Charge is halved.',{art:'expansion/hartboar',boar:1}]
beasts.moonstag=['Moon Stag',62,[['Moonrise',0,'fortify'],['Hoof',13,'stone'],['Moonfall',12,'lightning']],'Rises behind 10 armor that lasts until Moonfall, kicks, then Moonfall hits for its base plus whatever armor is left.',{art:'expansion/moon-stag',stag:1,armor:10}]
beasts.cockatrice=['Cockatrice',58,[['Glare',6,'lightning'],['Talons',12,'claw'],['Crow',18,'breath']],'Glares, rakes, then crows. On a Glare turn, the first card you play that draws a card blinds it: the Glare drops to 0.',{art:'expansion/cockatrice',cock:1}]
// Each act rolls one boss when its map is made. The choice is stored on the map's final node.
const acts=[
 {name:'The King’s Road',numeral:'I',battle:['wolf','hare','boar','goose','guardpost'],elite:['axeman','snail','bishop','crypt'],bosses:['redwing','blackknight','jester']},
 {name:'The Crown Road',numeral:'II',battle:['wolf2','hare2','boar2','goose2'],elite:['axeman2','snail2','bishop2','griffin2','court'],bosses:['dragon','saint']},
 // Act III reuses Crown Road duels and elites at the strength of the road's end (lift), then the Illuminator on day 3.
 {name:'The Last Scriptorium',numeral:'III',battle:['wolf2','hare2','boar2','goose2'],elite:['axeman2','snail2','bishop2','griffin2','court'],bosses:['author'],midboss:'illuminator',lift:6,
  shown:['illuminator','imp','author'],note:'Crown Road duels and elites guard the first two days.'}
]
const bossOf=(r=road)=>r[r.length-1][0].enemy
const tellTile=(row,col)=>`background-position:${col} ${row}`
const enemies=Object.keys(beasts)
const artOf=id=>groups[id]?artOf(groups[id].members[0]):(beasts[id][4]||{}).art||id
// Fight state: foes is the list of enemies, T the enemy the player is aiming at.
// Each enemy keeps its own HP, burn, frost, Mark and armor. Block belongs to the player.
let foes=[],T=null,fallen=null
const alive=()=>foes.filter(e=>e.hp>0)
// Intents are chosen at the start of each player turn and locked until the enemy acts.
const intentOf=e=>e.intent||e.hits[(turn-1)%e.hits.length]
// The False Saint's cup penalty adds to her Poisoned Grace; frost is subtracted once, after it.
const swingOf=e=>{const [label,n]=intentOf(e);const add=(label==='Poisoned Grace'?e.penalty||0:label==='Moonfall'?e.armor:0)+(n?sigBonus(e):0);return n?Math.max(0,n+add-e.frost):0}
// A raised pavise turns single-target attacks on the guard's allies onto the guard.
const guardFor=e=>foes.find(g=>g!==e&&g.hp>0&&g.raised)
function retarget(){if(!T||T.hp<=0)T=alive()[0]||T;return T}
// Per-fight state for group encounters: the Cantor's single raise and the Passing Bell.
let raise='none',bellRung=false,uidNext=0,scaling={},graceOpen=false
// Hero arts: each hero's own combat ability. Rows of hero-arts.webp: Knight 0%, Wizard 50%, Thief 100%.
// The top row of manuscript.webp holds the first three hero emblems; the Travelling Company's emblems are their
// starting relics, the left column of company-relics.webp. Their ability tiles reuse cells of their own card sheets.
const heroArts=[
 {name:'Resolve',hint:'Block a blow. Spend Resolve to hold the line or save it for a counterattack.',col:'0%'},
 {name:'Spellweaving',hint:'Play two different schools to weave a spell. Your first school stays with you between turns.',col:'50%'},
 {name:'Combo',hint:'Spend early for a card or defense, or play five cards for a piercing strike.',col:'100%'},
 {name:'The Black Bag',hint:'Cards add Doses, kept between turns up to 5. Spend 2 on a Poultice or 4 on a Black Draught.',col:'0%',row:'0%',sheet:'doctor'},
 {name:'Call and Response',hint:'Switch between attacks and skills to earn Beats, kept up to 4. Spend 2 on a Refrain or 4 on a Finale.',col:'0%',row:'50%',sheet:'bard'},
 {name:'The Wild Bond',hint:'Command the Falcon, the Bear or the Wolf once a turn. The one you send rests through the next turn.',col:'0%',row:'100%',sheet:'beastmaster'}
]
const emblem=(h,cls='')=>`<span class="hero-emblem ${h>2?'company':''} ${cls}" style="background-position:${heroArts[h].col} ${heroArts[h].row||'0%'}" aria-hidden="true"></span>`
// Every number the abilities use, in one place for tuning. The brief proposed per 3, Winged Keep 5, Lion’s Answer 4 Resolve,
// Sunfire 3, Moonice 4 block + 2 frost and Twin Serpents 5 + 1 frost; these are the playtested values (see README).
const artNums={per:4,cap:6,keepCost:2,keep:4,answerCost:5,answer:12,sunfire:5,moonBlock:6,moonFrost:3,serpents:8,serpentFrost:2,pick:2,slipAt:3,slip:6,falconAt:5,falcon:10,
 // The Travelling Company. The brief proposed Poultice 6, Black Draught 13, Refrain 3 block, Finale 8, Falcon 4, Bear 5, Wolf 3,
 // Beak Brooch 1 Dose, Pocket Lute 1 Beat, Amber Paw 3 block, Rose Spoon 2 HP, Golden Lyre 1 Beat, Court Cap 1 energy,
 // Blue Hood +2 and Twin Fangs +1; these are the playtested values (see README).
 doseCap:5,flaskCap:7,poultCost:2,poult:10,draughtCost:4,draught:24,spoon:6,
 beatCap:4,refrainCost:2,refrainBlock:6,finaleCost:4,finale:18,
 hawk:8,hood:4,bear:9,bite:5,fangs:2,brooch:2,lute:2,paw:8,lyre:2,courtCap:2}
// The Beastmaster's companions: ability tile in beastmaster-cards.webp (Stooping Hawk, Rear Guard, Grey Rush).
const companions={falcon:['Falcon','0% 0%'],bear:['Bear','50% 50%'],wolf:['Wolf','0% 50%']}
const schools={fire:'Fire',arcane:'Arcane',frost:'Frost'}
const weaves={'arcane+fire':'sunfire','arcane+frost':'moonice','fire+frost':'serpents'}
const spells={sunfire:['Sunfire','0%','Fire + Arcane'],moonice:['Moonice','50%','Arcane + Frost'],serpents:['Twin Serpents','100%','Fire + Frost']}
// Named skill, not art: the offline build already uses art for its embedded images.
let skill={}
// Doses and Beats carry between turns; last is the Bard's last card type this turn. cmd is the companion sent this turn,
// rest the one resting from last turn. spoon, lyre, cap and paw are once-per-fight relic triggers.
function freshArts(){skill={ink:0,resolve:0,carry:0,primed:null,spell:null,cast:false,combo:0,spent:false,used:false,
  doses:0,spoon:false,beats:0,last:null,lyre:false,cap:false,cmd:null,rest:null,paw:false}}
const doseCap=()=>has('flask')?artNums.flaskCap:artNums.doseCap
// Surplus over the cap is lost. Each returns what was actually gained.
function addDoses(n){const was=skill.doses;skill.doses=Math.min(doseCap(),skill.doses+Math.max(0,n));return skill.doses-was}
function addBeats(n){const was=skill.beats;skill.beats=Math.min(artNums.beatCap,skill.beats+Math.max(0,n));return skill.beats-was}
// Card-face cues, read from the current state. A Dose card shows what it would actually add under the cap.
const doseCue=n=>{const cap=doseCap(),add=Math.min(Math.max(0,n),cap-skill.doses);return add>0?`+${add} Dose${add>1?'s':''} → ${skill.doses+add}/${cap}`:`Doses full at ${cap}: +0`}
// The Bard's phrase: what this card would earn, counting its own Beats (beats) and a switch of type.
function phraseCue(c){
  if(c.k!=='atk'&&c.k!=='skill')return ''
  const cap=artNums.beatCap,sw=skill.last&&skill.last!==c.k?1:0,ex=c.beats||0,add=Math.min(cap-skill.beats,sw+ex),out=[]
  if(sw||ex)out.push(add>0?`+${add} Beat${add>1?'s':''} → ${skill.beats+add}/${cap}`:'Beats full')
  if(!skill.last)out.push('Starts the phrase')
  else if(!sw)out.push('Repeats: no Beat')
  return out.join(' · ')
}
// Builds resources from a card played from the hand, once, after it resolves. Copies and Last Laugh don't count.
// Explicit for every hero: the Knight earns Resolve from blocked blows and the Plague Doctor and Beastmaster from card rules.
// Returns a note for the log.
function noteArt(c){
  switch(heroIndex){
   case 1:
    // Only the Wizard's own school cards weave; a borrowed card never grants Spellweaving to another hero.
    if(c.h===1&&schools[c.s]&&!skill.spell&&!skill.cast){
      if(!skill.primed)skill.primed=c.s
      else if(skill.primed!==c.s)skill.spell=weaves[[skill.primed,c.s].sort().join('+')]
    }
    return ''
   case 2:
    if(!skill.spent)skill.combo=Math.min(artNums.falconAt,skill.combo+1)
    return ''
   case 4:{
    // Call and Response: the first attack or skill starts the phrase, each switch earns a Beat. Other types change nothing.
    if(c.k!=='atk'&&c.k!=='skill')return ''
    const gained=skill.last&&skill.last!==c.k?addBeats(1):0
    skill.last=c.k
    return gained?' +1 Beat.':''}
   default:return ''
  }
}
// What an attack from an ability would do to the current target, before it happens.
function aimFor(pierce){return (!pierce&&guardFor(retarget()))||T}
function foresee(base,pierce,t=aimFor(pierce),each=false){
  const opal=has('opal')?Math.floor(t.burn/4):0,raw=Math.max(0,base+valor+t.mark+opal)
  const dmg=pierce?raw:Math.max(0,raw-t.armor)
  const notes=[t!==T&&!each&&'the pavise takes it',!pierce&&t.armor&&Math.min(raw,t.armor)+' absorbed by armor',dmg>=t.hp&&'defeats it',
    !pierce&&t.o.knight&&t.armor>0&&raw>=t.armor&&intentOf(t)[0]==='Raven Guard'&&!t.broken&&'breaks the raven guard: Open Steel '+t.steelLow[1]]
  return `${dmg} damage to ${t.name}${notes.filter(Boolean).length?' ('+notes.filter(Boolean).join(', ')+')':''}`
}
function frostNote(t,k){const [label,n]=intentOf(t);if(!n)return '';const now=swingOf(t);return ` · ${label} ${now} → ${Math.max(0,now-k)}`}
// Ability attacks use the normal hit path once: Valor, Mark and the Fire Opal count; Sleight, Echo and powers don't.
function artStrike(base,pierce){
  const aim=retarget(),t=aimFor(pierce)
  T=t;piercing=!!pierce;sleight=0
  const before=Math.max(0,t.hp);hit(base);piercing=false
  T=aim.hp>0?aim:T
  return {t,dealt:before-Math.max(0,t.hp)}
}
// Ability damage to every enemy: one Cleave through the normal hit path, like Toll the Bell.
function artCleave(base){
  const aim=retarget(),before=sumHP()
  cleaving=true;sleight=0;hit(base);cleaving=false
  T=aim.hp>0?aim:T
  return {t:aim,dealt:before-sumHP(),all:true}
}
const eachFoe=base=>alive().length>1?alive().map(e=>foresee(base,false,e,true)).join('; '):foresee(base,false,retarget(),true)
function spendDoses(n){skill.doses-=n;if(has('spoon')&&!skill.spoon){skill.spoon=true;heal(artNums.spoon)}}
// A command: the companion's effect, then the Amber Paw's block on the fight's first command.
function command(k,run){
  skill.cmd=k
  const r=run()||{}
  if(has('paw')&&!skill.paw){skill.paw=true;block+=artNums.paw}
  return r
}
function artOptions(){
  // Abilities aren't cards, so Bastion Bracer (block from a card) doesn't add to their block.
  const ready=!skill.used,N=artNums
  if(heroIndex===3){
    const spoon=has('spoon')&&!skill.spoon?`. Rose Spoon: heal ${N.spoon} HP`:''
    return [
    {name:'Poultice',sheet:'doctor',tile:'0% 100%',need:N.poultCost+' Doses',ok:ready&&skill.doses>=N.poultCost,
     preview:`Gain ${N.poult} block`+spoon,mv:'heal',run:()=>{spendDoses(N.poultCost);block+=N.poult}},
    {name:'Black Draught',sheet:'doctor',tile:'0% 0%',need:N.draughtCost+' Doses',ok:ready&&skill.doses>=N.draughtCost,
     preview:'Deal '+foresee(N.draught)+spoon,mv:'ink',run:()=>{spendDoses(N.draughtCost);return artStrike(N.draught)}}]}
  if(heroIndex===4)return [
    {name:'Refrain',sheet:'bard',tile:'50% 0%',need:N.refrainCost+' Beats',ok:ready&&skill.beats>=N.refrainCost,
     preview:`Draw 1 card${hand.length>=10?' (your hand is full)':''} and gain ${N.refrainBlock} block`+(has('cap')&&!skill.cap?`. Court Cap: +${N.courtCap} energy`:''),mv:'oath',
     run:()=>{skill.beats-=N.refrainCost;drawN(1);block+=N.refrainBlock;if(has('cap')&&!skill.cap){skill.cap=true;energy+=N.courtCap}}},
    {name:'Finale',sheet:'bard',tile:'0% 0%',need:N.finaleCost+' Beats',ok:ready&&skill.beats>=N.finaleCost,
     preview:'Deal '+eachFoe(N.finale)+(has('lyre')&&!skill.lyre?`. Golden Lyre: ${N.lyre} Beat${N.lyre>1?'s':''} back`:''),mv:'lightning',
     run:()=>{skill.beats-=N.finaleCost;const r=artCleave(N.finale);if(has('lyre')&&!skill.lyre){skill.lyre=true;addBeats(N.lyre)}return r}}]
  if(heroIndex===5){
    const paw=has('paw')&&!skill.paw?`. Amber Paw: +${N.paw} block`:'',hawk=N.hawk+(has('hood')?N.hood:0),bite=N.bite+(has('fangs')?N.fangs:0)
    const state=k=>skill.rest===k?'Resting this turn':skill.cmd===k?'Sent this turn':'Ready'
    const one=(k,preview,mv,run)=>({name:companions[k][0],sheet:'beastmaster',tile:companions[k][1],need:state(k),label:state(k),ok:ready&&skill.rest!==k,
      why:skill.rest===k?`The ${companions[k][0]} rests this turn`:'',preview,mv,run:()=>command(k,run)})
    return [
     one('falcon','Pierce. Deal '+foresee(hawk,true)+paw,'dive',()=>artStrike(hawk,true)),
     one('bear',`Gain ${N.bear} block`+paw,'shield',()=>{block+=N.bear}),
     one('wolf','Deal '+eachFoe(bite)+paw,'claw',()=>artCleave(bite))]}
  if(heroIndex===0)return [
    {name:'Winged Keep',col:'50%',need:artNums.keepCost+' Resolve',ok:ready&&skill.resolve>=artNums.keepCost,
     preview:`Gain ${artNums.keep} block now`,mv:'wall',run:()=>{skill.resolve-=artNums.keepCost;block+=artNums.keep}},
    {name:'Lion’s Answer',col:'100%',need:artNums.answerCost+' Resolve',ok:ready&&skill.resolve>=artNums.answerCost,
     preview:'Deal '+foresee(artNums.answer),mv:'lance',run:()=>{skill.resolve-=artNums.answerCost;return artStrike(artNums.answer)}}]
  if(heroIndex===1)return Object.entries(spells).map(([id,[name,col,recipe]])=>({name,col,need:recipe,ok:ready&&skill.spell===id,
     preview:id==='sunfire'?`Apply ${artNums.sunfire+(has('censer')?2:0)} burn to ${retarget().name} (burn ${T.burn} → ${T.burn+artNums.sunfire+(has('censer')?2:0)})`:
       id==='moonice'?`Gain ${artNums.moonBlock} block and apply ${artNums.moonFrost} frost to ${retarget().name}${frostNote(T,artNums.moonFrost)}`:
       'Deal '+foresee(artNums.serpents)+`, then ${artNums.serpentFrost} frost if it survives`+frostNote(aimFor(false),artNums.serpentFrost),
     mv:id==='sunfire'?'burn':id==='moonice'?'moon':'fire',
     run:()=>{skill.spell=null;skill.primed=null;skill.cast=true
       if(id==='sunfire'){addBurn(artNums.sunfire);return {t:T}}
       if(id==='moonice'){block+=artNums.moonBlock;addFrost(artNums.moonFrost);return {t:T}}
       const r=artStrike(artNums.serpents);if(r.t.hp>0)addFrost(artNums.serpentFrost,r.t);return r}}))
  if(heroIndex!==2)return []
  const full=hand.length>=10,empty=!pile.length&&!discard.length
  return [
    {name:'Picklock',col:'0%',need:artNums.pick+' Combo',ok:ready&&!skill.spent&&skill.combo>=artNums.pick&&!full&&!empty,why:full?'Your hand is full':empty?'No cards left to draw':'',
     preview:'Draw 1 card',mv:'dodge',run:()=>{skill.combo=0;skill.spent=true;drawN(1)}},
    {name:'Slip Away',col:'50%',need:artNums.slipAt+' Combo',ok:ready&&!skill.spent&&skill.combo>=artNums.slipAt,preview:`Gain ${artNums.slip} block`,mv:'dodge',run:()=>{skill.combo=0;skill.spent=true;block+=artNums.slip}},
    {name:'Falcon’s Fall',col:'100%',need:artNums.falconAt+' Combo',ok:ready&&!skill.spent&&skill.combo>=artNums.falconAt,preview:'Pierce. Deal '+foresee(artNums.falcon,true),mv:'dive',run:()=>{skill.combo=0;skill.spent=true;return artStrike(artNums.falcon,true)}}]
}
function artStatus(){
  const N=artNums
  if(heroIndex===0)return {main:`Resolve ${skill.resolve}/${N.cap}`,sub:skill.resolve>=N.answerCost?'Lion’s Answer ready':skill.resolve>=N.keepCost?`Winged Keep ready · Lion’s Answer at ${N.answerCost}`:`Winged Keep at ${N.keepCost}`,cue:`Deflect ${skill.carry}/${N.per}`}
  if(heroIndex===1)return {main:skill.spell?spells[skill.spell][0]+' ready':skill.primed?schools[skill.primed]+' primed':'No school primed',
    sub:skill.spell?'Cast it at any time':skill.cast?'A new pair starts next turn':skill.primed?'Play a different school to weave':'Play a Fire, Arcane or Frost card'}
  if(heroIndex===3){const cap=doseCap(),d=skill.doses
    return {main:`Doses ${d}/${cap}`,sub:d>=N.draughtCost?'Black Draught ready':d>=N.poultCost?`Poultice ready · Black Draught at ${N.draughtCost}`:`Poultice at ${N.poultCost}`}}
  if(heroIndex===4){const b=skill.beats,next=!skill.last?'Play an attack or skill to start a phrase':`Next: ${skill.last==='atk'?'a skill':'an attack'} for a Beat`
    return {main:`Beats ${b}/${N.beatCap}`,sub:(b>=N.finaleCost?'Finale ready · ':b>=N.refrainCost?'Refrain ready · ':'')+next}}
  if(heroIndex===5){const name=k=>companions[k][0]
    const main=skill.cmd?`${name(skill.cmd)} sent · rests next turn`:skill.rest?`${name(skill.rest)} rests · two ready`:'All three ready'
    return {main,sub:alive().length>1?'Target: '+retarget().name:'Falcon, Bear or Wolf',
      tiles:Object.keys(companions).map(k=>[k,skill.rest===k?'resting':skill.cmd===k?'sent':skill.used?'waiting':'ready'])}}
  if(heroIndex!==2)return {main:'',sub:''}
  return {main:skill.spent?'Combo spent':`Combo ${skill.combo}/${N.falconAt}`,sub:skill.spent?'Builds again next turn':skill.combo>=N.falconAt?'Falcon’s Fall ready':skill.combo>=N.slipAt?`Slip Away ready · Falcon’s Fall at ${N.falconAt}`:skill.combo>=N.pick?`Picklock ready · Slip Away at ${N.slipAt}`:`Picklock at ${N.pick}`}
}
// The control by the hero. It never spends on its own: it opens the choices.
function artControl(){
  const h=heroArts[heroIndex],st=artStatus()
  // The Beastmaster's control shows each companion: ready, sent this turn, resting, or waiting for next turn.
  const said={ready:'ready',sent:'sent this turn',resting:'resting this turn',waiting:'ready next turn'}
  const cue=heroIndex===0?`<span class="art-cue" style="background-position:0% 0%" aria-hidden="true"></span>`:
    st.tiles?`<span class="bond-tiles" aria-hidden="true">${st.tiles.map(([k,state])=>`<span class="art-tile beastmaster bond ${state}" style="background-position:${companions[k][1]}" title="${companions[k][0]}: ${said[state]}"></span>`).join('')}</span>`:''
  const bond=st.tiles?' '+st.tiles.map(([k,state])=>companions[k][0]+' '+said[state]).join(', ')+'.':''
  return `<button class="art-control ${skill.used?'used':''}" data-action="arts" aria-label="${h.name}: ${st.main}. ${st.sub}.${bond}${st.cue?' '+st.cue+' toward the next point.':''}${skill.used?' Used this turn.':''} Open hero actions.">${emblem(heroIndex)}<span class="art-text"><b>${st.main}</b><small>${skill.used?'Used this turn':st.sub}</small></span>${cue}${st.cue?`<span class="art-carry">${st.cue}</span>`:''}</button>`
}
function openArts(){
  if(phase!=='battle'||resolving)return
  const h=heroArts[heroIndex],row=['0%','50%','100%'][heroIndex]
  show(`<h2>${h.name}</h2><p>${h.hint}</p><p><b>${artStatus().main}</b>${skill.used?' · You have used an ability this turn.':''}</p><div class="art-options">`+artOptions().map((o,k)=>
    `<button class="route art-option" data-action="useart" data-index="${k}" ${o.ok?'':'disabled'} aria-label="${o.name}, ${o.label||'needs '+o.need}. ${o.preview}.${o.ok?'':' Not available'+(o.why?': '+o.why:'')+'.'}"><span class="art-tile ${o.sheet||''}" style="background-position:${o.tile||o.col+' '+row}" aria-hidden="true"></span><span><b>${o.name}</b> · ${o.need}<br>${o.preview}${!o.ok&&o.why?`<br><i>${o.why}</i>`:''}</span></button>`).join('')+
    `</div><button class="action" data-action="close">Cancel</button>`)
}
async function useArt(k){
  const opt=artOptions()[k]
  if(phase!=='battle'||resolving||!opt||!opt.ok)return
  if(modal.open)modal.close()
  skill.used=true;fallNote=''
  const was={block,cards:hand.length,hp,energy,lyre:skill.lyre},aim=retarget(),statusWas=[aim.burn,aim.frost],lives=foes.map(e=>Math.max(0,e.hp))
  const r=opt.run()||{}
  const t=r.t||aim
  const drew=hand.length-was.cards
  const parts=[r.dealt&&(r.all&&foes.length>1?r.dealt+' damage in all':r.dealt+' damage to '+t.name),block>was.block&&'+'+(block-was.block)+' block',t.burn>statusWas[0]&&t===aim&&'+'+(t.burn-statusWas[0])+' burn',t.frost>statusWas[1]&&t===aim&&'+'+(t.frost-statusWas[1])+' frost',
    drew>0&&'+'+drew+(drew>1?' cards':' card'),hp>was.hp&&'+'+(hp-was.hp)+' HP',energy>was.energy&&'+'+(energy-was.energy)+' energy',skill.lyre&&!was.lyre&&`Golden Lyre: +${artNums.lyre} Beat${artNums.lyre>1?'s':''}`]
  log=opt.name+' · '+parts.filter(Boolean).join(' · ')+fallNote+takeSting()+turnPages()
  saveFight()
  fx={uid:t.uid,swing:0}
  await resolveMove(opt.mv,Math.max(0,lives[foes.indexOf(t)]-Math.max(0,t.hp)),Math.max(0,block-was.block),Math.max(0,hp-was.hp),0)
  if(!alive().length)return win()
  retarget();render()
}
const liveMinions=()=>alive().filter(e=>e.o.vanish).length
// Potions in combat: one per player turn, no energy, never a card play and separate from the hero ability.
// Each one is inspected first; the dialog shows its real target and what changes.
function bottleWhy(k){
  if(phase!=='battle'||resolving||!myTurn)return 'Only on your turn.'
  if(sipped)return 'You have already used a potion this turn.'
  if(k==='rose'&&hp>=maxHP)return 'You are at full health.'
  if(k==='wine'&&hand.length>=10)return 'Your hand is full.'
  if(k==='wine'&&!pile.length&&!discard.length)return 'No cards left to draw.'
  return ''
}
// What the forecast would say with extra block or less incoming damage.
function takeAfter(extraBlock=0,frost=0){
  const burnsOut=e=>e.burn&&e.burn+(has(1)?2:0)>=e.hp
  const inc=alive().reduce((a,e)=>a+(burnsOut(e)?0:Math.max(0,swingOf(e)-(intentOf(e)[1]?frost:0))),0)
  return Math.max(0,inc-block-extraBlock)
}
function bottlePreview(k,t){
  if(k==='rose'){
    const got=Math.min(9,maxHP-hp),saint=graceOpen&&foes.find(f=>f.o.saint&&f.hp>0)
    return `HP ${hp} → ${hp+got}`+(saint&&got?` · Poisoned Grace ${swingOf(saint)} → ${swingOf(saint)+Math.min(10,saint.penalty+2*got)-saint.penalty}`:'')
  }
  if(k==='tonic')return `Energy ${energy} → ${energy+2}`
  if(k==='venom')return `12 damage to ${t.name}: HP ${Math.max(0,t.hp)} → ${Math.max(0,t.hp-12)}${t.hp<=12?' (defeats it)':''}`
  if(k==='amber')return `Block ${block} → ${block+12} · you take ${takeAfter()} → ${takeAfter(12)}`
  if(k==='frost')return alive().map(e=>{const [label,n]=intentOf(e);return n?`${e.name}: ${label} ${swingOf(e)} → ${Math.max(0,swingOf(e)-3)}`:`${e.name}: +3 frost`}).join(' · ')+` · you take ${takeAfter()} → ${takeAfter(0,3)}`
  if(k==='wine'){const n=Math.min(3,10-hand.length,pile.length+discard.length);return `Draw ${n} card${n===1?'':'s'}: hand ${hand.length} → ${hand.length+n}`}
}
function beltControl(){
  return `<div class="belt" role="group" aria-label="Potion belt">`+belt.map((k,s)=>k?
    `<button class="slot" data-action="sip" data-index="${s}" ${sipped?'disabled':''} aria-label="${bottles[k][0]}. ${bottles[k][3]} ${sipped?'You have used a potion this turn.':'Inspect it before drinking.'}">${bottleIcon(k)}<span class="slot-name">${bottles[k][0]}</span></button>`:
    `<span class="slot empty" role="img" aria-label="Empty belt slot"><span class="slot-name">Empty</span></span>`).join('')+'</div>'
}
function inspectBottle(s){
  const k=belt[s]
  if(!k||phase!=='battle'||resolving)return
  const why=bottleWhy(k),many=alive().length>1
  // Venom asks for its target when there is more than one enemy; every other bottle has one button.
  // Enemies with the same name are told apart by their number in the turn order, as on their intent seals.
  const twin=e=>alive().filter(f=>f.name===e.name).length>1?' '+(alive().indexOf(e)+1):''
  const uses=k==='venom'?alive().map(e=>[foes.indexOf(e),`Throw at ${e.name}${twin(e)}`,bottlePreview(k,e)]):[[-1,'Drink it',bottlePreview(k,retarget())]]
  show(`${abbeyScene('100% 0')}<h2>${bottleIcon(k,'big')} ${bottles[k][0]}</h2><p>${bottles[k][3]} It takes no energy and doesn’t count as playing a card. One potion each turn.</p>`+
    (why?`<p><i>${why}</i></p>`:'')+`<div class="choices column">`+uses.map(([t,label,pre])=>`<button class="route" data-action="drink" data-index="${s*10+t+1}" ${why?'disabled':''}><span><b>${label}</b><br>${pre}</span></button>`).join('')+
    `</div><button class="action" data-action="close">Cancel</button>`)
}
async function drink(code){
  const s=Math.floor(code/10),t=code%10-1,k=belt[s]
  if(!k||bottleWhy(k))return
  if(modal.open)modal.close()
  sipped=true;belt[s]=null;fallNote=''
  const was={block,hp,energy,cards:hand.length},aim=t>=0&&foes[t]&&foes[t].hp>0?foes[t]:retarget()
  let dealt=0,move='heal',text=''
  if(k==='rose'){heal(9);text=`+${hp-was.hp} HP`}
  if(k==='tonic'){energy+=2;move='oath';text='+2 energy'}
  // A single 12-damage hit on the chosen enemy: no armor, no pavise, no attack bonuses. Falls are handled as usual.
  if(k==='venom'){const before=Math.max(0,aim.hp),keep=T;T=aim;piercing=true;pierce(12);piercing=false;T=keep.hp>0?keep:aim;dealt=before-Math.max(0,aim.hp);move='ink';text=`${dealt} damage to ${aim.name}`}
  if(k==='amber'){block+=12;move='shield';text='+12 block'}
  if(k==='frost'){for(const e of alive())addFrost(3,e);move='moon';text='+3 frost on every enemy'}
  if(k==='wine'){drawN(3);move='dodge';text=`+${hand.length-was.cards} cards`}
  log=bottles[k][0]+' · '+text+fallNote+takeSting()+turnPages()
  saveFight()
  fx={uid:aim.uid,swing:0}
  await resolveMove(move,dealt,Math.max(0,block-was.block),Math.max(0,hp-was.hp))
  if(!alive().length)return win()
  retarget();render()
}
// Act III materials, one chosen on day 4 for the final battle: name, cell in scriptorium-icons.webp, effect.
const materials={
 leaf:['Gold Leaf','0% 100%','You start your first turn against the Author with 12 extra block.'],
 ink:['Scarlet Ink','50% 100%','The Author starts the fight with 6 burn. Burn hurts him before each of his turns, then drops by 1.'],
 shears:['Binder’s Shears','100% 100%','The Author’s first Redaction marks no card, so none of yours is sealed. Its damage still lands.']
}
let material=null,matSpent=false,shorn=0
const scrip=(cell,cls='')=>`<span class="scrip-art ${cls}" aria-hidden="true" style="background-position:${cell}"></span>`
// The Author's Redaction marks one copy in the hand. at: its place, kept up to date as cards leave the hand.
// Played or discarded, it is safe. Still held at End Turn it is set aside (held), and sealed only if the Author acts.
// A sealed card goes to the discard pile before the draw that follows the next enemy phase (until).
let redact={}
function freshRedact(){redact={at:-1,card:null,state:'',until:0}}
function leaveHand(i){const id=hand.splice(i,1)[0];if(redact.at===i)redact.at=-1;else if(redact.at>i)redact.at--;return id}
function chooseIntent(e){
  if(e.o.raiser&&raise==='pending'){raise='due';return ['Raise Dead',0,'raise']}
  const next=e.hits[(turn-1)%e.hits.length]
  // The Black Knight starts each guard turn with 10 armor. Breaking it lowers the next Open Steel.
  if(e.o.knight&&next[0]==='Raven Guard'){e.armor=10;e.broken=false;return next}
  if(e.o.knight&&next[0]==='Open Steel')return e.broken?e.steelLow:next
  // The Hartboar's Root turn counts HP damage; 15 or more softens the next Charge.
  if(e.o.boar&&next[0]==='Root'){e.rootDmg=0;return next}
  if(e.o.cock&&next[0]==='Glare')e.blinded=false
  if(e.o.boar&&next[0]==='Charge')return e.rootDmg>=15?e.chargeLow:next
  // The Jester's wager adds 9 until Last Laugh is paid.
  if(e.o.jester&&next[0]==='Fool’s Wager')return [next[0],next[1]+9,next[2]]
  if(e.o.saint&&next[0]==='Poisoned Grace'){e.penalty=0;graceOpen=true}
  // Capped calls become the fallback when the intent is chosen, so the shown intent never changes mid-turn.
  if(e.o.calls&&next[2]==='summon'&&(e.called>=e.o.calls.total||liveMinions()>=e.o.calls.live))return e.fallback
  return next
}
// An enemy fell to damage (not flight). Rings the Passing Bell, starts or cancels the raise, scatters the court or the imps.
// The Second Telling: in boss fights each act boss turns a page at half HP, by exact ID (the Eyrie Griffin and the
// Illuminator never do). cell: its signature strike in phase-strikes.webp (3 × 2, in this order). The brief's proposed numbers.
const secondForms={
 redwing:{form:'Scarlet Gale',sig:'Dive',bonus:3,cell:'0% 0%',rule:'Dive gains 3 damage unless you end your turn with at least 8 Block.'},
 blackknight:{form:'Splintered Oath',sig:'Open Steel',bonus:3,cell:'50% 0%',rule:'An intact guard adds 3 to Open Steel. Break the Raven Guard to keep the swing at {low}.'},
 jester:{form:'Last Masque',sig:'Encore',bonus:3,cell:'100% 0%',rule:'Encore gains 3 damage if you play a fourth card that turn.'},
 dragon:{form:'Crownfire',sig:'Inferno',bonus:4,cell:'0% 100%',rule:'Inferno gains 4 damage unless you play two Attacks that turn.'},
 saint:{form:'Broken Halo',sig:'Judgment',bonus:3,cell:'50% 100%',rule:'Judgment gains 3 damage if you heal HP that turn. The cup’s penalty is separate.'},
 author:{form:'The Final Word',sig:'Full Stop',bonus:4,cell:'100% 100%',rule:'Full Stop gains 4 damage if you spend your last Energy that turn.'}
}
const secondNums={gale:8,encore:4,inferno:2}
// A description with its numbers filled in: this enemy's own in a fight (day and ascension included), the printed ones elsewhere.
const fill=(text,id,e)=>text.replace(/\{(\w+)\}/g,(m,k)=>k==='low'?(e&&e.steelLow?e.steelLow[1]:12):k==='swipe'?(e&&e.fallback?e.fallback[1]:beasts[id][4].swipe):(e?e.hits:beasts[id][2])[k][1])
const tipOf=(id,e)=>fill(beasts[id][3],id,e),ruleOf=(id,e)=>fill(secondForms[id].rule,id,e)
const foeArt=e=>e.turned?'expansion/phase-'+e.id:artOf(e.id)
// HP healed during the player's turn, for the Broken Halo. Reset when a turn begins.
let healedTurn=0
// Turns every boss now at or under half its starting maximum, once. Called only after a whole card, ability, potion or
// damage step, so repeats and multi-hits finish first and lethal damage wins: a fallen boss never turns.
// Its current intent stays as chosen; the signature applies to intents chosen from the next turn on.
function turnPages(){
  let said=''
  for(const e of foes)if(e.second&&!e.turned&&e.hp>0&&2*e.hp<=e.max){
    const f=secondForms[e.id];e.turned=true;e.justTurned=true;note('forms',e.id)
    said+=` The page turns: ${e.name} becomes ${f.form}. ${ruleOf(e.id,e)}`
  }
  return said
}
// Whether the signature applies to this foe's current intent, and what the player can do about it right now.
// Block and Energy are read as End Turn would see them: after the weather, before discards.
function sigCheck(e){
  const f=secondForms[e.id],N=secondNums,b=f.bonus
  switch(e.id){
   case 'redwing':{const w=weatherEnd(),at=Math.max(0,block+(w?w.delta:0));return at>=N.gale?{bonus:0,text:`${at} Block at End Turn holds it off`}:{bonus:b,text:`End with ${N.gale} Block to remove ${b} (${at} now)`}}
   case 'blackknight':return e.broken?{bonus:0,text:'The guard broke: held at '+e.steelLow[1]}:{bonus:b,text:`The guard held: +${b}`}
   case 'jester':return played>=N.encore?{bonus:b,text:`${played} cards played: +${b}`}:{bonus:0,text:`${played} of 3 cards played · a fourth adds ${b}`}
   case 'dragon':return attacks>=N.inferno?{bonus:0,text:`${attacks} Attacks played: no bonus`}:{bonus:b,text:`Play ${N.inferno-attacks} more Attack${N.inferno-attacks>1?'s':''} to remove ${b}`}
   case 'saint':return healedTurn>0?{bonus:b,text:`You healed this turn: +${b}`}:{bonus:0,text:`Healing this turn adds ${b}`}
   case 'author':return energy<=0?{bonus:b,text:`No Energy left: +${b}`}:{bonus:0,text:`Keep 1 Energy to avoid +${b} (${energy} left)`}
  }
  return {bonus:0,text:''}
}
// Live during the player's turn, fixed once End Turn locks. Never stacked per hit or per render.
const sigBonus=e=>!e.sigOn?0:e.sigLocked!=null?e.sigLocked:sigCheck(e).bonus
function onFall(e){
  slay(e.id)
  if(has('bell')&&!bellRung){bellRung=true;block+=5;fallNote=' The Passing Bell rings: +5 block.'}
  if(e.o.corpse&&raise==='none'&&foes.some(f=>f.o.raiser&&f.hp>0))raise='pending'
  if(e.o.raiser&&(raise==='pending'||raise==='due'))raise='used'
  if(e.o.calls)for(const r of alive().filter(f=>f.o.vanish)){r.hp=0;r.fled=true}
}
let fallNote=''
function damageFoe(e,n){
  const was=e.hp;e.hp-=n
  if(e.o.boar&&was>0&&intentOf(e)[0]==='Root'){const before=e.rootDmg;e.rootDmg+=Math.min(n,was);if(before<15&&e.rootDmg>=15)fallNote+=' The Hartboar is rattled: its next Charge drops to '+e.chargeLow[1]+'.'}
  if(was>0&&e.hp<=0)onFall(e)
}
function bestiary(){
 // A boss's second form keeps its first-form picture here until the player has seen the page turn.
 const second=id=>{const f=secondForms[id];if(!f)return '';const seen=profile().forms.includes(id)
   return `<br><span class="second-line">${seen?`<img class="second-pic" src="assets/${'expansion/phase-'+id}.webp" alt="${f.form}">`:''}<i>At half HP in a boss fight${seen?` it becomes ${f.form}`:', a second form'}.</i> ${ruleOf(id)}</span>`}
 const row=(id,rank)=>{const [name,,,,o={}]=beasts[id];return `<div class="relic beast ${o.elder?'elder':''}"><img src="assets/${artOf(id)}.webp" alt=""><div><b>${name}</b> · ${rank}<br>${tipOf(id)}${second(id)}</div></div>`}
 // Act III lists only its own fighters; its first two days reuse the Crown Road's.
 show('<h2>Bestiary</h2><p>The full tactics guide. <button data-action="collection" data-index="0">Your collection</button></p>'+acts.map(a=>'<h3>Act '+a.numeral+': '+a.name+'</h3>'+(a.note?'<p>'+a.note+'</p>':'')+(a.shown||[...a.battle,...a.elite,...a.bosses]).map(id=>{
   const rank=a.shown&&a.bosses.includes(id)?'The final boss':a.bosses.includes(id)?'Boss, one per run':id===a.midboss?'Elite, on every road on day 3':id==='imp'?'Painted by the Mad Illuminator':a.elite.includes(id)?'Elite':'Duel',g=groups[id]
   if(!g)return row(id,rank)
   return (g.map?`<div class="relic beast"><span class="art crypt-map" style="background-position:${g.map}" aria-hidden="true"></span><div><b>${g.name}</b> · ${rank}<br>${g.tip}</div></div>`:'')+g.members.map(m=>row(m,rank+', '+g.name)).join('')
 }).join('')).join('')+
  '<h3>The Crown Fair and the Wild Hunt</h3><p>Optional stops beside ordinary ones: the Tournament on Act I day 5, the Wild Hunt on Act II days 4 to 6.</p>'+[...bouts.map(id=>[id,'Tournament']),...Object.keys(quarry).map(id=>[id,'Wild Hunt, trophy: '+relics[R[quarry[id]]][0]])].map(([id,rank])=>row(id,rank)).join(''))
}
// Each card: name, energy, kind, owner (hero index, -1 for shared), strategy, rarity (b basic, c common,
// u uncommon, r rare), rules text, effect. up: the upgraded version's changes (cost, text, effect).
// ex: leaves the deck for the fight. sly: runs when discarded unplayed. tok: made during a fight.
const K=(n,c,k,h,s,r,t,fx,o={})=>({n,c,k,h,s,r,t,fx,...o})
const U=(t,fx,o={})=>({t,fx,...o})
// An alternate edition (Printing House brief): its own name, cost, rules and picture; type, school, owner and strategy stay.
// The brief proposed Needlepoint 8, Watch Goose 5, Battering Ram 4 and 3, Moving Keep 10, Salamander 9, Moon Almanac 5
// and Fox Trot 4; these are the playtested values (see README). Bullseye keeps the brief's numbers.
const A=(n,c,t,fx,art,o={})=>({n,c,t,fx,art,...o})
const cards={
  cut:K('Strike',1,'atk',-1,'','b','Deal 7 damage.',()=>hit(7),{mv:'slash',up:U('Deal 10 damage.',()=>hit(10)),alt:A('Needlepoint',1,'Deal 9 damage.',()=>hit(9),'0% 0%',{pierce:1,mv:'thrust'})}),
  guard:K('Guard',1,'skill',-1,'','b','Gain 6 block.',()=>gain(6),{mv:'shield',up:U('Gain 9 block.',()=>gain(9)),alt:A('Watch Goose',1,'Gain 6 block. Draw 1 card.',()=>{gain(6);drawN(1)},'50% 0%')}),
  // Knight
  bash:K('Shield Bash',1,'atk',0,'bulwark','c','Deal 5 damage. Gain 4 block.',()=>{hit(5);gain(4)},{mv:'bash',up:U('Deal 7 damage. Gain 6 block.',()=>{hit(7);gain(6)}),alt:A('Battering Ram',1,'Deal 6 damage to every enemy. Gain 5 block.',()=>{hit(6);gain(5)},'0% 50%',{cleave:1,mv:'charge'})}),
  wall:K('Rampart',2,'skill',0,'bulwark','c','Gain 16 block.',()=>gain(16),{mv:'wall',up:U('Gain 21 block.',()=>gain(21)),alt:A('Moving Keep',1,'Gain 12 block.',()=>gain(12),'50% 50%')}),
  oath:K('Royal Oath',0,'skill',0,'bulwark','c','Gain 6 block.',()=>gain(6),{mv:'oath',up:U('Gain 9 block.',()=>gain(9))}),
  slam:K('Shield Slam',1,'atk',0,'bulwark','u','Deal damage equal to your block.',()=>hit(block),{mv:'bash',up:{c:0}}),
  hold:K('Hold the Line',1,'skill',0,'bulwark','u','Double your block.',()=>gain(block),{mv:'wall',up:{c:0}}),
  fortress:K('Fortress',1,'power',0,'bulwark','r','Power. Your block no longer expires between turns.',()=>P.fortress=1,{mv:'wall',up:{c:0}}),
  parry:K('Riposte',1,'atk',0,'valor','c','Deal 7 damage. Gain 6 block.',()=>{hit(7);gain(6)},{mv:'crosscut',up:U('Deal 10 damage. Gain 8 block.',()=>{hit(10);gain(8)})}),
  banner:K('War Banner',1,'power',0,'valor','u','Power. Gain 3 Valor.',()=>valor+=3,{up:U('Power. Gain 5 Valor.',()=>valor+=5)}),
  vow:K('Crusader’s Vow',1,'power',0,'valor','r','Power. Gain 1 Valor at the start of each turn.',()=>P.vow++,{up:U('Power. Gain 1 Valor now and at the start of each turn.',()=>{P.vow++;valor++})}),
  gauntlet:K('Gauntlet Blow',0,'atk',0,'valor','c','Deal 3 damage. Gain 1 Valor.',()=>{hit(3);valor++},{mv:'bash',up:U('Deal 5 damage. Gain 1 Valor.',()=>{hit(5);valor++})}),
  flurry:K('Flurry of Blows',1,'atk',0,'valor','u','Deal 4 damage three times.',()=>hit(4,3),{mv:'crosscut',up:U('Deal 4 damage four times.',()=>hit(4,4))}),
  lance:K('Sun Lance',2,'atk',0,'valor','c','Deal 19 damage.',()=>hit(19),{pierce:1,mv:'lance',up:U('Deal 26 damage.',()=>hit(26))}),
  penance:K('Penance',0,'skill',0,'martyr','c','Lose 3 HP. Gain 2 energy. Draw 1 card.',()=>{lose(3);energy+=2;drawN(1)},{mv:'heal',up:U('Lose 3 HP. Gain 2 energy. Draw 2 cards.',()=>{lose(3);energy+=2;drawN(2)})}),
  shirt:K('Hair Shirt',1,'power',0,'martyr','r','Power. At the start of each turn, lose 2 HP, draw 1 card and gain 1 energy.',()=>P.shirt++,{up:{c:0}}),
  crusade:K('Crimson Crusade',2,'atk',0,'martyr','r','Deal 10 damage, plus 1 for each HP you have lost this fight.',()=>hit(10+lost),{mv:'lance',up:U('Deal 14 damage, plus 1 for each HP you have lost this fight.',()=>hit(14+lost))}),
  bloodvow:K('Blood Vow',1,'power',0,'martyr','u','Power. Whenever you lose HP, gain 1 Valor.',()=>P.bloodvow++,{up:{c:0}}),
  cup:K('Holy Grail',1,'skill',0,'martyr','u','Heal 5 HP. Gain 4 block. Once per fight.',()=>{heal(5);gain(4)},{ex:1,mv:'heal',up:U('Heal 8 HP. Gain 6 block. Once per fight.',()=>{heal(8);gain(6)})}),
  // Wizard
  ember:K('Kindle',1,'atk',1,'fire','c','Deal 5 damage. Apply 5 burn.',()=>{hit(5);addBurn(5)},{mv:'fire',up:U('Deal 7 damage. Apply 7 burn.',()=>{hit(7);addBurn(7)}),alt:A('Salamander',1,'Apply 12 burn.',()=>addBurn(12),'100% 50%',{mv:'burn'})}),
  rune:K('Fire Sigil',1,'atk',1,'fire','c','Deal 2 damage. Apply 9 burn.',()=>{hit(2);addBurn(9)},{mv:'brand',up:U('Deal 3 damage. Apply 12 burn.',()=>{hit(3);addBurn(12)})}),
  bolt:K('Comet',2,'atk',1,'fire','u','Deal 13 damage. Apply 6 burn.',()=>{hit(13);addBurn(6)},{mv:'comet',up:U('Deal 16 damage. Apply 8 burn.',()=>{hit(16);addBurn(8)})}),
  fan:K('Fan the Flames',0,'skill',1,'fire','u','Double the enemy’s burn. Once per fight.',()=>addBurn(T.burn),{ex:1,mv:'burn',up:U('Triple the enemy’s burn. Once per fight.',()=>addBurn(T.burn*2))}),
  pyre:K('Pyre',1,'atk',1,'fire','u','Deal damage equal to twice the enemy’s burn.',()=>hit(2*T.burn),{mv:'fire',up:U('Deal damage equal to three times the enemy’s burn.',()=>hit(3*T.burn))}),
  everburn:K('Everburn',1,'power',1,'fire','r','Power. Burn no longer fades.',()=>P.everburn=1,{mv:'burn',up:{c:0}}),
  veil:K('Star Veil',1,'skill',1,'arcane','c','Gain 8 block. Draw 1 card.',()=>{gain(8);drawN(1)},{mv:'moon',up:U('Gain 11 block. Draw 1 card.',()=>{gain(11);drawN(1)}),alt:A('Moon Almanac',1,'Gain 8 block. Draw 2 cards.',()=>{gain(8);drawN(2)},'0% 100%')}),
  storm:K('Thunderbolt',2,'atk',1,'arcane','c','Deal 14 damage. Draw 2 cards.',()=>{hit(14);drawN(2)},{mv:'lightning',up:U('Deal 18 damage. Draw 2 cards.',()=>{hit(18);drawN(2)})}),
  surge:K('Mana Surge',0,'skill',1,'arcane','c','Gain 2 energy. Draw 1 card. Once per fight.',()=>{energy+=2;drawN(1)},{ex:1,mv:'oath',up:U('Gain 3 energy. Draw 1 card. Once per fight.',()=>{energy+=3;drawN(1)})}),
  font:K('Mana Font',1,'power',1,'arcane','r','Power. Gain 1 extra energy each turn.',()=>P.font++,{mv:'moon',up:{c:0}}),
  echo:K('Echo',0,'skill',1,'arcane','u','The next card you play this turn is played twice.',()=>echo++,{mv:'moon',up:U('The next two cards you play this turn are played twice.',()=>echo+=2)}),
  arcbolt:K('Arcane Bolt',1,'atk',1,'arcane','c','Deal 8 damage. Gain 1 energy next turn.',()=>{hit(8);nextEnergy++},{pierce:1,mv:'lightning',up:U('Deal 11 damage. Gain 1 energy next turn.',()=>{hit(11);nextEnergy++})}),
  meteor:K('Meteor',3,'atk',1,'arcane','r','Deal 32 damage to every enemy.',()=>hit(32),{cleave:1,mv:'comet',up:U('Deal 42 damage to every enemy.',()=>hit(42))}),
  frostbolt:K('Frost Bolt',1,'atk',1,'frost','c','Deal 7 damage. Apply 4 frost.',()=>{hit(7);addFrost(4)},{mv:'ink',up:U('Deal 9 damage. Apply 6 frost.',()=>{hit(9);addFrost(6)})}),
  icewall:K('Ice Wall',1,'skill',1,'frost','c','Gain 6 block, plus 2 for each frost on the enemy.',()=>gain(6+2*T.frost),{mv:'shield',up:U('Gain 8 block, plus 3 for each frost on the enemy.',()=>gain(8+3*T.frost))}),
  blizzard:K('Blizzard',1,'skill',1,'frost','u','Apply 6 frost.',()=>addFrost(6),{mv:'moon',up:U('Apply 9 frost.',()=>addFrost(9))}),
  shatter:K('Shatter',2,'atk',1,'frost','r','Deal 5 damage for each frost, then remove all frost.',()=>{const e=T;hit(5*e.frost);e.frost=0},{mv:'lightning',up:U('Deal 7 damage for each frost, then remove all frost.',()=>{const e=T;hit(7*e.frost);e.frost=0})}),
  permafrost:K('Permafrost',1,'power',1,'frost','r','Power. Apply 3 frost to each enemy at the start of each turn.',()=>P.permafrost+=3,{mv:'moon',up:U('Power. Apply 4 frost to each enemy at the start of each turn.',()=>P.permafrost+=4)}),
  // Thief
  shiv:K('Stiletto',0,'atk',2,'blades','c','Deal 4 damage.',()=>hit(4),{mv:'knife',up:U('Deal 6 damage.',()=>hit(6)),alt:A('Bullseye',0,'Deal 3 damage. If the target survives, apply 1 Mark.',()=>{hit(3);if(T.hp>0)addMark(1)},'50% 100%')}),
  quill:K('Quick Ink',0,'atk',2,'blades','c','Deal 3 damage. Draw 1 card.',()=>{hit(3);drawN(1)},{mv:'ink',up:U('Deal 5 damage. Draw 1 card.',()=>{hit(5);drawN(1)})}),
  fanblades:K('Blade Fan',1,'skill',2,'blades','u','Add 3 Thrown Knives to your hand.',()=>{for(let k=0;k<3;k++)give('knife')},{mv:'knife',up:U('Add 4 Thrown Knives to your hand.',()=>{for(let k=0;k<4;k++)give('knife')})}),
  knife:K('Thrown Knife',0,'atk',2,'blades','b','Deal 3 damage. Vanishes when played or discarded.',()=>hit(3),{tok:1,mv:'knife'}),
  cuts:K('Thousand Cuts',2,'power',2,'blades','r','Power. Whenever you play a card, deal 1 damage.',()=>P.cuts++,{mv:'knife',up:{c:1}}),
  finale:K('Grand Finale',1,'atk',2,'blades','u','Deal 3 damage for each other card played this turn.',()=>hit(3*(played-1)),{mv:'crosscut',up:U('Deal 4 damage for each other card played this turn.',()=>hit(4*(played-1)))}),
  dash:K('Sidestep',1,'skill',2,'shadow','c','Gain 6 block. Draw 1 card.',()=>{gain(6);drawN(1)},{mv:'dodge',up:U('Gain 9 block. Draw 1 card.',()=>{gain(9);drawN(1)}),alt:A('Fox Trot',0,'Gain 5 block.',()=>gain(5),'100% 100%')}),
  gamble:K('Calculated Gamble',0,'skill',2,'shadow','u','Discard your hand, then draw that many cards. Once per fight.',()=>{const n=hand.length;dropAll();drawN(n)},{ex:1,mv:'dodge',up:U('Discard your hand, then draw that many cards.',()=>{const n=hand.length;dropAll();drawN(n)},{ex:0})}),
  tumble:K('Tumble',0,'skill',2,'shadow','c','Discard a random card. Draw 2 cards.',()=>{tossOne();drawN(2)},{mv:'dodge',up:U('Discard a random card. Draw 3 cards.',()=>{tossOne();drawN(3)})}),
  caltrops:K('Caltrops',1,'atk',2,'shadow','c','Deal 8 damage to every enemy. Sly: deal 8 damage to every enemy.',()=>hit(8),{cleave:1,sly:()=>hit(8),mv:'knife',up:U('Deal 11 damage to every enemy. Sly: deal 11 damage to every enemy.',()=>hit(11),{sly:()=>hit(11)})}),
  cache:K('Hidden Cache',1,'skill',2,'shadow','u','Gain 7 block. Sly: gain 1 energy next turn.',()=>gain(7),{sly:()=>nextEnergy++,mv:'shield',up:U('Gain 10 block. Sly: gain 1 energy next turn.',()=>gain(10))}),
  cutpurse:K('Cutpurse',1,'power',2,'shadow','r','Power. Whenever you discard a card, deal 3 damage.',()=>P.cutpurse+=3,{mv:'knife',up:U('Power. Whenever you discard a card, deal 5 damage.',()=>P.cutpurse+=5)}),
  markdeath:K('Mark for Death',1,'skill',2,'mark','c','Apply 4 Mark.',()=>addMark(4),{mv:'ink',up:U('Apply 6 Mark.',()=>addMark(6))}),
  aim:K('Deadly Aim',0,'atk',2,'mark','c','Deal 3 damage. Apply 1 Mark.',()=>{hit(3);addMark(1)},{pierce:1,mv:'knife',up:U('Deal 5 damage. Apply 2 Mark.',()=>{hit(5);addMark(2)})}),
  blossom:K('Death Blossom',2,'atk',2,'mark','u','Deal 2 damage six times.',()=>hit(2,6),{mv:'crosscut',up:U('Deal 2 damage eight times.',()=>hit(2,8))}),
  hunter:K('Hunter’s Eye',1,'power',2,'mark','r','Power. Apply 2 Mark to each enemy at the start of each turn.',()=>P.hunter+=2,{mv:'ink',up:U('Power. Apply 3 Mark to each enemy at the start of each turn.',()=>P.hunter+=3)}),
  // The Travelling Company. sheet and art: cell in doctor-, bard- or beastmaster-cards.webp, read across each row.
  // cue: what the card would do with the hero's resource right now, shown on its face in a fight.
  // Fourteen of the brief's numbers were raised by 1 to 2 (Raven’s Fee and Lion’s Anthem by more) after simulated play; see the README.
  // Plague Doctor · The Black Bag
  drop:K('Bitter Drop',1,'atk',3,'bag','c','Deal 7 damage. Gain 1 Dose.',()=>{hit(7);addDoses(1)},{sheet:'doctor',art:'0% 0%',cue:()=>doseCue(1),mv:'ink',up:U('Deal 10 damage. Gain 1 Dose.',()=>{hit(10);addDoses(1)})}),
  mask:K('Waxed Mask',1,'skill',3,'bag','c','Gain 7 block and 1 Dose.',()=>{gain(7);addDoses(1)},{sheet:'doctor',art:'50% 0%',cue:()=>doseCue(1),mv:'shield',up:U('Gain 10 block and 1 Dose.',()=>{gain(10);addDoses(1)})}),
  fee:K('Raven’s Fee',2,'atk',3,'bag','r','Deal 12 damage, plus 4 for each Dose you hold. Keep the Doses.',()=>hit(12+4*skill.doses),{sheet:'doctor',art:'100% 0%',cue:()=>skill.doses?`+${4*skill.doses} damage from ${skill.doses} Dose${skill.doses>1?'s':''}`:'No Doses held',mv:'lance',up:U('Deal 16 damage, plus 4 for each Dose you hold. Keep the Doses.',()=>hit(16+4*skill.doses))}),
  measures:K('Equal Measures',1,'skill',3,'bag','c','Gain 4 block. If you hold fewer than 3 Doses, gain 2 Doses. Otherwise draw 1 card.',()=>{gain(4);if(skill.doses<3)addDoses(2);else drawN(1)},{sheet:'doctor',art:'0% 50%',cue:()=>skill.doses<3?doseCue(2):'Draws 1 card (3 or more Doses)',mv:'shield',up:U('Gain 7 block. If you hold fewer than 3 Doses, gain 2 Doses. Otherwise draw 1 card.',()=>{gain(7);if(skill.doses<3)addDoses(2);else drawN(1)})}),
  lancet:K('Rose Lancet',1,'atk',3,'bag','u','Deal 9 damage. If it defeats the enemy, gain 2 Doses.',()=>{const t=T;hit(9);if(t.hp<=0)addDoses(2)},{pierce:1,sheet:'doctor',art:'50% 50%',cue:()=>'If it defeats: '+doseCue(2),mv:'thrust',up:U('Deal 12 damage. If it defeats the enemy, gain 2 Doses.',()=>{const t=T;hit(12);if(t.hp<=0)addDoses(2)})}),
  chest:K('Travelling Chest',1,'skill',3,'bag','r','Gain 3 Doses. Draw 1 card. Once per fight.',()=>{addDoses(3);drawN(1)},{ex:1,sheet:'doctor',art:'100% 50%',cue:()=>doseCue(3),mv:'oath',up:U('Gain 3 Doses. Draw 2 cards. Once per fight.',()=>{addDoses(3);drawN(2)})}),
  herbs:K('Grind Herbs',0,'skill',3,'bag','c','Gain 1 Dose. Once per fight.',()=>addDoses(1),{ex:1,sheet:'doctor',art:'0% 100%',cue:()=>doseCue(1),mv:'heal',up:U('Gain 2 Doses. Once per fight.',()=>addDoses(2),{cue:()=>doseCue(2)})}),
  distill:K('Double Distill',1,'skill',3,'bag','u','Double your Doses, up to the cap. Gain 5 block.',()=>{addDoses(skill.doses);gain(5)},{sheet:'doctor',art:'50% 100%',cue:()=>skill.doses?doseCue(skill.doses):'No Doses to double',mv:'moon',up:U('Double your Doses, up to the cap. Gain 8 block.',()=>{addDoses(skill.doses);gain(8)})}),
  tonic:K('Dawn Tonic',2,'skill',3,'bag','r','Heal 4 HP. Gain 10 block. Once per fight.',()=>{heal(4);gain(10)},{ex:1,sheet:'doctor',art:'100% 100%',mv:'heal',up:U('Heal 6 HP. Gain 10 block. Once per fight.',()=>{heal(6);gain(10)})}),
  // Bard · Call and Response. While a card resolves, skill.last is still the type played before it.
  trumpet:K('Trumpet Call',1,'atk',4,'phrase','c','Deal 8 damage. If it follows a skill, gain 3 block.',()=>{hit(8);if(skill.last==='skill')gain(3)},{sheet:'bard',art:'0% 0%',cue:()=>skill.last==='skill'?'Follows a skill: +3 block':'',mv:'lance',up:U('Deal 11 damage. If it follows a skill, gain 3 block.',()=>{hit(11);if(skill.last==='skill')gain(3)})}),
  harp:K('Harp Song',1,'skill',4,'phrase','c','Gain 7 block. If it follows an attack, draw 1 card.',()=>{gain(7);if(skill.last==='atk')drawN(1)},{sheet:'bard',art:'50% 0%',cue:()=>skill.last==='atk'?'Follows an attack: draws 1':'',mv:'moon',up:U('Gain 10 block. If it follows an attack, draw 1 card.',()=>{gain(10);if(skill.last==='atk')drawN(1)})}),
  wren:K('Wren’s Chorus',0,'skill',4,'phrase','r','Gain 2 Beats. Draw 1 card. Once per fight.',()=>{addBeats(2);drawN(1)},{ex:1,sheet:'bard',art:'100% 0%',beats:2,mv:'oath',up:U('Gain 2 Beats. Draw 2 cards. Once per fight.',()=>{addBeats(2);drawN(2)})}),
  march:K('March',1,'atk',4,'phrase','c','Deal 5 damage twice.',()=>hit(5,2),{sheet:'bard',art:'0% 50%',mv:'crosscut',up:U('Deal 6 damage twice.',()=>hit(6,2))}),
  quickstep:K('Quickstep',0,'skill',4,'phrase','u','Gain 3 block and 1 Beat. Once per fight.',()=>{gain(3);addBeats(1)},{ex:1,sheet:'bard',art:'50% 50%',beats:1,mv:'dodge',up:U('Gain 5 block and 1 Beat. Once per fight.',()=>{gain(5);addBeats(1)})}),
  anthem:K('Lion’s Anthem',2,'atk',4,'phrase','r','Deal 14 damage, plus 4 for each Beat you hold.',()=>hit(14+4*skill.beats),{sheet:'bard',art:'100% 50%',cue:()=>skill.beats?`+${4*skill.beats} damage from ${skill.beats} Beat${skill.beats>1?'s':''}`:'No Beats held',mv:'lance',up:U('Deal 18 damage, plus 4 for each Beat you hold.',()=>hit(18+4*skill.beats))}),
  offering:K('Peace Offering',1,'skill',4,'phrase','c','Gain 8 block.',()=>gain(8),{sheet:'bard',art:'0% 100%',mv:'shield',up:U('Gain 11 block.',()=>gain(11))}),
  toll:K('Toll the Bell',1,'atk',4,'phrase','u','Deal 6 damage to every enemy.',()=>hit(6),{cleave:1,sheet:'bard',art:'50% 100%',mv:'lightning',up:U('Deal 8 damage to every enemy.',()=>hit(8))}),
  verse:K('Last Verse',2,'skill',4,'phrase','r','Gain 14 block. Fill your Beats. Once per fight.',()=>{gain(14);addBeats(artNums.beatCap)},{ex:1,sheet:'bard',art:'100% 100%',beats:4,mv:'wall',up:U('Gain 18 block. Fill your Beats. Once per fight.',()=>{gain(18);addBeats(artNums.beatCap)})}),
  // Beastmaster · The Wild Bond. skill.cmd: the companion sent this turn. skill.rest: the one resting from last turn.
  hawk:K('Stooping Hawk',1,'atk',5,'bond','c','Deal 8 damage. Pierce if the Falcon acted this turn.',()=>hit(8),{pierceIf:()=>skill.cmd==='falcon',sheet:'beastmaster',art:'0% 0%',cue:()=>skill.cmd==='falcon'?'Pierce: the Falcon acted':'',mv:'dive',up:U('Deal 11 damage. Pierce if the Falcon acted this turn.',()=>hit(11))}),
  glove:K('Falconer’s Glove',1,'skill',5,'bond','c','Gain 6 block, plus 3 if a companion acted this turn.',()=>gain(6+(skill.cmd?3:0)),{sheet:'beastmaster',art:'50% 0%',cue:()=>skill.cmd?`+3 block: the ${companions[skill.cmd][0]} acted`:'',mv:'shield',up:U('Gain 9 block, plus 3 if a companion acted this turn.',()=>gain(9+(skill.cmd?3:0)))}),
  flight:K('True Flight',2,'atk',5,'bond','r','Deal 20 damage. If the Falcon is resting, draw 1 card.',()=>{hit(20);if(skill.rest==='falcon')drawN(1)},{pierce:1,sheet:'beastmaster',art:'100% 0%',cue:()=>skill.rest==='falcon'?'The Falcon rests: draws 1':'',mv:'lance',up:U('Deal 25 damage. If the Falcon is resting, draw 1 card.',()=>{hit(25);if(skill.rest==='falcon')drawN(1)})}),
  greyrush:K('Grey Rush',1,'atk',5,'bond','c','Deal 8 damage. If the Wolf acted this turn, gain 4 block.',()=>{hit(8);if(skill.cmd==='wolf')gain(4)},{sheet:'beastmaster',art:'0% 50%',cue:()=>skill.cmd==='wolf'?'+4 block: the Wolf acted':'',mv:'charge',up:U('Deal 11 damage. If the Wolf acted this turn, gain 4 block.',()=>{hit(11);if(skill.cmd==='wolf')gain(4)})}),
  rearguard:K('Rear Guard',1,'skill',5,'bond','u','Gain 9 block. If the Bear acted this turn, draw 1 card.',()=>{gain(9);if(skill.cmd==='bear')drawN(1)},{sheet:'beastmaster',art:'50% 50%',cue:()=>skill.cmd==='bear'?'Draws 1: the Bear acted':'',mv:'wall',up:U('Gain 12 block. If the Bear acted this turn, draw 1 card.',()=>{gain(12);if(skill.cmd==='bear')drawN(1)})}),
  packhunt:K('Pack Hunt',2,'atk',5,'bond','r','Deal 12 damage to every enemy.',()=>hit(12),{cleave:1,sheet:'beastmaster',art:'100% 50%',mv:'claw',up:U('Deal 15 damage to every enemy.',()=>hit(15))}),
  recall:K('Recall',0,'skill',5,'bond','c','Ready the resting companion. Draw 1 card. Once per fight.',()=>{skill.rest=null;drawN(1)},{ex:1,sheet:'beastmaster',art:'0% 100%',cue:()=>skill.rest?`Readies the ${companions[skill.rest][0]}`:'No companion is resting',mv:'oath',up:U('Ready the resting companion. Draw 2 cards. Once per fight.',()=>{skill.rest=null;drawN(2)})}),
  leap:K('Hart’s Leap',1,'skill',5,'bond','u','Gain 6 block. Draw 1 card.',()=>{gain(6);drawN(1)},{sheet:'beastmaster',art:'50% 100%',mv:'dodge',up:U('Gain 9 block. Draw 1 card.',()=>{gain(9);drawN(1)})}),
  standard:K('Eagle Standard',2,'atk',5,'bond','r','Deal 16 damage. Gain 1 energy next turn.',()=>{hit(16);nextEnergy++},{sheet:'beastmaster',art:'100% 100%',mv:'lance',up:U('Deal 20 damage. Gain 1 energy next turn.',()=>{hit(20);nextEnergy++})}),
  // Shared bestiary cards: any hero can draft these. Art in marginalia.webp.
  quarrel:K('Quarrel',1,'atk',-1,'bestiary','c','Deal 6 damage. Draw 1 card.',()=>{hit(6);drawN(1)},{pierce:1,mv:'boltShot',up:U('Deal 9 damage. Draw 1 card.',()=>{hit(9);drawN(1)})}),
  rush:K('Tusk Rush',2,'atk',-1,'bestiary','u','Deal 13 damage to every enemy. Gain 8 block.',()=>{hit(13);gain(8)},{cleave:1,mv:'charge',up:U('Deal 17 damage to every enemy. Gain 10 block.',()=>{hit(17);gain(10)})}),
  pike:K('Pike Guard',1,'atk',-1,'bestiary','c','Deal 3 damage. Gain 8 block.',()=>{hit(3);gain(8)},{mv:'thrust',up:U('Deal 5 damage. Gain 11 block.',()=>{hit(5);gain(11)})}),
  shell:K('Shell Keep',2,'skill',-1,'bestiary','u','Gain 13 block. Draw 1 card.',()=>{gain(13);drawN(1)},{mv:'fortify',up:U('Gain 17 block. Draw 1 card.',()=>{gain(17);drawN(1)})}),
  tithe:K('Tithe',1,'skill',-1,'bestiary','u','Gain 4 block. Draw 2 cards.',()=>{gain(4);drawN(2)},{mv:'oath',up:U('Gain 7 block. Draw 2 cards.',()=>{gain(7);drawN(2)})}),
  swoop:K('Red Dive',3,'atk',-1,'bestiary','r','Deal 29 damage.',()=>hit(29),{mv:'dive',up:U('Deal 38 damage.',()=>hit(38))}),
  // The Court Jester's temporary card. Never enters the deck, can't be upgraded or copied, ignores Echo.
  laugh:K('Last Laugh',1,'atk',-1,'wager','b','Deal 6 damage to the Jester and cancel his +9 wager. Gone at the end of the turn.',()=>{const j=foes.find(f=>f.o.jester&&f.hp>0);if(j){T=j;hit(6);if(intentOf(j)[0]==='Fool’s Wager')j.intent=[j.intent[0],j.intent[1]-9,j.intent[2]]}},{tok:1,laugh:1,mv:'knife'}),
  // Curses from the Cursed Abbey. They take a draw, can't be played and discard as usual.
  // The first time each one is drawn in a fight it costs something (see sting). art: cell in abbey-items.webp.
  shackles:K('Shackles',0,'curse',-1,'curse','b','Unplayable. The first time you draw it in a fight, lose up to 4 block.',()=>{},{curse:1,art:'0% 50%'}),
  hunger:K('Hunger',0,'curse',-1,'curse','b','Unplayable. The first time you draw it in a fight, lose 2 HP, never below 1.',()=>{},{curse:1,art:'50% 50%'}),
  bookworm:K('Bookworm',0,'curse',-1,'curse','b','Unplayable. The first time you draw it in a fight, lose 1 gold.',()=>{},{curse:1,art:'100% 50%'})
}
// Deck IDs. A plain ID is the printed card. + marks the gilded upgrade and * the alternate edition (starter types).
// A margin note adds @, the note and a serial that makes that physical copy unique: cut*@shell3.
// Old saves only hold plain and + IDs, which read as before.
function parseId(id){const m=/^([a-z]+)([+*]?)(?:@([a-z]+)(\d+))?$/.exec(id);return {base:m[1],ed:m[2],note:m[3]||null,serial:m[4]?+m[4]:0}}
function cd(id){
  const {base:b,ed,note}=parseId(id),base=cards[b]
  const c=ed==='+'?{...base,...base.up,n:base.n+'+',plus:true,up:null,alt:null}:ed==='*'?{...base,...base.alt,alternate:true,up:null,alt:null}:base
  return note?{...c,note}:c
}
const baseId=id=>parseId(id).base
// Either edition closes a copy to further illumination.
const canUpgrade=id=>{const p=parseId(id);return !p.ed&&!!cards[p.base].up}
const hasAlt=id=>{const p=parseId(id);return !p.ed&&!!cards[p.base].alt}
// The same copy in another edition, keeping its note.
const edition=(id,ed)=>{const p=parseId(id);return p.base+ed+(p.note?'@'+p.note+p.serial:'')}
// A printed copy keeps the edition but not the handwriting.
const plainCopy=id=>{const p=parseId(id);return p.base+p.ed}
const nextSerial=()=>1+Math.max(0,...deck.map(id=>parseId(id).serial))
const annotate=(id,note)=>plainCopy(id)+'@'+note+nextSerial()
// An exact copy (the Mirror Pool) keeps the note as a new physical copy with its own serial.
const exactCopy=id=>{const p=parseId(id);return p.note?annotate(id,p.note):id}
// The press never copies or annotates temporary cards or curses.
const pressable=id=>!cd(id).tok&&!cd(id).curse
// Margin notes: name, cell in press-notes.webp, rules. Each fires once per fight, on the first manual play of its copy.
const notes={
 rose:['Rose','0% 0%','Deal 3 damage to the enemy this card struck, if it still stands.'],
 shell:['Shell','50% 0%','Gain 4 block.'],
 feather:['Feather','100% 0%','Draw 1 card.'],
 dragon:['Dragon','0% 100%','Gain 5 gold.'],
 moon:['Moon','50% 100%','Gain 1 energy next turn.'],
 grapes:['Grapes','100% 100%','Heal 2 HP.']
}
let inked=new Set()
// Curse penalties: each curse copy stings once per fight, on its first draw. stingNote collects the log line.
let stung=new Set(),stingNote=''
function sting(id){
  const c=cd(id)
  if(!c.curse||stung.has(id))return
  stung.add(id)
  const k=baseId(id)
  // Direct losses: no attack, damage or hero triggers (Blood Vow, Bleeding Heart, Crown of Thorns).
  if(k==='shackles'){const b=Math.min(4,block);block-=b;stingNote+=` Shackles: −${b} block.`}
  if(k==='hunger'){const l=Math.min(2,Math.max(0,hp-1));hp-=l;stingNote+=` Hunger: −${l} HP.`}
  if(k==='bookworm'){const g=Math.min(1,gold);gold-=g;stingNote+=` Bookworm: −${g} gold.`}
}
const takeSting=()=>{const t=stingNote;stingNote='';return t}
function curseLine(id){
  if(!cd(id).curse||phase!=='battle')return ''
  return `<span class="curse-state ${stung.has(id)?'used':''}">${stung.has(id)?'Penalty spent this fight':'Penalty on first draw'}</span>`
}
// Potions: name, sheet, cell, rules. Rose Cordial, Midnight Tonic and Basilisk Venom are the bottom row of chronicle.webp,
// Amber Ward, Frostwater and Featherwine the top row of abbey-items.webp.
const bottles={
 rose:['Rose Cordial','chronicle','0% 100%','Heal up to 9 HP.'],
 tonic:['Midnight Tonic','chronicle','50% 100%','Gain 2 energy this turn.'],
 venom:['Basilisk Venom','chronicle','100% 100%','Deal 12 damage to one enemy, ignoring armor and a raised pavise.'],
 amber:['Amber Ward','abbey','0% 0%','Gain 12 block.'],
 frost:['Frostwater','abbey','50% 0%','Apply 3 frost to every enemy.'],
 wine:['Featherwine','abbey','100% 0%','Draw up to 3 cards.']
}
// The belt: two slots kept with the run. sipped: a potion was used this player turn.
let belt=[null,null],sipped=false
// The run's look (snapshotted at its start) and the seals it began with, for the Book of Deeds panels.
let look='base',sealsAtStart=[],sealsShown=[]
// Per-fight trophy state, and draws made while a card resolves (casting) for the Cockatrice and the Eye Feather.
let tuskSpent=false,eyeSpent=false,cardDraws=0,casting=false,drawsBefore=0
// Cursed Abbey relic numbers in one place: Courier's Spur turns, Silver Supper healing, Watchful Codex turns.
const bargainNums={spur:[2,3],supper:3,codex:t=>t%2===0}
const bottleIcon=(k,cls='')=>`<span class="bottle-art ${bottles[k][1]} ${cls}" aria-hidden="true" style="background-position:${bottles[k][2]}"></span>`
// Runs after the whole play, before victory. Never from Echo, the Mirror, discards, Sly or hero abilities, which don't come through here.
function readNote(id,c,struck){
  if(!c.note||inked.has(id)||hp<=0)return ''
  inked.add(id)
  const k=c.note
  if(k==='rose'){if(struck.hp<=0)return ' Rose note: its target has fallen.';const t=T;T=struck;const d=pierce(3);T=t;return ' Rose note: '+d+' damage.'}
  if(k==='shell')block+=4
  if(k==='feather')drawN(1)
  if(k==='dragon')gold+=5
  if(k==='moon')nextEnergy++
  if(k==='grapes'){const got=heal(2);return got?' Grapes note: +'+got+' HP.':' Grapes note: you are already at full HP.'}
  return ' '+notes[k][0]+' note: '+notes[k][2].toLowerCase().replace(/\.$/,'')+'.'
}
const noteIcon=(k,cls='')=>`<span class="note-art ${cls}" aria-hidden="true" style="background-position:${notes[k][1]}"></span>`
// The note line on a card face, below the rules, with a separate status in a fight.
function noteLine(id){
  const k=parseId(id).note
  if(!k)return ''
  const used=phase==='battle'&&inked.has(id)
  return `<span class="margin ${used?'used':''}">${noteIcon(k)}<span><span class="note-name">${notes[k][0]} note</span> ${notes[k][2]} Once per fight.${phase==='battle'?`<span class="note-state">${used?'Used this fight':'Ready'}</span>`:''}</span></span>`
}
const rarities={b:'Starter',c:'Common',u:'Uncommon',r:'Rare'}
const keywords={
  Valor:'Each hit from your attacks deals 1 more damage per Valor.',
  Burn:'Deals its amount before the enemy attacks, then fades by 1.',
  Frost:'Each enemy attack deals 1 less damage per frost. Fades by 1 after each enemy attack.',
  Mark:'Each hit from your attacks deals 1 more damage per Mark. Mark never fades.',
  Sly:'Triggers when the card is discarded without being played, including at the end of your turn.',
  Power:'Played once. Lasts for the rest of the fight.',
  Cleave:'The attack hits every enemy.',
  Pierce:'The attack ignores armor and a raised pavise.',
  Protect:'While a guard’s pavise is raised, attacks aimed at his allies strike him instead.',
  Doses:'The Plague Doctor’s store, kept between turns up to 5. Spend 2 on a Poultice or 4 on a Black Draught.',
  Beats:'The Bard earns one each time an attack follows a skill or a skill follows an attack. Kept between turns up to 4.',
  Companions:'The Beastmaster sends the Falcon, the Bear or the Wolf once a turn. The one sent rests through the next turn.'
}
let hero,deck,hp,stage,energy,block,turn,played,hand,pile,discard,phase,choices,log
// Per-fight state for the hero strategies.
let valor,lost,P,echo,nextEnergy,turnEnergy,absorbed,sleight,cleaving,piercing
function show(html){
  modal.querySelector('article').innerHTML=html
  if(!modal.open)modal.showModal()
  modal.scrollTop=0
}
document.querySelector('#help').onclick=()=>show('<h2>How to play</h2><p>Choose a hero and follow the gold-rimmed stops up the map to defeat the guardian of the King’s Road, take the Crown Road to its master, then climb to the Last Scriptorium, where the Author waits. The map shows which boss waits at the end of each road. Tap a card to play it. The red tab shows its energy cost. You get 3 energy each turn.</p><p>Check the enemy’s next attack. Block absorbs damage for one turn. Burn hurts the enemy before it attacks, then drops by 1.</p><p>End your turn to discard your hand and draw five more. The discard pile reshuffles when needed. Win a duel for gold and a card. Elites also grant relics. Visit abbeys to heal, erase a card or illuminate one. Vaults offer relics and scribes offer free cards. Merchants sell cards, relics and erasures for gold, and wayside stops hold small stories with choices. Your run saves after every stop, so you can close the page and continue later.</p><p>When more than one enemy appears, tap an enemy, or Tab to it and press Enter, to aim your attacks. Arrow keys switch targets. A raised pavise sends attacks on the guard’s allies to the guard; Pierce gets past it and Cleave hits every enemy.</p><p>Each hero has an ability beside their portrait, used once per turn at no energy cost: the Knight spends Resolve earned by blocking blows, the Wizard casts a spell woven from two schools of magic, and the Thief spends the Combo built by playing cards. Tap it to see the choices.</p><p>The Travelling Company joins the road with three more heroes. The Plague Doctor banks Doses from cards for a Poultice or a Black Draught. The Bard earns a Beat each time an attack follows a skill or a skill follows an attack, then spends them on a Refrain or a Finale. The Beastmaster sends the Falcon, the Bear or the Wolf each turn; the one sent rests through the next turn.</p><p>Each enemy shows its intent for the turn; a Bone Cantor spends a turn raising its fallen Levy unless you stop it, the Rat King’s court flees when he falls, and the Mad Illuminator’s imps dissolve with him. On a Redaction turn the Author marks the leftmost card in your hand: play it that turn or it is sealed until his next turn ends. Before the final battle you take one material for the Author’s fight: Gold Leaf gives you 12 extra block on your first turn, Scarlet Ink starts him with 6 burn, and Binder’s Shears stop his first Redaction from marking a card.</p><p>Each starting card has two illuminated editions: the gilded card or an alternate edition with its own rules. A Printing House on the King’s Road and the Crown Road prints a copy of a card for 65 gold or writes a margin note on one for 35. A note works on that copy’s first play in each fight.</p><p>Two new stops sit on the King’s Road and the Crown Road. The Alchemist gives a free potion and sells one more for 30 gold; your belt holds two, and in a fight you can use one each turn for no energy. The Cursed Abbey offers a relic bound to a curse card, or lifts a curse you already carry.</p><p>Some stops carry a second choice, shown with a small badge: the Gambler’s higher or lower, the Tournament’s three duels, the Ruined Library’s cards from other heroes, and in Act II a roaming beast to hunt for its trophy. Choosing the stop shows both before you commit.</p><p>Every act boss has a second form. When a boss fight brings it to half HP or less (the tick on its health bar), it turns a page as soon as the card or blow that did it has finished: the picture changes, and from its next turn one signature attack grows unless you answer it. The rule is shown when the fight starts, and the attack shows its counter beside it, for example Inferno 29 · Play 1 more Attack to remove 4.</p><p>Every fight takes place on its road’s battlefield, under its own weather. After the first day, the weather sets one rule for turn 3 of each fight, shown under the turn number from the start: Briars on the King’s Road, Broken Lance at the Tournament, Hot Coals on the Crown Road, Whiteout in the Wild Hunt, Ink Spill in the Last Scriptorium and Eclipse against the Author. On turn 3 it shows what ending the turn would do; Block changes once, when you end it.</p><p>Each hero drafts only their own cards. The Knight, the Wizard and the Thief build around three strategies each; mix them, as the strongest decks join two together. Each member of the Travelling Company has one strategy built around their ability.</p>'+Object.entries(keywords).map(([k,v])=>'<p><b>'+k+'.</b> '+v+'</p>').join(''))
document.querySelector('#home').onclick=()=>{
  if(resolving)return
  if(!['title','menu','finished'].includes(phase)) show('<p>Abandon this run?</p><button data-action="abandon">Return to title</button> ')
  else title()
}
// Double Ink. A lead keeps their normal deck. The second hand writes temporary
// cards, using existing plates and the same combat pipeline as drafted cards.
let partner=-1
const signatures=[
 ['bastion','Gatehouse','Gain 8 block.',()=>gain(8)],
 ['pennant','Raise the Standard','Gain 1 Valor.',()=>valor++],
 ['cinderline','Live Coals','Apply 6 burn.',()=>addBurn(6)],
 ['rime','Cold Glass','Apply 5 frost.',()=>addFrost(5)],
 ['pinpoint','Pinpoint','Apply 2 Mark.',()=>addMark(2)],
 ['escape','Back Alley','Gain 4 block. Draw 1 card.',()=>{gain(4);drawN(1)}],
 ['leech','Leechcraft','Deal 4 damage. Heal 1 HP.',()=>{hit(4);heal(1)}],
 ['quicktonic','Quick Tonic','Gain 4 block and 1 energy next turn.',()=>{gain(4);nextEnergy++}],
 ['chorus','Chorus','Deal 3 damage twice.',()=>hit(3,2)],
 ['encoreline','Second Verse','Draw 2 cards.',()=>drawN(2)],
 ['talons','Talon Sweep','Deal 4 damage to every enemy.',()=>hit(4),{cleave:1}],
 ['den','Bear’s Den','Gain 5 block. Gain 4 more if you have no block.',()=>gain(block?5:9)]
]
for(const [i,[id,name,desc,fx,flags]] of signatures.entries()){
 const h=Math.floor(i/2),plate=heroes[h][5+i%2]
 cards[id]=K(name,0,(i===0||i%2===1)?'skill':'atk',h,'signature','b',desc,fx,{tok:1,plate,mv:cards[plate].mv,...flags})
}
const pairIds=h=>signatures.slice(h*2,h*2+2).map(s=>s[0])
const inkRules='Play four non-token cards in a fight to fill the inkwell. Spend it to add one of two signatures to your hand. Ink lasts between turns. Signatures vanish when played or discarded.'
function pairMenu(lead=-1){
 phase='menu'
 const choosing=lead>=0
 main.innerHTML=`<small>Double Ink · ${choosing?'II':'I'} of II</small><h1>${choosing?'Who writes beside the '+heroes[lead][0]+'?':'Choose your lead'}</h1>
 <p>${choosing?inkRules:'One player, two heroes. Your lead brings the deck, relic and ability. Your partner writes extra cards. Enemies have 15% more HP. This mode has its own save and plays at base difficulty.'}</p>
 ${store.get(DUO)?'<p>Choosing a partner replaces your saved Double Ink tale.</p>':''}
 <div class="choices"><button data-action="${choosing?'duo':'title'}">${choosing?'Change lead':'Back to title'}</button></div>
 <div class="grid">`+heroes.map(([name,max,color,trait,desc],i)=>i===lead?'':`
 <button class="hero paper" style="--color:${color}" data-action="${choosing?'pair':'lead'}" data-index="${choosing?lead*heroes.length+i:i}">
 <span class="portrait"><img src="assets/${heroArt(i,chosenLook(i))}.webp" alt=""></span><h2>${name}</h2>
 ${choosing?pairIds(i).map(id=>`<span style="display:block;margin-top:8px"><b>${cards[id].n}</b><br>${cards[id].t}</span>`).join(''):`<small>${max} HP · ${trait}</small><span>${desc}</span><em class="ways">${heroArts[i].hint}</em>`}
 </button>`).join('')+'</div>'
 window.scrollTo(0,0)
}
function inkControl(){
 if(partner<0)return ''
 const ready=skill.ink===4
 return `<button class="${ready?'action':''}" style="padding:4px 9px;margin-left:5px;white-space:nowrap" data-action="ink" aria-label="${heroes[partner][0]} signatures, ${skill.ink} of 4 ink">Ink<br>${ready?'Write':skill.ink+'/4'}</button>`
}
function openInk(){
 if(phase!=='battle'||partner<0||resolving)return
 const why=skill.ink<4?'Ink '+skill.ink+'/4':hand.length>=10?'Make space in your hand.':'Choose a signature'
 show(`<small>Double Ink · ${heroes[partner][0]}</small><h2>${why}</h2><p>${inkRules} Weather can raise the cost to play them.</p><div class="hand">`+
 pairIds(partner).map((id,i)=>card(id,i,canWrite()?'write':'read')).join('')+'</div>')
}
function canWrite(){return phase==='battle'&&partner>=0&&!resolving&&myTurn&&skill.ink===4&&hand.length<10}
function writeSignature(i){
 if(!canWrite())return
 const id=pairIds(partner)[i]
 if(!id)return
 skill.ink=0
 hand.unshift(id)
 if(redact.at>=0)redact.at++
 log=heroes[partner][0]+' added '+cards[id].n+' to your hand.'
 modal.close()
 main.querySelector('.combat-hand').scrollLeft=0
 saveFight()
 render()
}

function menu(){
  phase='menu'
  main.innerHTML='<small>The Dragon Chronicle</small><h1>Choose your champion</h1><p>Follow the King’s Road and reclaim the royal manuscript.'+(saved()?' Starting a new tale replaces the one in progress.':'')+'</p><div class="grid">'+heroes.map(([name,max,color,trait,desc],i)=>{
    const top=unlocked(i),lvl=Math.min(chosenAsc(i),top)
    return `<div class="pick"><button class="hero paper" style="--color:${color}" data-action="start" data-index="${i}"><span class="portrait"><img src="assets/${heroArt(i,chosenLook(i))}.webp" alt=""></span><h2>${name}</h2><small>${trait} · ${max} HP</small><span>${desc}</span><em class="ways">${heroes[i][7].map(s=>s[1]).join(' · ')}</em><span class="hero-art">${emblem(i)}<span><b>${heroArts[i].name}</b><br>${heroArts[i].hint}</span></span></button>`+
    (top?`<div class="ascend"><button data-action="ascdown" data-index="${i}" ${lvl?'':'disabled'} aria-label="Lower ascension">◀</button><span>Ascension ${lvl}</span><button data-action="ascup" data-index="${i}" ${lvl<top?'':'disabled'} aria-label="Raise ascension">▶</button></div><p class="asctext">${lvl?ascensions[lvl-1]+(lvl>1?' Plus every lower level.':''):'No ascension. Win at the highest level you have unlocked to climb.'}</p>`:'')+'</div>'}).join('')+'</div><button class="action" data-action="archive">Browse cards &amp; relics</button>'
}
function start(i,second=-1){
  partner=second
  heroIndex=i;hero=heroes[i];asc=partner>=0?0:Math.min(chosenAsc(i),unlocked(i))
  maxHP=hero[1]-(asc>=5?5:0);hp=maxHP;stage=battles=0;owned=[starterOf(i)];gold=99;tally={duels:0,elites:0,bosses:[]};act=1;removeCost=75;seen=[];belt=[null,null]
 look=chosenLook(i);sealsAtStart=profile().seals.slice();sealsShown=[]
  road=generate();trail=[];node=null
  deck=['cut','cut','cut','cut','guard','guard','guard',hero[5],hero[5],hero[6]]
  chart()
}
function shuffle(items){
  const a=items.slice()
  for(let i=a.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[a[i],a[j]]=[a[j],a[i]]
  }
  return a
}
// Builds one enemy at the fight's scaling. Summoned and raised enemies get fresh statuses.
function makeFoe(id,start){
  const [name,base,hits,,o={}]=beasts[id],{scale,bump,tough,many}=scaling
  // Damage grows along the road. Fights with several enemies grow at half the rate, since every enemy adds it.
  const lift=n=>n?n+Math.floor(scale/(many?4:2))+bump:0
  const max=Math.round((base+scale*(many?3:4))*tough)
  const moves=hits.map(([label,n,move])=>[label,lift(n),move])
  // A summoner that can't call shows its fallback instead: the Rat King's Swipe, the Illuminator's Spatter.
  const fallback=o.swipe?['Swipe',lift(o.swipe),'claw']:o.calls?moves.find(h=>h[0]===o.calls.fallback):null
  return {uid:'e'+(uidNext++),id,name,max,hp:max,o,hits:moves,fallback,
    burn:start&&has(8)?5:0,frost:start&&has('crown')?5:0,mark:start&&has('horn')?3:0,armor:0,raised:!!o.guard,
    called:0,chargeLow:o.boar?['Charge',lift(12),'charge']:null,rootDmg:0,steelLow:o.knight?['Open Steel',lift(12),'axe']:null,penalty:0,broken:false,
    second:stage===2&&!!secondForms[id],turned:false,justTurned:false,sigOn:false,sigLocked:null}
}
// The fighter for this stop: the Tournament's current round or the hunted beast when that was chosen.
const foeId=()=>node.took==='alt'&&node.alt==='tournament'?bouts[(node.tourney||{round:0}).round]:node.took==='alt'&&node.hunt?node.hunt:node.enemy
// Weather on the Road: each fight's battlefield, its weather and its turn-three rule.
// cell: the emblem in road-signs.webp and the sprite in road-motes.webp (3 × 2, in this order). Art in assets/expansion/arena-*.webp.
const battlefields={
 orchard:{name:'The King’s Road',weather:'Drifting leaves',rule:'Briars',cell:'0% 0%',mote:'leaf',
   text:'Play an Attack on turn 3, or lose up to 2 Block when you end it.'},
 lists:{name:'The Lists',weather:'Streamers',rule:'Broken Lance',cell:'50% 0%',mote:'ribbon',
   text:'Play two Attacks on turn 3 to gain 4 Block when you end it.'},
 crown:{name:'The Crown Road',weather:'Rising embers',rule:'Hot Coals',cell:'100% 0%',mote:'ember',
   text:'End turn 3 with 1 or more Energy, or lose up to 4 Block.'},
 hunt:{name:'Moon Wood',weather:'Flurries',rule:'Whiteout',cell:'0% 100%',mote:'snow',
   text:'Play at most two cards on turn 3 to gain 5 Block when you end it.'},
 scriptorium:{name:'The Last Scriptorium',weather:'Falling ink',rule:'Ink Spill',cell:'50% 100%',mote:'ink',
   text:'On turn 3, the fourth card you play costs 1 more Energy.'},
 author:{name:'The Star Vault',weather:'Floating feathers',rule:'Eclipse',cell:'100% 100%',mote:'feather',
   text:'Play exactly three cards on turn 3 to gain 6 Block when you end it.'}
}
// The brief's proposed numbers: the rule's turn, Briars' loss, Broken Lance's attacks and block, Hot Coals' loss,
// Whiteout's most cards and block, Ink Spill's card and surcharge, Eclipse's exact cards and block.
const weatherNums={day:3,briars:2,lance:[2,4],coals:4,whiteout:[2,5],ink:[3,1],eclipse:[3,6]}
// field: this fight's battlefield. fieldRule: false on Act I day one, which has the scene but no rule.
let field='orchard',fieldRule=false
// Chosen once per fight from the stop actually fought: the Author, then the Tournament and the Hunt on the same terms as foeId(), then the act.
// A route the player declined never changes the scene.
function fieldFor(){
  if(foeId()==='author')return 'author'
  if(node.took==='alt'&&node.alt==='tournament')return 'lists'
  if(node.took==='alt'&&node.hunt)return 'hunt'
  return ['orchard','crown','scriptorium'][Math.min(act,3)-1]
}
const weatherDue=()=>phase==='battle'&&fieldRule&&turn===weatherNums.day
// Ink Spill: the surcharge comes from the number of cards already played this turn. The card itself never changes.
const surcharge=()=>field==='scriptorium'&&weatherDue()&&played===weatherNums.ink[0]?weatherNums.ink[1]:0
const costOf=id=>{const c=cd(id);return c.c+(c.curse?0:surcharge())}
// What the rule would do if the turn ended now. Used for the live forecast and, once, when End Turn locks.
function weatherEnd(){
  if(!weatherDue())return null
  const N=weatherNums,cards=n=>n+(n===1?' card':' cards')+' played',lose=n=>({delta:-Math.min(n,block),risk:true})
  switch(field){
   case 'orchard':return attacks?{delta:0,state:'An Attack cut a way through',want:'No Block lost'}:{...lose(N.briars),state:'No Attack yet'}
   case 'lists':return attacks>=N.lance[0]?{delta:N.lance[1],state:`${attacks} Attacks played`}:{delta:0,state:`${attacks} of ${N.lance[0]} Attacks`,want:`Play ${N.lance[0]-attacks} more for +${N.lance[1]} Block`}
   case 'crown':return energy>=1?{delta:0,state:`${energy} Energy left`,want:'End now: no Block lost'}:{...lose(N.coals),state:'No Energy left'}
   case 'hunt':return played<=N.whiteout[0]?{delta:N.whiteout[1],state:cards(played)}:{delta:0,state:cards(played),want:`Too many for the +${N.whiteout[1]} Block`}
   case 'scriptorium':return {delta:0,ink:true,state:played<N.ink[0]?`${cards(played)} · the fourth costs ${N.ink[1]} more`:played===N.ink[0]?`Your next card costs ${N.ink[1]} more Energy`:'The spill has dried'}
   case 'author':return played===N.eclipse[0]?{delta:N.eclipse[1],state:cards(played)}:{delta:0,state:cards(played),want:played<N.eclipse[0]?`Play ${N.eclipse[0]-played} more for +${N.eclipse[1]} Block`:`More than ${N.eclipse[0]}: no Block`}
  }
  return null
}
// The forecast beside the turn number, from turn 1 until the rule's turn ends. Never over the foes or a Redaction mark.
function weatherNote(){
  if(!fieldRule||turn>weatherNums.day)return ''
  const f=battlefields[field],sign=`<span class="road-sign" style="background-position:${f.cell}" aria-hidden="true"></span>`
  if(!weatherDue())return `<p class="sky-note">${sign}<span><b>Turn ${weatherNums.day} · ${f.rule}.</b> ${f.text}</span></p>`
  const o=weatherEnd(),now=o.ink?'':o.delta>0?`End now for +${o.delta} Block`:o.delta<0?`End now: lose ${-o.delta} Block`:o.risk?'End now: no Block to lose':o.want
  // Projected Block is shown on its own whenever the rule would change it.
  return `<p class="sky-note live">${sign}<span><b>${f.rule}</b> · ${o.state}${now?' · '+now:''}${o.delta?`<span class="sky-block">Block ${block} → ${block+o.delta}</span>`:''}</span></p>`
}
// The weather behind the fighters: six staggered sprites in the outer bands. Each render takes its phase from one clock,
// so redrawing after a card never restarts it. The clock stops while the tab is hidden; reduced motion shows them still.
const motes={leaf:11,ribbon:14,ember:7,snow:12,ink:5,feather:16}
const moteSpots={leaf:[[3,-8],[10,-8],[17,-8],[82,-8],[89,-8],[96,-8]],ribbon:[[-12,3],[-12,8],[-12,13],[-12,5],[-12,10],[-12,15]],ember:[[4,100],[11,100],[18,100],[81,100],[88,100],[95,100]],
 snow:[[1,-8],[8,-8],[15,-8],[78,-8],[85,-8],[92,-8]],ink:[[5,-8],[13,-8],[21,-8],[79,-8],[87,-8],[95,-8]],feather:[[4,-10],[12,-10],[20,-10],[80,-10],[88,-10],[96,-10]]}
const moteRest=[[6,14],[14,38],[19,62],[84,22],[91,46],[96,70]]
let skyClock={hiddenAt:0,away:0}
const skyTime=()=>((skyClock.hiddenAt||performance.now())-skyClock.away)/1000
document.addEventListener('visibilitychange',()=>{
  if(document.hidden)skyClock.hiddenAt=performance.now()
  else if(skyClock.hiddenAt){skyClock.away+=performance.now()-skyClock.hiddenAt;skyClock.hiddenAt=0}
  document.documentElement.classList.toggle('sky-paused',document.hidden)
})
function weatherLayer(){
  const f=battlefields[field],k=f.mote,still=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,d=motes[k],t=skyTime()
  return `<div class="weather sky-${k}" aria-hidden="true">`+moteSpots[k].map(([x,y],i)=>{
    if(still){const [rx,ry]=k==='ribbon'?[8+i*15,4+i%3*5]:moteRest[i];return `<span class="still" style="left:${rx}%;top:${ry}%;background-position:${f.cell}"></span>`}
    return `<span style="left:${x}%;top:${y}%;background-position:${f.cell};animation-duration:${d}s;animation-delay:-${((t+i*d/6)%d).toFixed(2)}s"></span>`}).join('')+'</div>'
}
function fight(){
  phase='battle'
  block=0
  const who=foeId(),members=groups[who]?groups[who].members:[who]
  // Bosses and set pieces keep their numbers. Act III's Crown Road fights start where the Crown Road ended.
  const set=stage===2||(beasts[members[0]][4]||{}).set
  scaling={scale:set?0:node.r+(acts[act-1].lift||0),bump:[asc>=2?1:0,asc>=7?2:0,asc>=10?3:0][stage],tough:(partner>=0?1.15:1)*[1,asc>=1?1.15:1,asc>=3?1.15:1][stage],many:members.length>1}
  uidNext=0;raise='none';bellRung=false;fallNote='';graceOpen=false;freshArts();freshRedact();inked=new Set();stung=new Set();stingNote='';sipped=false;tuskSpent=false;eyeSpent=false;cardDraws=0;casting=false
  foes=members.map(id=>makeFoe(id,true))
  for(const e of foes)sight(e.id)
  field=fieldFor();fieldRule=!(act===1&&node.r===0)
  // The day-4 material only counts in the final battle. It is read from the stop visited on the map.
  material=act===acts.length&&stage===2&&(trail.find(n=>n.material)||{}).material||null;matSpent=false;shorn=0
  if(material==='ink'){foes[0].burn+=6;matSpent=true}
  T=foes[0];fallen=null;turn=0
  // Doses and Beats start each fight at 0, then the starting relic adds one.
  if(has('brooch'))addDoses(artNums.brooch)
  if(has('lute'))addBeats(artNums.lute)
  valor=has('lion')?2:0;lost=nextEnergy=0;echo=0;mirror=has('mirror')
  P={fortress:0,vow:0,shirt:0,bloodvow:0,everburn:0,font:0,permafrost:0,cuts:0,cutpurse:0,hunter:0}
  pile=shuffle(deck);discard=[];hand=[];log=groups[who]?groups[who].tip:tipOf(members[0],foes[0])
  const second=foes.find(e=>e.second);if(second)log+=` At half HP it becomes ${secondForms[second.id].form}: ${ruleOf(second.id,second)}`
  begin()
}
function begin(){
  turn++;played=0;attacks=0;echo=0;myTurn=true;thorned=false
  skill.used=false;skill.combo=0;skill.spent=false;skill.cast=false
  // The Bard's phrase restarts each turn; last turn's companion rests through this one.
  skill.last=null;skill.rest=skill.cmd;skill.cmd=null
  energy=turnEnergy=3+P.font+(turn===1&&has(7)?1:0)+(has('courier')&&bargainNums.spur.includes(turn)?1:0)+nextEnergy;nextEnergy=0
  sipped=false
  if(!P.fortress)block=has('rampart')?Math.min(block,10):0
  block+=(has(0)?2:0)+(turn===1&&has(3)?6:0)
  valor+=P.vow
  for(const e of alive()){if(P.permafrost)addFrost(P.permafrost,e);if(P.hunter)addMark(P.hunter,e)}
  for(const e of alive()){e.fresh=false;e.intent=chooseIntent(e);e.sigOn=!!(e.turned&&e.intent[0]===secondForms[e.id].sig);e.sigLocked=null}
  healedTurn=0
  // A sealed card returns to the discard pile before the draw that follows the next enemy phase. Tokens just vanish.
  if(redact.state==='sealed'&&turn>=redact.until){if(!cd(redact.card).tok)discard.push(redact.card);freshRedact()}
  const wager=alive().some(e=>e.o.jester&&intentOf(e)[0]==='Fool’s Wager')
  const want=(turn===1&&has(4)?6:5)+P.shirt+(has('dice')?1:0)+(has('codex')&&bargainNums.codex(turn)?1:0)
  // The hand limit is 10, with a slot kept for the Jester's Last Laugh.
  draw(Math.max(0,Math.min(want,10-hand.length-(wager?1:0))))
  if(wager)hand.push('laugh')
  if(has('belt'))give('knife')
  if(P.shirt){lose(2*P.shirt);energy+=P.shirt;turnEnergy+=P.shirt}
  // Redaction marks the leftmost card after the draw, unless Binder's Shears cut the first one.
  if(hand.some(id=>!cd(id).curse)&&!redact.state&&alive().some(e=>e.o.author&&intentOf(e)[0]==='Redaction')){
    if(material==='shears'&&!matSpent){matSpent=true;shorn=turn;log+=' Binder’s Shears cut the Redaction: no card is marked.'}
    // The mark goes on the leftmost card that could be played: never a curse.
    else redact.at=hand.findIndex(id=>!cd(id).curse)
  }
  if(turn===1&&material==='leaf'){block+=12;matSpent=true}
  if(turn===2&&has('antler'))block+=6
  log+=takeSting()+turnPages()
  saveFight()
  render()
}
// Combat helpers used by card effects and relics. Damage and statuses land on T.
function pierce(raw){
  retarget()
  const stop=piercing?0:Math.min(raw,T.armor)
  T.armor-=stop;absorbed+=stop;damageFoe(T,raw-stop)
  if(T.o.knight&&stop>0&&T.armor===0&&intentOf(T)[0]==='Raven Guard'&&!T.broken){T.broken=true;fallNote+=' The raven guard breaks: Open Steel will deal '+T.steelLow[1]+'.'}
  return raw-stop
}
// Repeated hits move on to the next living enemy if the target falls. Cleave hits each enemy in turn.
function hit(base,times=1){
  if(cleaving){const aim=T;let d=0;for(const e of alive()){T=e;d+=strike(base,times)}T=aim;return d}
  return strike(base,times)
}
function strike(base,times){
  let dealt=0
  for(let k=0;k<times;k++){
    if(T.hp<=0){retarget();if(T.hp<=0)break}
    const opal=has('opal')?Math.floor(T.burn/4):0
    dealt+=pierce(Math.max(0,base+valor+T.mark+opal+sleight));sleight=0
  }
  return dealt
}
function gain(n){block+=n+(n>0&&has('bracer')?2:0)}
function addBurn(n,e=T){if(n>0)e.burn+=n+(has('censer')?2:0)}
function addFrost(n,e=T){if(n>0){e.frost+=n;if(has('locket'))block+=2}}
function addMark(n,e=T){if(n>0)e.mark+=n+(has('barb')?1:0)}
function lose(n){const taken=Math.max(0,Math.min(n,hp-1));hurt(taken);return taken}
function hurt(n){
  if(!n)return
  hp-=n
  // Outside a fight (wayside events) HP loss is only HP loss: no fight state exists yet.
  if(phase!=='battle')return
  lost+=n;valor+=P.bloodvow
  if(has('heart'))pierce(3)
  if(myTurn&&has('thorns')&&!thorned){thorned=true;drawN(1)}
}
function drawN(n){draw(Math.min(n,10-hand.length))}
function give(id){if(hand.length<10)hand.push(id)}
function tossOne(){const can=hand.map((id,i)=>id==='laugh'?-1:i).filter(i=>i>=0);if(can.length)drop(leaveHand(can[Math.floor(Math.random()*can.length)]))}
// Discarding an unplayed card fires Sly, Cutpurse and Smoke Pouch. Tokens vanish.
function drop(id){
  const c=cd(id)
  if(c.sly){cleaving=!!c.cleave;c.sly();cleaving=false}
  if(P.cutpurse)pierce(P.cutpurse)
  if(has('pouch'))block+=2
  if(!c.tok)discard.push(id)
}
// Last Laugh stays in hand through discards; it only leaves when played or when the turn ends.
function dropAll(){redact.at=-1;const gone=hand.filter(id=>id!=='laugh');hand=hand.filter(id=>id==='laugh');gone.forEach(drop)}
function draw(n){
  while(n--){
    if(!pile.length){pile=shuffle(discard);discard=[]}
    if(!pile.length) break
    const id=pile.pop();hand.push(id);sting(id)
    if(casting)cardDraws++
  }
}
// All coordinates are measured from the rendered sprites, including on narrow screens.

const scene=(id)=>`<div class="vignette ${id}" aria-hidden="true"></div>`
// The four Act III scenes in scriptorium-scenes.webp: door, painter, Author, escaping hare.
const page=cell=>`<div class="vignette scrip" aria-hidden="true" style="background-position:${cell}"></div>`
const ink='#482219', red='#aa2f1b', blue='#254c72', gilt='#edb94a'
const shapes={
  stone:'M-24 -6L-10 -24 16 -19 25 8 8 26 -21 17Z',
  slash:'M-49 42 Q-11 -24 52 -48 Q4 -14 -49 42Z',
  dagger:'M-38 -4H-19V-13H-14V-5L21 -5 39 0 21 5H-14V13H-19V4H-38Z',
  arrow:'M-49 -6L-36 -1H17V-7L43 0 17 7V1H-36L-49 6 -42 0Z',
  flame:'M-42 -12Q-12 0 -38 -25Q-16 -16 6 -16A17 17 0 1 1 6 16Q-20 16 -39 22L-19 6Z',
  shield:'M0 -37L31 -26Q34 17 0 39Q-34 17 -31 -26ZM-4 -24H4V-11H18V-3H4V20H-4V-3H-18V-11H-4Z',
  cross:'M-8 -30H8V-8H30V8H8V30H-8V8H-30V-8H-8Z',
  bolt:'M12 -62L-21 2H-3L-15 49 28 -13H6L28 -62Z',
  crescent:'M12 -34A36 36 0 1 0 35 15A31 31 0 0 1 12 -34Z',
  star:'M0 -27L5 -6 21 -20 9 -3 31 0 8 5 20 22 3 9 0 33 -5 8 -20 19 -9 2 -32 0 -8 -5 -20 -19 -4 -8Z',
  axe:'M-4 -49H4V51H-4ZM-38 -47Q-9 -31 16 -42V-19Q-15 -25 -38 -4Q-52 -26 -38 -47Z'
}
let resolving=false
async function animateMove(move,damage,defense=0,healed=0,fire=0,enemy=false){
  const arena=main.querySelector('.arena')
  if(!arena || !arena.animate || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return
  const heroImg=arena.querySelector('.unit img'),foeImg=arena.querySelector(`.foe[data-uid="${fx.uid}"] img, .foe[data-uid="${fx.uid}"] .crypt-art`)||arena.querySelector('.foe img')
  const from=enemy?foeImg:heroImg,to=enemy?heroImg:foeImg
  const box=arena.getBoundingClientRect(),dir=enemy?-1:1
  const point=el=>{
    const b=el.getBoundingClientRect()
    return [b.left+b.width/2-box.left,b.bottom-b.height*.41-box.top]
  }
  const [x,y]=point(from),[tx,ty]=point(to),delta=tx-x
  const scale=Math.min(1,box.width/510)
  const tasks=[],nodes=[]
  function run(el,frames,duration,delay=0){
    tasks.push(el.animate(frames,{duration,delay,easing:'ease-in-out'}).finished)
  }
  function place(left,top,cls){
    const el=document.createElement('span')
    el.className='fx '+cls;el.style.left=left+'px';el.style.top=top+'px'
    el.setAttribute('aria-hidden','true');arena.append(el);nodes.push(el)
    return el
  }
  function mark(shape,x0,y0,color,delay=0,size=1,angle=0,travel=0,drop=0){
    const el=place(x0,y0,'glyph')
    el.innerHTML=`<svg viewBox="-64 -64 128 128"><path d="${shapes[shape]}" stroke="${ink}" fill="${color}" stroke-width="2.6" stroke-linejoin="round" fill-rule="evenodd"/></svg>`
    const frame=(k,s,opacity)=>({transform:`translate(${k*travel}px,${k*drop}px) rotate(${angle}deg) scale(${s*scale*size})`,opacity})
    run(el,travel||drop?[frame(0,.6,0),frame(.18,1,1),frame(.95,1,1),frame(1,.8,0)]:
      [frame(0,.2,0),frame(0,1.08,1),frame(0,1,1),frame(0,.96,0)],travel||drop?290:320,delay)
  }
  function label(a,b,str,color,delay){
    const el=place(a,b,'amount');el.textContent=str;el.style.background=color
    run(el,[{opacity:0,transform:'translate(-50%,0)'},{opacity:1,offset:.16,transform:'translate(-50%,-12px)'},{opacity:1,offset:.77,transform:'translate(-50%,-27px)'},{opacity:0,transform:'translate(-50%,-36px)'}],405,delay)
  }
  const burst=(at,height,delay=220)=>mark('star',at,height,gilt,delay,.8)
  const shot=(shape,color,angle=0,high=0)=>mark(shape,x,y-high,color,0,1,angle,delta,high)
  const step=enemy&&!fx.swing?0:move==='dodge'?-.17:move==='burn'?0:(damage||enemy) ? .19 : .035
  if(step&&!['charge','gore','dive'].includes(move))run(from,[{transform:'none'},{transform:`translate(${delta*step}px,-4px)`,offset:.45},{transform:'none'}],380)
  // The Second Telling: a second-form signature uses its own cell of phase-strikes.webp in place of the generic projectile,
  // timed inside the usual hit. Decorative, never clickable, removed with the other overlays. Skipped with reduced motion.
  const sig=enemy&&fx.sig&&secondForms[fx.sig]
  const strike=(x0,y0,frames,duration,delay=0)=>{const el=place(x0,y0,'strike-art');el.style.backgroundPosition=sig.cell
    run(el,frames.map(([dx,dy,turn,size,o],k)=>({transform:`translate(${dx}px,${dy}px) rotate(${turn}deg) scale(${size*scale})`,opacity:o,offset:k/(frames.length-1)})),duration,delay)}
  if(sig)switch(fx.sig){
    case 'redwing':run(from,[{transform:'translateY(-42px)'},{transform:'translateX('+delta*.56+'px)'},{transform:'none'}],450);strike(tx+30*scale,ty-70,[[0,0,-25,.8,0],[0,45,0,1,1],[6,80,18,1,0]],380,80);break
    case 'blackknight':strike(tx+30*scale,ty,[[-60,-55,-10,.9,0],[-10,-8,0,1,1],[45,40,8,1,0]],360,90);break
    case 'jester':strike(x,y,[[0,0,0,.7,0],[delta*.5,-24,-14,1,1],[delta,0,-32,1,0]],380,20);break
    case 'dragon':strike(x,y,[[0,0,0,.7,0],[delta*.55,-6,0,1,1],[delta,0,0,1.1,0]],330,20);break
    case 'saint':strike(tx+30*scale,ty-90,[[0,0,0,.8,0],[0,80,0,1,1],[0,92,0,1,0]],360,60);break
    case 'author':strike(tx+30*scale,ty,[[0,0,-8,1.6,0],[0,0,0,1,1],[0,0,0,1,0]],380,120);break
  }
  else switch(move){
    case 'raise':mark('star',x,y,gilt,0,1.3);mark('cross',tx,ty,'#f3ead2',120,.9);break
    case 'summon':mark('star',x,y,gilt,0,1.2);break
    case 'boltShot':case 'volley':
      shot('arrow',ink,enemy?180:0)
      if(move==='volley')mark('arrow',x,y+24,ink,65,.85,180,delta)
      break
    case 'reload':mark('arrow',x,y,ink,0,.8,-40);break
    case 'windup':mark('slash',x,y+30,ink,0,.55,30);break
    case 'charge':case 'gore':
      run(from,[{transform:'none'},{transform:'translateX('+delta*.61+'px)'},{transform:'none'}],395)
      burst(tx,ty);break
    case 'thrust':mark('arrow',x,y,gilt,0,1.5,enemy?180:0,delta);break
    case 'fortify':mark('shield',x,y,blue);break
    case 'stone':mark('stone',x,y-54,'#807566',0,1,0,delta,54);burst(tx,ty);break
    case 'drain':mark('cross',tx,ty,red,0,.8,0,-delta);break
    case 'rise':run(from,[{transform:'none'},{transform:'translateY(-34px)'},{transform:'none'}],420);break
    case 'dive':run(from,[{transform:'translateY(-42px)'},{transform:'translateX('+delta*.56+'px)'},{transform:'none'}],450);burst(tx,ty);break
    case 'burn':case 'brand':mark('flame',tx,ty,red,0,1.45,-90);break
    case 'fire':case 'breath':shot('flame',red,enemy?180:0);burst(tx,ty);break
    case 'comet':shot('flame',red,20,65);burst(tx,ty);break
    case 'lightning':mark('bolt',tx,ty,gilt,50,1.3);burst(tx,ty);break
    case 'ink':shot('arrow',ink);break
    case 'knife':shot('dagger','#f9edd1');break
    case 'lance':shot('arrow',gilt);burst(tx,ty);break
    case 'axe':mark('axe',tx,ty,'#b9c5c8',90,1.2,-46);break
    case 'claw':for(let i=-1;i<=1;i++)mark('slash',tx+i*11,ty,red,80+i*30,.74,90);break
    case 'bash':shot('shield',blue);burst(tx,ty);break
    case 'crosscut':mark('slash',tx,ty,red,150,1,90);mark('slash',tx,ty,'#fff5d8',50);break
    case 'slash':mark('slash',tx,ty,'#fff5d8',90,1.25);break
    case 'heal':mark('cross',x,y,'#388062');break
    case 'moon':mark('crescent',x,y,gilt);break
    case 'wall':for(let i=-1;i<=1;i++)mark('shield',x+i*26*scale,y,blue,50+i*40,.7);break
    case 'oath':mark('star',x,y,gilt,0,1.5);break
    case 'shield':mark('shield',x,y,blue);break
    case 'dodge':mark('arrow',x+dir*60,y,ink,0,.6,180,-110);break
  }
  if(defense)label(x,y-28,'+'+defense+' block',blue,80)
  if(healed)label(x,y+18,'+'+healed+' HP','#205739',130)
  if(fire)label(tx,ty+18,'+'+fire+' burn','#924814',170)
  if(enemy&&fx.swing&&block)mark('shield',tx+28*scale,ty,blue,140,.9)
  if(damage){
    run(to,[{transform:'none'},{transform:`translateX(${dir*14}px) rotate(${dir*4}deg)`},{transform:'none'}],190,205)
    label(tx,ty-28,'−'+damage,red,190)
  }else if(enemy&&fx.swing)label(tx,ty-28,'Blocked',blue,190)
  await Promise.allSettled(tasks)
  nodes.forEach(el=>el.remove())
}
async function resolveMove(...args){
  resolving=true
  try{await animateMove(...args)}
  catch(error){console.warn('Animation skipped',error)}
  finally{resolving=false}
}

// Damage to every enemy, used to compare before and after a card.
const sumHP=()=>foes.reduce((a,e)=>a+Math.max(0,e.hp),0)
async function play(i){
  if(resolving||phase!=='battle'||!hand[i]||cd(hand[i]).curse||costOf(hand[i])>energy) return
  const {c,struck,was,aim}=cast(i)
  saveFight()
  const move=c.mv||(c.k==='atk'?'slash':c.k==='power'?'oath':'shield')
  fx={uid:struck.uid,swing:0}
  // The floating number shows what this enemy took; the log line gives the total across enemies.
  await resolveMove(move,Math.max(0,was.hps[foes.indexOf(struck)]-Math.max(0,struck.hp)),Math.max(0,block-was.block),Math.max(0,hp-was.hp),Math.max(0,struck.burn-was.burn))
  T=aim.hp>0?aim:T
  if(!alive().length) return win()
  retarget()
  render()
}
// Resolves a card's rules with no animation or redraw, so tests and the simulator can use it too.
function cast(i){
  const id=hand[i],c=cd(id),cost=costOf(id)
  retarget()
  // A raised pavise takes single-target attacks aimed at the guard's allies. Pierce and Cleave get past it.
  fallNote=''
  // Gilt Tusk: the first attack card each fight is played with Pierce.
  const tusk=c.k==='atk'&&has('tusk')&&!tuskSpent
  if(tusk)tuskSpent=true
  // Conditional Pierce (Stooping Hawk) is settled before a raised pavise can redirect the hit.
  const pierceNow=!!c.pierce||!!(c.pierceIf&&c.pierceIf())
  const aim=T,guard=c.k==='atk'&&!pierceNow&&!tusk&&!c.cleave&&guardFor(T)
  if(guard)T=guard
  const struck=T
  const was={life:sumHP(),hps:foes.map(e=>Math.max(0,e.hp)),block,hp,burn:T.burn,frost:T.frost,mark:T.mark,valor,energy:energy-cost,cards:hand.length-1,doses:skill.doses,beats:skill.beats}
  leaveHand(i);energy-=cost;played++;absorbed=0
  if(c.k==='atk'&&++attacks===3&&has('spurs'))valor++
  sleight=has(2)&&played>2?4:0
  let times=1
  if(c.laugh){}
  else if(mirror){times=2;mirror=false}
  else if(echo>0&&baseId(id)!=='echo'){times=2;echo--}
  cleaving=!!c.cleave;piercing=pierceNow||tusk;drawsBefore=cardDraws;casting=true
  // A second play (Echo or the Mirror) finds the next living enemy if the first one fell.
  for(let k=0;k<times&&(k===0||retarget().hp>0);k++)c.fx()
  cleaving=piercing=false
  if(sleight)pierce(sleight)
  sleight=0
  if(P.cuts)pierce(P.cuts)
  if(played===4&&has('ring'))energy++
  if(!c.ex&&!c.tok&&c.k!=='power')discard.push(id)
  // A hero's own resource from this play: once per manual play, after it resolves, never for Echo copies or the wager card.
  const fxBeats=skill.beats,art=c.laugh?'':noteArt(c)
  const dealt=was.life-sumHP(),e=struck
  const delta=(n,label)=>n>0&&'+'+n+' '+label
  log=c.n+(times>1?' (twice)':'')+(guard?' · the pavise takes it':'')+(c.cleave&&foes.length>1?' · every enemy':'')+' · '+[absorbed&&absorbed+' absorbed',dealt>0&&dealt+' damage',delta(block-was.block,'block'),delta(hp-was.hp,'HP'),hp<was.hp&&'−'+(was.hp-hp)+' HP',delta(e.burn-was.burn,'burn'),delta(e.frost-was.frost,'frost'),delta(e.mark-was.mark,'Mark'),delta(valor-was.valor,'Valor'),delta(energy-was.energy,'energy'),delta(hand.length-was.cards,hand.length-was.cards===1?'card':'cards'),delta(skill.doses-was.doses,skill.doses-was.doses===1?'Dose':'Doses'),delta(fxBeats-was.beats,fxBeats-was.beats===1?'Beat':'Beats'),c.k==='power'&&'Power active'].filter(Boolean).join(' · ')+fallNote+(raise==='pending'&&aim.o.corpse&&aim.hp<=0?' The Cantor begins a raising chant.':'')+(struck.o.calls&&struck.hp<=0&&foes.some(f=>f.fled)?struck.o.calls.scatter:'')
  log+=art+readNote(id,c,struck)+takeSting()+(tusk?' Gilt Tusk: Pierce.':'')+(pierceNow&&!c.pierce?' The Falcon’s mark: Pierce.':'')
  casting=false
  // A card that drew a card: the Eye Feather's energy, once a fight, and the Cockatrice's Glare, on its Glare turn.
  if(cardDraws>drawsBefore){
    if(has('eye')&&!eyeSpent){eyeSpent=true;energy++;log+=' Eye Feather: +1 energy.'}
    for(const e of alive())if(e.o.cock&&!e.blinded&&intentOf(e)[0]==='Glare'&&intentOf(e)[1]){e.blinded=true;e.intent=['Glare',0,intentOf(e)[2]];log+=' The Cockatrice is blinded: its Glare drops to 0.'}
  }
  if(partner>=0&&!c.tok&&skill.ink<4&&++skill.ink===4)log+=' Ink full. Choose a signature.'
  log+=turnPages()
  return {c,dealt,struck,was,aim}
}
// Which enemy an animation starts from or flies toward, and the acting enemy's swing.
let fx={uid:'e0',swing:0}
function attack(){return swingOf(retarget())}
// Enemies act left to right. Burn ticks on each enemy just before it acts; a burned-out enemy skips its action.
async function endTurn(){
  if(resolving||phase!=='battle')return
  // Saved before anything changes: a reload during the enemy phase replays this End Turn from here.
  saveFight(true)
  // The weather rule resolves once, as End Turn locks: before Lodestone, discards and the enemies. Block only, never below 0.
  const sky=weatherEnd(),skyNote=sky&&sky.delta?`${battlefields[field].rule}: ${sky.delta>0?'+':'−'}${Math.abs(sky.delta)} block. `:''
  if(sky&&sky.delta)block=Math.max(0,block+sky.delta)
  // Signatures read Block and Energy here: after the weather, before discards.
  for(const e of alive())if(e.sigOn)e.sigLocked=sigCheck(e).bonus
  const before=sumHP(),aimed=retarget(),aimedHP=Math.max(0,aimed.hp);absorbed=0;sleight=0;fallNote=''
  if(has('lodestone'))nextEnergy+=Math.min(2,energy)
  // A marked card still in hand is set aside before the discard, so it fires no Sly or discard effects.
  if(redact.at>=0){redact.card=leaveHand(redact.at);redact.state='held'}
  hand=hand.filter(id=>id!=='laugh')
  dropAll()
  const sly=before-sumHP()
  let pages=turnPages()
  if(sly>0){fx={uid:aimed.uid,swing:0};await resolveMove('knife',aimedHP-Math.max(0,aimed.hp))}
  if(!alive().length)return win()
  myTurn=false
  const notes=[]
  let soaked=0
  // Enemies summoned or raised during this phase are fresh: they wait until the next round to act.
  for(const e of foes.slice()){
    if(e.hp<=0||e.fresh)continue
    const many=foes.length>1?e.name+': ':''
    const fire=e.burn?e.burn+(has(1)?2:0):0
    if(fire){fx={uid:e.uid,swing:0};await resolveMove('burn',fire)}
    damageFoe(e,fire)
    pages+=turnPages()
    if(!P.everburn)e.burn=Math.max(0,e.burn-1)
    if(e.hp<=0){notes.push(many+'burned down.'+(e.o.calls&&foes.some(f=>f.fled)?e.o.calls.scatter:''));if(!alive().length)return win();continue}
    const [label,amount,move]=intentOf(e)
    const swing=swingOf(e),loss=Math.max(0,swing-block)
    soaked+=Math.min(block,swing)
    block=Math.max(0,block-swing)
    const drain=move==='drain'?Math.min(loss,e.o.drain||4,e.max-e.hp):0
    e.armor=move==='fortify'?(e.o.armor||8):e.o.stag&&label==='Hoof'?e.armor:move==='protect'&&!foes.some(f=>f!==e&&f.hp>0)?6:0
    if(e.o.guard)e.raised=move==='protect'
    let extra=''
    if(move==='raise'){
      const body=foes.find(f=>f.o.corpse&&f.hp<=0)
      if(body&&raise==='due'){const risen=makeFoe(body.id,false);sight(risen.id);risen.hp=9;risen.fresh=true;foes[foes.indexOf(body)]=risen;extra=' The Levy rises at 9 HP.'}
      raise='used'
    }
    if(e.o.author&&label==='Redaction'&&redact.state==='held'){redact.state='sealed';redact.until=turn+2;extra=' '+cd(redact.card).n+' is sealed until the Author’s next turn ends.'}
    if(move==='summon'){
      const k=e.o.calls
      if(e.called<k.total&&liveMinions()<k.live){const m=makeFoe(k.minion,false);sight(m.id);m.fresh=true;foes.splice(foes.indexOf(e),0,m);e.called++;extra=k.arrive}
    }
    fx={uid:e.uid,swing,sig:e.sigOn&&e.turned?e.id:null}
    await resolveMove(move,loss,e.armor,drain,0,true)
    e.hp+=drain
    if(e.o.saint&&label==='Poisoned Grace'){graceOpen=false;e.penalty=0}
    hurt(loss)
    pages+=turnPages()
    if(amount)e.frost=Math.max(0,e.frost-1)
    if(hp<=0)return finish(false)
    notes.push(many+(fire?'burn dealt '+fire+'. ':'')+(!amount?label+'.'+(foes.length>1?'':' '+tipOf(e.id,e)):loss?'you lost '+loss+' health.':'you blocked the attack.')+(drain?' '+e.name+' healed '+drain+'.':'')+extra)
    if(!alive().length)return win()
  }
  if(!alive().length)return win()
  let supper=''
  if(turn===2&&has('supper')&&hp>0){const got=heal(bargainNums.supper);supper=` Silver Supper: +${got} HP.`}
  // A held card the Author never sealed is discarded as usual.
  if(redact.state==='held'){const id=redact.card;freshRedact();drop(id)}
  let deflect=''
  if(heroIndex===0&&soaked){const total=skill.carry+soaked,earned=Math.floor(total/artNums.per),was=skill.resolve;skill.carry=total%artNums.per;skill.resolve=Math.min(artNums.cap,skill.resolve+earned);if(skill.resolve>was)deflect=` Deflect: +${skill.resolve-was} Resolve.`}
  log=skyNote+(sly>0?'Discards dealt '+sly+'. ':'')+notes.map(n=>n[0].toUpperCase()+n.slice(1)).join(' ')+fallNote+deflect+supper+pages
  retarget()
  begin()
}
function card(id,i,action='play',note=''){
  const c=cd(id),way=c.plate?heroes[c.h][0]+' · Signature':c.s==='bestiary'?'Bestiary':c.s==='wager'?'The Jester’s wager':c.h>=0&&heroes[c.h][7].find(s=>s[0]===c.s)[1]
  const tag=[way,c.r!=='b'&&`<span class="rar-${c.r}">${rarities[c.r]}</span>`,c.alternate&&'Alternate edition',c.curse&&'Curse'].filter(Boolean).join(' · ')
  const live=action==='play'&&phase==='battle'
  const kw=c.cleave?icon('cleave','Cleave'):c.pierce||(live&&c.pierceIf&&c.pierceIf())?icon('pierce','Pierce'):''
  // Spellweaving: show what this card would do to the primed school before it is played.
  const weave=live&&heroIndex===1&&c.h===1&&schools[c.s]&&!skill.spell&&!skill.cast?
    `<span class="weave">${!skill.primed?'Primes '+schools[c.s]:skill.primed===c.s?'Keeps '+schools[c.s]+' primed':'Weaves '+spells[weaves[[skill.primed,c.s].sort().join('+')]][0]}</span>`:''
  // The Travelling Company: Doses each card would add, the Bard's next Beat, and conditions met by a companion.
  const cue=live&&!c.curse&&[heroIndex===4&&!c.laugh?phraseCue(c):'',c.cue&&c.h===heroIndex?c.cue():''].filter(Boolean).join(' · ')
  const said=cue?`<span class="weave cue">${cue}</span>`:''
  // Ink Spill shows the price this card would cost now.
  const price=live||(c.plate&&phase==='battle')?costOf(id):c.c
  const face=`${c.curse?'':`<span class="cost ${price>c.c?'spill':''}" aria-label="${price} energy${price>c.c?`, ${price-c.c} more from ${battlefields[field].rule}`:''}">${price}</span>`}${miniature(id)}<b>${c.n}</b><span class="effects">${tag?`<i class="way">${tag}</i>`:''}${kw}${c.t}</span>${noteLine(id)}${curseLine(id)}${weave}${said}${note}`
  const cls=`paper card ${c.k} ${c.plus?'plus':''} ${c.alternate?'alt':''} ${c.curse?'curse':''} r-${c.r}`
  if(action==='read')return `<div class="${cls}">${face}</div>`
  const off=(action==='play'&&(price>energy||c.curse))||(action==='buy'&&note.includes('sold'))
  return `<button class="${cls}" data-action="${action}" data-index="${i}" ${off?'disabled':''}>${face}</button>`
}
function unit(name,asset,value,max,status,notes=[]){
  return `<div class="unit"><div class="seal">${status}</div><img src="assets/${asset}.webp" alt="">${name} · ${value}/${max}<meter min="0" max="${max}" value="${value}"></meter><span class="notes">${notes.filter(Boolean).join(' · ')||'&nbsp;'}</span></div>`
}
const icon=(name,label)=>`<span class="kw"><span class="combat-icon ${name}" aria-hidden="true"></span>${label}</span>`
// With one enemy the card simply plays. With several, each enemy is a button that sets the target.
function foeUnit(e,i){
  if(e.fled||e.hp<=0&&e.o.vanish)return ''
  // A fallen Levy leaves its skull in place. It is not a target.
  if(e.hp<=0&&e.o.corpse){
    const rising=raise==='pending'||raise==='due'
    return `<div class="unit foe skull" data-uid="${e.uid}" aria-label="Fallen Levy${rising?', may rise':''}"><div class="seal">${rising?icon('raise','May rise'):'Fallen'}</div><span class="crypt-art" style="background-position:50% 0%" aria-hidden="true"></span>Fallen Levy<span class="notes">${rising?'Returns at 9 HP if the Cantor completes Raise Dead':'&nbsp;'}</span></div>`
  }
  const pic=foeArt(e),many=alive().length>1,[label,n,move]=intentOf(e),guard=guardFor(e)
  const order=alive().indexOf(e)+1
  // Act III cues come from scriptorium-icons.webp: a medallion over a lone enemy, a small icon in the seal in a crowd.
  const cell=e.hp>0&&e.o.cues&&e.o.cues[label],crowd=foes.length>1
  const what=cell&&crowd?`<span class="kw">${scrip(cell,'seal-icon')}${label}</span>`:move==='raise'?icon('raise','Raise Dead'):move==='summon'&&!cell?icon('summon',label):label
  const seal=(foes.length>1&&e.hp>0?order+' · ':'')+what+(n?' · '+swingOf(e):'')
  const herald=move==='summon'&&e.hp>0&&e.o.king?`<span class="herald" aria-hidden="true"></span>`:''
  const t=e.o.tell
  // A cue is a medallion over the art; its wording goes into the notes line and the screen reader label.
  const said=[]
  const tell=(col,caption,short)=>{said.push(short);return `<span class="tell" role="img" aria-label="${caption}" title="${caption}"><span class="tell-art" style="${tellTile(t,col)}"></span></span>`}
  let cue='',next=''
  if(e.o.boar&&e.hp>0){if(label==='Root')next=`Rooting: ${Math.min(15,e.rootDmg)}/15 HP damage drops the next Charge from ${e.hits[1][1]} to ${e.chargeLow[1]}`;else if(label!=='Charge')next=''}
  if(e.o.stag&&e.hp>0&&label==='Hoof')next=`Next: Moonfall ${e.hits[2][1]} + ${e.armor} armor left`
  if(e.o.stag&&e.hp>0&&label==='Moonfall')next=`Moonfall: ${e.hits[2][1]} + ${e.armor} armor`
  if(e.o.cock&&e.hp>0&&label==='Glare'&&n)next='Play a card that draws a card to blind it'
  if(e.o.knight&&e.hp>0){
    // In the second form an intact guard adds the signature bonus to the next Open Steel.
    if(label==='Raven Guard'){cue=tell('50%',`Raven Guard: bash ${swingOf(e)}, ${e.armor} armor`,'');next=`Next: Open Steel ${e.broken?e.steelLow[1]:e.hits[1][1]+(e.turned?secondForms.blackknight.bonus:0)}${e.broken?' (guard broken)':e.turned?` unless the guard breaks (then ${e.steelLow[1]})`:' unless the guard breaks'}`}
    else cue=tell('100%',`Open Steel: swing for ${swingOf(e)}`,'')
  }
  if(e.o.saint&&e.hp>0&&label==='Poisoned Grace')cue=tell('50%',`Poisoned Grace: ${swingOf(e)} damage`,'')+tell('100%',`Thornheart: +${e.penalty||0} from healing, max +10`,`Thornheart +${e.penalty||0} of 10 from healing`)
  if(cell){const caption={'Paint an Imp':'Paint an Imp: a new Ink Imp acts from the next round','Vermilion Stroke':`Vermilion Stroke: ${swingOf(e)} damage`,'Redaction':`Redaction: ${swingOf(e)} damage, and the marked card is sealed unless you play it`,'Quill Strike':`Quill Strike: ${swingOf(e)} damage`}[label]
    if(!crowd)cue=`<span class="tell" role="img" aria-label="${caption}" title="${caption}">${scrip(cell,'tell-art scrip-tell')}</span>`
    if(label==='Redaction')said.push(redact.at>=0?'Play the marked card or lose it':shorn===turn?'Binder’s Shears cut this Redaction':'')}
  if(e.o.jester&&e.hp>0&&label==='Fool’s Wager')cue=tell('50%',`Fool’s Wager: ${swingOf(e)} damage${n>e.hits[1][1]?', Last Laugh cancels 9':', wager cancelled'}`,n>e.hits[1][1]?'Last Laugh cancels 9':'Wager cancelled')
  // The Second Telling: the rule before the page turns, the form after it, and the live counter on a signature intent.
  const sf=e.second&&e.hp>0&&secondForms[e.id]
  const form=sf&&(e.sigOn?`<b class="sig-note">${label} ${swingOf(e)} · ${sigCheck(e).text}${e.sigLocked!=null?' (locked)':''}</b>`:e.turned?`<span class="form-note">${sf.form}</span>`:`<span class="form-note" title="${ruleOf(e.id,e)}">½ HP: ${sf.form}</span>`)
  const notes=[form,next,...said,e.armor&&e.armor+' armor',e.burn&&e.burn+' burn',e.frost&&e.frost+' frost',e.mark&&e.mark+' Mark',guard&&icon('protect','Protected'),e.raised&&foes.some(f=>f!==e&&f.hp>0)&&icon('protect','Pavise up')]
  const body=`<div class="seal" aria-label="${label}${n?', '+swingOf(e)+' damage':''}${e.sigOn&&e.hp>0?'. '+sigCheck(e).text:''}">${seal}</div>${herald}${cue?`<span class="tells">${cue}</span>`:''}<img src="assets/${pic}.webp" alt="" class="${e.justTurned?'turning':''}">${e.name} · ${Math.max(0,e.hp)}/${e.max}${sf&&!e.turned?`<span class="hp-track"><meter min="0" max="${e.max}" value="${Math.max(0,e.hp)}"></meter><span class="half-tick" aria-hidden="true"></span></span>`:`<meter min="0" max="${e.max}" value="${Math.max(0,e.hp)}"></meter>`}<span class="notes">${notes.filter(Boolean).join(' · ')||'&nbsp;'}</span>`
  const cls=`unit foe stage${stage} ${['wolf','dragon','expansion/phase-dragon','expansion/phase-redwing'].includes(pic)?'wide':''} ${e.turned?'turned':''} ${e.o.elder?'elder':''} ${e.o.small?'small':''} ${e.hp<=0?'fallen':''}`
  if(foes.length<2)return `<div class="${cls}" data-uid="${e.uid}">${body}</div>`
  if(e.hp<=0)return `<div class="${cls}" data-uid="${e.uid}" aria-label="${e.name}, defeated">${body}</div>`
  const aimed=e===T
  return `<button class="${cls} ${aimed?'aimed':''}" data-uid="${e.uid}" data-action="target" data-index="${i}" aria-pressed="${aimed}" aria-label="Target ${e.name}">${aimed&&many?`<span class="aim">${icon('target','Target')}</span>`:''}${body}</button>`
}
function aimAt(i){
  const e=foes[i]
  if(phase!=='battle'||resolving||!e||e.hp<=0)return
  T=e;render()
  main.querySelector(`[data-action="target"][data-index="${i}"]`)?.focus()
}
// The same control after a redraw. A played card hands over to the card now in its place, or the nearest playable one;
// with nothing left to play, to End turn.
function refocus({action,index}){
  const on=[...main.querySelectorAll(`[data-action="${action}"]`)].filter(b=>!b.disabled),near=b=>Math.abs(b.dataset.index-index)
  const next=(index===undefined?on:on.sort((a,b)=>near(a)-near(b)))[0]||main.querySelector('[data-action="end"]')
  if(next)next.focus({preventScroll:true})
}
function render(){
  // On phones the hand is one swipeable row; a redraw keeps it where the player had scrolled.
  const strip=main.querySelector('.combat-hand'),scrolled=strip?strip.scrollLeft:0
  // A redraw replaces every button, so note which one had the keyboard and give it back below.
  const held=main.contains(document.activeElement)?document.activeElement.closest('[data-action]'):null,hold=held&&{...held.dataset}
  const powers={fortress:'Fortress',vow:'Vow',shirt:'Hair Shirt',bloodvow:'Blood Vow',everburn:'Everburn',font:'Mana Font',permafrost:'Permafrost',cuts:'Thousand Cuts',cutpurse:'Cutpurse',hunter:'Hunter’s Eye'}
  const mat=material&&materials[material],matNote=mat&&`<span class="mat">${scrip(mat[1])}${mat[0]} ${material==='shears'?(matSpent?'spent':'ready'):turn===1?(material==='leaf'?'+12 block':'+6 burn'):'spent'}</span>`
  const mine=[matNote,valor&&valor+' Valor',(echo||mirror)&&'Echo ×'+(echo+(mirror?1:0)),nextEnergy&&'+'+nextEnergy+' energy next turn',...Object.keys(powers).filter(k=>P[k]).map(k=>powers[k])]
  retarget()
  const team=foes.length>1
  // Projected damage: an enemy whose burn will finish it before it acts deals nothing.
  const burnsOut=e=>e.burn&&e.burn+(has(1)?2:0)>=e.hp
  const incoming=alive().reduce((a,e)=>a+(burnsOut(e)?0:swingOf(e)),0),through=Math.max(0,incoming-block)
  const doomed=alive().filter(burnsOut).map(e=>e.name)
  const forecast=team?`<div class="forecast">Enemies will deal ${incoming}${block&&incoming?` · your block stops ${Math.min(block,incoming)}`:''} · you take ${through}${doomed.length?` · burn will finish ${doomed.join(' and ')}`:''}</div>`:''
  main.innerHTML=`${bar()}
  <section class="arena paper row ${team?'team':''} field field-${field}">${weatherLayer()}${unit(hero[0],heroArt(heroIndex,look),hp,maxHP,block+' block',mine)}<div class="foes">${foes.map(foeUnit).join('')}</div></section>
  <div class="art-row">${artControl()}${beltControl()}${inkControl()}</div>${forecast}<div class="row turnrow"><strong>${energy}/${turnEnergy} energy</strong><span>Turn ${turn} · Draw ${pile.length} · Discard ${discard.length}</span><button class="action" data-action="end">End turn</button>${weatherNote()}</div>
  <div id="log" aria-live="polite">${log}</div>${hand.length>3?`<p class="hand-hint">${hand.length} cards in hand · swipe for more</p>`:''}<div class="hand combat-hand">${sealedCard()}${hand.map((id,i)=>card(id,i,'play',i===redact.at?`<span class="redact">${scrip('50% 50%')}Play this now or lose it for one turn.</span>`:'')).join('')||(redact.state?'':'End your turn to draw more cards.')}</div>`
  // The page-turn flourish plays on the first render after the change only.
  for(const e of foes)e.justTurned=false
  const again=main.querySelector('.combat-hand');if(again&&scrolled)again.scrollLeft=scrolled
  if(hold)refocus(hold)
}
// A card sealed by Redaction sits beside the hand, crossed out, until it returns.
function sealedCard(){
  if(redact.state!=='sealed')return ''
  const c=cd(redact.card)
  return `<div class="paper card sealed ${c.k}" role="img" aria-label="${c.n} is sealed by Redaction. It returns to your discard pile after the Author’s next turn."><span class="cost" aria-hidden="true">${c.c}</span>${miniature(redact.card)}<b>${c.n}</b><span class="effects">Sealed by Redaction. Returns after the Author’s next turn.</span></div>`
}
function inspect(){
  show('<h2>Your deck</h2>'+[...new Set(deck)].sort().map(id=>'<div class="relic">'+miniature(id)+'<div><b>'+deck.filter(c=>c===id).length+' × '+cd(id).n+' · '+cd(id).c+' energy</b>'+(cd(id).alternate?' <i class="way">Alternate edition</i>':'')+'<br>'+cd(id).t+noteLine(id)+'</div></div>').join(''))
}

// Rewards
const purse=n=>Math.round(n*(asc>=6?.75:1))
function win(){
  graceOpen=false;hand=hand.filter(id=>id!=='laugh');freshRedact()
  battles++
  if(stage===2)tally.bosses.push(foeId());else if(stage===1)tally.elites++;else tally.duels++
  // The Book of Deeds: an Act I boss clears Act I for this hero, the Author wins the run. Seals are awarded now.
  if(stage===2&&act===1)note('act1',heroIndex)
  if(stage===2&&act===acts.length)note('won',heroIndex)
  earn()
  if(has(5))heal(4)
  if(node.took==='alt'&&node.alt==='tournament')return boutWon()
  if(node.took==='alt'&&node.hunt)return huntDone()
  const coins=purse([12+Math.floor(Math.random()*9),28+Math.floor(Math.random()*11),80][stage])
  gold+=coins;node.done=true;node.reward=coins;save('reward')
  rewards()
}
function rewards(){
  // A paid Tournament purse only owes its draft, if any.
  if(node.tourney&&node.tourney.paid)return node.tourney.draft?draft(`The Tournament · ${boutPrize[node.tourney.round-1][2]}`,node.tourney.draft):chart()
  const coins=node.reward
  if(stage===2&&act===acts.length)return finish(true)
  const boss=beasts[node.enemy]?beasts[node.enemy][0]:'The guardian'
  if(stage===2)return node.claimed?draft(boss+'’s hoard','boss'):treasure('boss',`${boss} falls · +${coins} gold`)
  if(stage===1)return node.claimed?draft('Elite defeated','elite'):treasure('elite',`Elite defeated · +${coins} gold`)
  draft(`${foes.length?groups[node.enemy]?groups[node.enemy].name+' cleared':foes[0].name+' defeated':'Victory'} · +${coins} gold`,'duel')
}
// The run ends once: victory and the next ascension come only from the Author.
function finish(won){
  if(phase==='finished')return
  phase='finished';earn();clearSave();freshRedact()
  if(won&&partner<0)unlock(heroIndex,asc+1)
  // Worked out first: the offline build only embeds an assets/\${...}.webp path whose expression has no braces.
  const ender=foes.find(e=>e.hp>0)||foes[0],enderPic=ender?foeArt(ender):'dragon'
  main.innerHTML=`<small>❦ Gutenberg’s Fable ❦</small><h1>${won?'The manuscript is yours':'Your tale ends here'}</h1>${won?page('100% 100%')+'<p><i>The hare takes the quill. For once, the last line is yours.</i></p>':`<img style="height:30vh" src="assets/${enderPic}.webp" alt="">`}<p class="result-line"><img class="result-hero" src="assets/${heroArt(heroIndex,look)}.webp" alt="The ${hero[0]}">${hero[0]}${partner>=0?' & '+heroes[partner][0]:''}${asc?' · Ascension '+asc:''} · Act ${acts[act-1].numeral} · ${battles} victor${battles===1?'y':'ies'} · ${owned.length} relic${owned.length===1?'':'s'}</p>${won&&partner<0&&asc<10?`<p>Ascension ${asc+1} is now open for the ${hero[0]}.</p>`:''}${honours(true,!won)}${taleSummary()}<div class="choices tale-again"><button class="action" data-action="again">Try again as the ${hero[0]}</button><button data-action="menu">Choose another hero</button></div>`
}

// The closing page: the run in numbers, the bosses it beat, and the deck and relics it ended with.
// Cards are grouped by what they read as (edition and note included) and ordered attacks, skills, powers, curses, then cost.
function taleSummary(){
  const kinds=['atk','skill','power','curse'],named=new Map()
  for(const id of deck){const c=cd(id),k=c.n+(c.note?' · '+notes[c.note][0]+' note':'');if(!named.has(k))named.set(k,{c,n:0});named.get(k).n++}
  const rows=[...named.entries()].sort(([a,x],[b,y])=>kinds.indexOf(x.c.k)-kinds.indexOf(y.c.k)||x.c.c-y.c.c||a.localeCompare(b))
  const stat=(n,label)=>`<span><b>${n}</b> ${label}</span>`
  return `<section class="tale-summary" aria-label="The tale in numbers"><h2>The tale in numbers</h2>`+
   `<div class="tale-stats">${stat('Act '+acts[act-1].numeral,'reached')}${stat(tally.duels,'duels won')}${stat(tally.elites,'elites won')}${stat(tally.bosses.length,tally.bosses.length===1?'boss':'bosses')}${stat(gold,'gold')}${stat(Math.max(0,hp)+'/'+maxHP,'HP')}</div>`+
   (tally.bosses.length?`<h3>Bosses defeated</h3><div class="tale-bosses">${tally.bosses.map(id=>`<figure><img src="assets/${artOf(id)}.webp" alt=""><figcaption>${beasts[id][0]}</figcaption></figure>`).join('')}</div>`:'')+
   `<h3>Final deck · ${deck.length} card${deck.length===1?'':'s'}</h3><ul class="tale-deck">${rows.map(([name,{c,n}])=>`<li class="${c.k} ${c.plus?'plus':''} ${c.alternate?'alt':''}"><b>${n}×</b> ${name} <span class="tale-cost">· ${c.curse?'curse':c.c+' energy'}</span></li>`).join('')}</ul>`+
   `<h3>Relics · ${owned.length}</h3><div class="tale-relics">${owned.map(i=>`<span class="tale-relic">${relicIcon(i)}${relics[i][0]}</span>`).join('')}</div></section>`
}
// Each relic: name, rules, owner (hero index, -1 shared), strategy, key. Relics 0-8 follow relics.webp.
const relics=[
 ['Sun Guard',heroes[0][4],0],['Moonfire',heroes[1][4],1],['Sleight of Hand',heroes[2][4],2],
 ['Royal Seal','Gain 6 block on the first turn of each battle.',-1],
 ['Book of Hours','Draw one extra card at the start of each battle.',-1],
 ['Abbey Honey','Heal 4 HP after every victory.',-1],
 ['Garnet Heart','Raise maximum health by 10 and heal 10 immediately.',-1],
 ['Winged Boot','Gain 1 extra energy on the first turn of each battle.',-1],
 ['Pilgrim’s Lamp','Apply 5 burn to every enemy at the start of each battle.',-1],
 ['Iron Rampart','At the end of your turn, keep up to 10 block.',0,'bulwark','rampart'],
 ['Bastion Bracer','Whenever a card gives you block, gain 2 more.',0,'bulwark','bracer'],
 ['Lion Standard','Start each fight with 2 Valor.',0,'valor','lion'],
 ['Knight’s Spurs','Whenever you play your third attack in a turn, gain 1 Valor.',0,'valor','spurs'],
 ['Crown of Thorns','The first time you lose HP on your turn, draw 1 card.',0,'martyr','thorns'],
 ['Bleeding Heart','Whenever you lose HP, deal 3 damage to your target.',0,'martyr','heart'],
 ['Ember Censer','Whenever you apply burn, apply 2 more.',1,'fire','censer'],
 ['Fire Opal','Each hit from your attacks deals 1 more damage for every 4 burn on the enemy.',1,'fire','opal'],
 ['Lodestone','Unspent energy carries over to your next turn, up to 2.',1,'arcane','lodestone'],
 ['Mirror of Echoes','The first card you play each fight is played twice.',1,'arcane','mirror'],
 ['Winter Crown','Start each fight with 5 frost on every enemy.',1,'frost','crown'],
 ['Rime Locket','Whenever you apply frost, gain 2 block.',1,'frost','locket'],
 ['Knife Belt','Start each turn with a Thrown Knife in your hand.',2,'blades','belt'],
 ['Juggler’s Ring','Whenever you play your fourth card in a turn, gain 1 energy.',2,'blades','ring'],
 ['Smoke Pouch','Whenever you discard a card without playing it, gain 2 block.',2,'shadow','pouch'],
 ['Loaded Dice','Draw 1 extra card at the start of each turn.',2,'shadow','dice'],
 ['Hunter’s Horn','Start each fight with 3 Mark on every enemy.',2,'mark','horn'],
 ['Barbed Arrowhead','Whenever you apply Mark, apply 1 more.',2,'mark','barb'],
 // Encounter relics: offered only after their elite fight. Art in crypt-court.webp.
 ['Passing Bell','The first time an enemy falls in each fight, gain 5 block.',-1,'','bell',{art:'100% 0%',from:'The Quiet Crypt'}],
 ['Crown Key','The first purchase from each merchant costs 15 less gold.',-1,'','key',{art:'100% 100%',from:'The Gutter Court'}],
 // Cursed Abbey relics, each taken with its curse. Art in abbey-items.webp. Never in vaults, rewards or the merchant.
 ['Courier’s Spur','Gain 1 energy on turns 2 and 3.',-1,'','courier',{art:'0% 100%',sheet:'abbey',from:'The Cursed Abbey',curse:'shackles'}],
 ['Silver Supper','At the end of turn 2, if you are alive, heal 3 HP.',-1,'','supper',{art:'50% 100%',sheet:'abbey',from:'The Cursed Abbey',curse:'hunger'}],
 ['Watchful Codex','Draw 1 extra card on even turns.',-1,'','codex',{art:'100% 100%',sheet:'abbey',from:'The Cursed Abbey',curse:'bookworm'}],
 // Wild Hunt trophies, one per beast. Art in fair-prizes.webp's bottom row. Never in vaults, rewards or the merchant.
 ['Gilt Tusk','Your first attack card each fight gains Pierce for that play.',-1,'','tusk',{art:'0% 100%',sheet:'fair',from:'The Wild Hunt'}],
 ['Crescent Antler','Gain 6 block at the start of turn 2.',-1,'','antler',{art:'50% 100%',sheet:'fair',from:'The Wild Hunt'}],
 ['Eye Feather','The first time a card draws a card each fight, gain 1 energy.',-1,'','eye',{art:'100% 100%',sheet:'fair',from:'The Wild Hunt'}],
 // The Travelling Company, in company-relics.webp. The left column are starting relics, never offered anywhere;
 // the other two join their owner's vault, reward and merchant pools.
 ['Beak Brooch',heroes[3][4],3,'','brooch',{art:'0% 0%',sheet:'company',starter:1}],
 ['Silver Flask',`Raise your Dose cap to ${artNums.flaskCap}.`,3,'bag','flask',{art:'50% 0%',sheet:'company'}],
 ['Rose Spoon',`The first time you spend Doses in each fight, heal ${artNums.spoon} HP.`,3,'bag','spoon',{art:'100% 0%',sheet:'company'}],
 ['Pocket Lute',heroes[4][4],4,'','lute',{art:'0% 50%',sheet:'company',starter:1}],
 ['Golden Lyre',`The first Finale each fight gives ${artNums.lyre} Beats back.`,4,'phrase','lyre',{art:'50% 50%',sheet:'company'}],
 ['Court Cap',`The first Refrain each fight grants ${artNums.courtCap} energy.`,4,'phrase','cap',{art:'100% 50%',sheet:'company'}],
 ['Amber Paw',heroes[5][4],5,'','paw',{art:'0% 100%',sheet:'company',starter:1}],
 ['Blue Hood',`The Falcon deals ${artNums.hood} extra damage.`,5,'bond','hood',{art:'50% 100%',sheet:'company'}],
 ['Twin Fangs',`The Wolf deals ${artNums.fangs} extra damage to each enemy.`,5,'bond','fangs',{art:'100% 100%',sheet:'company'}]
]
const R=Object.fromEntries(relics.map((r,i)=>[r[4],i]).filter(([k])=>k))
// Each hero's starting relic by ID. The first three keep their original IDs 0 to 2.
const starterOf=h=>[0,1,2,R.brooch,R.lute,R.paw][h]
// Relics a hero can be offered: the shared six, then their own strategy relics. Starting relics never appear.
const relicPool=()=>[3,4,5,6,7,8,...relics.map((r,i)=>r[2]===heroIndex&&r[4]&&!(r[5]&&r[5].starter)?i:-1).filter(i=>i>=0)].filter(id=>!has(id))
const sites={
 battle:[0,'Duel','Win gold and a card draft.'],
 elite:[1,'Elite','Win gold, a relic and a card draft.'],
 rest:[2,'Abbey','Heal, erase a card or illuminate one.'],
 treasure:[3,'Vault','Choose a permanent relic for this run.'],
 ink:[4,'Scribe','Add a card to your deck without a fight.'],
 boss:[5,'Boss','Defeat the guardian of the road.'],
 shop:[0,'Merchant','Spend gold on cards, relics and erasures.','wayside'],
 event:[1,'Wayside','Something waits on the road.','wayside'],
 material:[0,'Material','Take one material for the final battle.','scrip'],
 press:[0,'Printing House','Print a copy of a card or write a margin note.','locations'],
 alchemist:[0,'Alchemist','A free potion, and one more for 30 gold.','locations'],
 cursed:[0,'Cursed Abbey','Take a relic with its curse, or have a curse lifted.','locations']
}
function placeName(n){return n.material?materials[n.material][0]:n.enemy?(groups[n.enemy]?groups[n.enemy].name:beasts[n.enemy][0]):sites[n.type][1]}
function landmark(type,id){
 if(type==='press')return '<span class="landmark press-pin" aria-hidden="true"></span>'
 if(type==='alchemist'||type==='cursed')return `<span class="landmark press-pin" aria-hidden="true" style="background-position:${type==='alchemist'?'50% 0':'100% 50%'}"></span>`
 if(type==='material')return scrip((materials[id]||materials.leaf)[1],'landmark')
 if(id&&beasts[id]&&beasts[id][4]&&beasts[id][4].icon)return scrip(beasts[id][4].icon,'landmark')
 if(id&&beasts[id]&&beasts[id][4]&&beasts[id][4].tell)return `<span class="landmark tell-art" aria-hidden="true" style="${tellTile(beasts[id][4].tell,'0%')}"></span>`
 if(id&&groups[id]&&groups[id].map)return `<span class="landmark crypt-map" aria-hidden="true" style="background-position:${groups[id].map}"></span>`
 const pic=id&&artOf(id),o=id&&!groups[id]&&beasts[id][4]||{}
 if(id&&!['wolf','axeman','dragon'].includes(pic))
   return `<span class="portraitPin ${type} ${o.elder?'elder':''}" aria-hidden="true"><img src="assets/${pic}.webp" alt=""></span>`
 const [cell,,,sheet]=sites[type]
 if(sheet)return `<span class="landmark wayside" aria-hidden="true" style="background-position:${cell*50}% 0"></span>`
 return `<span class="landmark ${o.elder?'elder':''}" aria-hidden="true" style="background-position:${cell%3*50}% ${Math.floor(cell/3)*100}%"></span>`
}
let road,trail,owned,node,maxHP,battles,heroIndex,gold,act,asc,removeCost,seen,attacks,myTurn,thorned,mirror,picking
// The run's tally for its closing page: duels and elites won, and each boss defeated (the Illuminator included), in order.
let tally={duels:0,elites:0,bosses:[]}
const has=id=>owned.includes(typeof id==='string'?R[id]:id)
function heal(n){
  const before=hp;hp=Math.min(maxHP,hp+n)
  const got=hp-before,saint=graceOpen&&foes.find(f=>f.o.saint&&f.hp>0)
  if(phase==='battle'&&myTurn&&got>0)healedTurn+=got
  if(saint&&got>0){const was=saint.penalty;saint.penalty=Math.min(10,saint.penalty+2*got);if(saint.penalty>was)fallNote+=' The serpent’s cup stirs: Poisoned Grace +'+saint.penalty+'.'}
  return got
}
// Art is keyed by card, independent of the order in the rules table.
// Nudge the irregular manuscript margins at the edges of the sheet.
const folios = {
  cut:[0,0], guard:[32,0], bash:[66,0], wall:[100,0],
  ember:[0,32.8], veil:[33,32.8], shiv:null, dash:[99.4,32.8],
  lance:[0,65.7], rune:[33,65.7], parry:[66.4,65.7], quill:[100,65.7],
  oath:[0,99], bolt:[32.6,99], cup:[66,99], storm:[100,99]
}
const marginalia = ['quarrel','rush','pike','shell','tithe','swoop']
// Strategy cards: six 3x2 sheets (strategies1 to strategies6.webp), read left to right.
const plates=[
  ['slam','hold','fortress','banner','vow','gauntlet'],
  ['flurry','penance','shirt','crusade','bloodvow','fan'],
  ['pyre','everburn','surge','font','echo','arcbolt'],
  ['meteor','frostbolt','icewall','blizzard','shatter','permafrost'],
  ['fanblades','cuts','finale','gamble','tumble','caltrops'],
  ['cache','cutpurse','markdeath','aim','blossom','hunter']
]
const cell=n=>`background-position:${n%3*50}% ${Math.floor(n/3)*100}%`
// Any card without a miniature falls back to an illuminated initial in its hero's colour.
function miniature(id){
  const ed=cd(id)
  if(ed.plate)return miniature(ed.plate)
  if(ed.curse)return `<span aria-hidden="true" class="art drawing"><span class="abbey-art" style="background-position:${ed.art}"></span></span>`
  if(ed.alternate)return `<span aria-hidden="true" class="art drawing"><span class="press-art" style="background-position:${ed.art}"></span></span>`
  id=baseId(id)
  if(id==='laugh')return '<span aria-hidden="true" class="art drawing"><span class="tell-art" style="background-position:100% 100%"></span></span>'
  if(id==='knife')return '<span aria-hidden="true" class="art drawing"><span class="wayside" style="background-position:100% 0"></span></span>'
  if(cards[id].sheet)return `<span aria-hidden="true" class="art drawing"><span class="company-card ${cards[id].sheet}" style="background-position:${cards[id].art}"></span></span>`
  const n=marginalia.indexOf(id)
  if(n>=0)return `<span aria-hidden="true" class="art drawing"><span class="margin-art" style="${cell(n)}"></span></span>`
  const sheet=plates.findIndex(ids=>ids.includes(id))
  if(sheet>=0)return `<span aria-hidden="true" class="art drawing"><span class="plate plate${sheet+1}" style="${cell(plates[sheet].indexOf(id))}"></span></span>`
  const pos=folios[id],c=cards[id]
  if(!pos&&id!=='shiv')return `<span aria-hidden="true" class="art drawing"><span class="initial" style="--hue:${c.h>=0?heroes[c.h][2]:'#6b3a1f'}">${c.n[0]}</span></span>`
  const image=pos ? `class="leaf" style="background-position:${pos[0]}% ${pos[1]}%"` : 'class="fox"'
  return `<span aria-hidden="true" class="art drawing"><span ${image}></span></span>`
}
// Three 3x3 sheets, in the same order as the relics table.
function relicIcon(n){
  if(relics[n][5])return `<span aria-hidden="true" class="art sheet3 ${{abbey:'abbey-art',fair:'fair-art',company:'company-art'}[relics[n][5].sheet]||'crypt-relic'}" style="background-position:${relics[n][5].art}"></span>`
  const sheet=Math.floor(n/9),slot=n%9
  return `<span aria-hidden="true" class="art sheet3 relics${sheet}" style="background-position:${slot%3*50}% ${Math.floor(slot/3)*50}%"></span>`
}
function relicTile(id,note=''){
  const r=relics[id],way=r[3]?heroes[r[2]][7].find(s=>s[0]===r[3])[1]:heroes.some((x,h)=>starterOf(h)===id)?'Starting relic':''
  return `<div class="relic">${relicIcon(id)}<div><b>${r[0]}</b>${way?` <i class="way">${heroes[r[2]][0]} · ${way}</i>`:''}${r[5]&&r[5].from?` <i class="way">${r[5].from}</i>`:''}<br>${r[1]}${note}</div></div>`
}
function bar(){
 return `<div class="row nav"><strong>${emblem(heroIndex,'bar-emblem')}<span class="bar-name">${hero[0]} · </span>${hp}/${maxHP} HP · ${gold} gold</strong><button data-action="deck">Deck (${deck.length})</button><button data-action="relics">Relics (${owned.length})</button></div>`
}

// Map
// Day 5 of Act I and day 6 of Act II hold a Printing House in place of a wayside stop.
// The Alchemist (Act I day 2, Act II day 5) and the Cursed Abbey (Act I day 3, Act II day 1) each replace a battle.
const rowsByAct=[
 [['battle','battle','event'],['alchemist','shop','event'],['elite','cursed','rest'],['treasure','treasure','treasure'],['battle','elite','press'],['shop','rest','elite'],['rest','battle','ink'],['boss']],
 [['cursed','event','battle'],['elite','shop','battle'],['event','battle','rest'],['treasure','treasure','treasure'],['elite','alchemist','shop'],['press','rest','elite'],['rest','rest','ink'],['boss']],
 // Act III: six days. Every road meets the Illuminator on day 3, then splits into the three materials.
 [['battle','battle','shop'],['rest','treasure','elite'],['elite'],['material','material','material'],['rest','shop','ink'],['boss']]
]
function generate(){
 const a=acts[act-1],rows=rowsByAct[act-1]
 // Rows run from 92% to 8% of the height. Act III keeps its lanes near 26%, 50% and 74% to clear the border art.
 const lane=c=>act===3?26+24*c+Math.random()*4-2:23+27*c+Math.random()*8-4
 const map=rows.map((types,r)=>shuffle(types).map((type,c)=>({
   type,r,c,x:types.length===1?50:lane(c),y:92-r*84/(rows.length-1),next:[]
 })))
 // Deal opponents once per map. No duplicate enemies within a row. A lone elite stop is the act's set piece.
 for(const row of map)if(row.length===1&&row[0].type==='elite')row[0].enemy=a.midboss
 const mats=shuffle(Object.keys(materials))
 for(const n of map.flat().filter(n=>n.type==='material'))n.material=mats.pop()
 // Each Printing House rolls its three notes once, so Back and reloads show the same ones.
 for(const n of map.flat().filter(n=>n.type==='press'))n.notes=shuffle(Object.keys(notes)).slice(0,3)
 // The Alchemist's three bottles are rolled once. sample and bought hold the index taken, -1 for none.
 for(const n of map.flat().filter(n=>n.type==='alchemist')){n.stock=shuffle(Object.keys(bottles)).slice(0,3);n.sample=-1;n.bought=-1}
 for(const type of ['battle','elite']){
   let bag=shuffle(a[type])
   for(const row of map){
     const nodes=row.length>1?row.filter(n=>n.type===type):[]
     if(nodes.length>bag.length)bag=shuffle(a[type])
     for(const n of nodes)n.enemy=bag.pop()
   }
 }
 map[map.length-1][0].enemy=a.bosses[Math.floor(Math.random()*a.bosses.length)]
 // Events never repeat within a run.
 let tales=shuffle(Object.keys(events).filter(id=>!seen.includes(id)))
 for(const n of map.flat().filter(n=>n.type==='event')){
   if(!tales.length)tales=shuffle(Object.keys(events))
   n.event=tales.pop();seen.push(n.event)
 }
 attachFair(map)
 // Straight roads guarantee reachability. Add a fork across each lane boundary
 // in one direction only, so two diagonals can never cross.
 for(let r=0;r<map.length-1;r++){
   const row=map[r],next=map[r+1]
   // A lone stop opens onto every lane of the next row (the split after the Illuminator).
   if(row.length===1){row[0].next.push(...next);continue}
   row.forEach((n,i)=>n.next.push(next[i]||next[0]))
   if(next.length===1)continue
   for(let i=0;i<2;i++){
     const j=Math.random()<.5?i:i+1
     row[j].next.push(next[j===i?i+1:i])
   }
 }
 if(act===2)markHunt(map)
 return map
}
function available(){return node?node.next:road[0]}
function chart(){
 phase='map'
 if(node){node.done=true;node.reward=0}
 save('map')
 const open=available()
 const points=road.flat()
 const links=points.map(a=>a.next.map(b=>{
   const active=a===node,done=trail.includes(a)&&trail.includes(b)
   return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${done?'#186154':active?'#ae2914':'#785533'}" stroke-width="${active||done?4:2}" stroke-dasharray="${done?'none':'4 5'}" vector-effect="non-scaling-stroke"/>`
 }).join('')).join('')
 const a=acts[act-1]
 main.innerHTML=bar()+`<section class="atlas"><div class="map act${act}"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${links}</svg>`+
 points.map(n=>{const k=altOf(n),track=n.hunt&&!k&&!huntWon()&&n.r>trail.length
  const badge=k?fairBadge(k,k==='hunt'?'live':''):track?fairBadge('hunt','track'):''
  const also=k?' or '+altName(n):track?', the beast’s track on day '+(n.r+1):''
  return `<button class="pin ${n.type} ${open.includes(n)?'open':trail.includes(n)?'done':''}" style="left:${n.x}%;top:${n.y}%" ${open.includes(n)?'':'disabled'} data-action="visit" data-index="${n.c}" title="${placeName(n)}${k?' or '+altName(n):''}" aria-label="${placeName(n)}${also}, day ${n.r+1}${trail.includes(n)?', visited':''}">${landmark(n.type,n.enemy||n.material)}${badge}</button>`}).join('')+
 `</div><aside><small>Act ${a.numeral} · Day ${trail.length+1} of ${road.length}${asc?' · Ascension '+asc:''}</small><h2>${a.name}</h2><p>${partner>=0?'Double Ink · '+heroes[partner][0]+'<br>':''}Travel upward. Choose a gold-rimmed stop.</p>`+
 `<div class="bossahead">${landmark('boss',bossOf())}<span><small>Waiting at the end of the road</small><b>${beasts[bossOf()][0]}</b><br>${(beasts[bossOf()][4]||{}).hint||''}</span></div>`+
 open.slice().sort((a,b)=>a.x-b.x).map(n=>`<button class="route" data-action="visit" data-index="${n.c}">${landmark(n.type,n.enemy||n.material)}<span><b>${sites[n.type][1]} · ${road[n.r].length===1?'Center':['Left','Center','Right'][n.c]}</b><br>${n.material?placeName(n)+' · '+materials[n.material][2]:n.enemy?placeName(n)+' · '+sites[n.type][2]:sites[n.type][2]}${altOf(n)?`<br><i>or ${altName(n)}: ${altOf(n)==='hunt'?'its trophy and 30 gold':fairs[altOf(n)].text}</i>`:''}</span></button>`).join('')+
 '<div class="legend">'+Object.keys(sites).filter(type=>points.some(n=>n.type===type)).map(type=>`<span>${landmark(type)}${sites[type][1]}</span>`).join('')+Object.keys(fairs).filter(k=>points.some(n=>k==='hunt'?n.hunt:n.alt===k)).map(k=>`<span>${fairBadge(k,'key')}${fairs[k].name}</span>`).join('')+'</div><div class="choices"><button class="action" data-action="bestiary">Bestiary</button><button data-action="deeds" data-index="1">Book of Deeds</button></div></aside></section>'
 window.scrollTo(0,0)
}
function visit(c){
 window.scrollTo(0,0)
 if(phase!=='map')return
 const target=available().find(n=>n.c===c)
 if(!target)return
 if(altOf(target)&&!target.took)return fork(target)
 node=target;trail.push(node)
 save('node')
 enter()
}
// Entering a stop is separate from choosing it, so a saved run can re-enter the stop it was on.
function enter(){
 if(node.took==='alt'){
  if(node.alt==='gambler')return gambler()
  if(node.alt==='tournament')return tournament()
  if(node.alt==='library')return library()
  if(node.hunt)return huntStop()
 }
 if(node.type==='treasure')return treasure('vault')
 if(node.type==='ink')return draft('The travelling scribe','duel')
 if(node.type==='rest')return abbey()
 if(node.type==='shop')return shop()
 if(node.type==='event'&&!node.enemy)return tale(node.event)
 if(node.type==='material')return materialStop()
 if(node.type==='press')return press()
 if(node.type==='alchemist')return alchemist()
 if(node.type==='cursed')return cursedAbbey()
 stage=node.type==='boss'?2:node.type==='elite'?1:0
 fight()
 // Set pieces open with a scene over the fight. Close, Begin or Escape skips it.
 const o=beasts[node.enemy]&&beasts[node.enemy][4]
 if(o&&o.intro)show(`${page(o.intro[0])}<h2>${beasts[node.enemy][0]}</h2><p class="intro"><i>${o.intro[1]}</i></p><button class="action" data-action="close">Begin</button>`)
}
// Day 4 of Act III: the stop itself is the choice. The material is stored on this node and used in the final battle.
function materialStop(){
 phase='event-done'
 const [name,cell,text]=materials[node.material]
 main.innerHTML=bar()+scrip(cell,'material-art')+`<small>For the final battle</small><h1>${name}</h1><p>${text}</p><p>You carry it to the end of this act. It works once, in the fight with the Author.</p><button class="action" data-action="onward">Climb on</button>`
}
function abbey(){
 phase='rest'
 const mend=asc>=4?10:14
 main.innerHTML=bar()+scene('abbey')+`<h1>Abbey of Thorns</h1><p>The monks offer a bed, a clean page or a gilded one.</p><div class="choices"><button class="action" data-action="heal">Heal ${mend} HP</button><button class="action" data-action="forget">Erase a card</button><button class="action" data-action="gild" ${deck.some(canUpgrade)?'':'disabled'}>Illuminate a card</button></div>`
}
const restHeal=()=>{heal(asc>=4?10:14);chart()}
function forget(){pickCard('Erase one card','It leaves your deck for the rest of the run.',()=>true,i=>{deck.splice(i,1);chart()},'Back',abbey)}
function gild(){pickCard('Illuminate one card','Each card shows how it will read once illuminated.',canUpgrade,i=>illuminate(i,chart,gild),'Back',abbey,true)}
// Manual illumination. A starter type compares its current card, the gilded upgrade and the alternate edition,
// and the choice is confirmed once. Back returns to the card list without spending the visit. Other cards are gilded.
function illuminate(i,done,back){
 if(!hasAlt(deck[i])){deck[i]=edition(deck[i],'+');return done()}
 picking={i,done,back,ed:''};compare()
}
function compare(){
 phase='compare'
 const {i,ed}=picking,id=deck[i]
 const choice=(mark,label,k)=>`<div class="edition"><small>${label}</small>${card(edition(id,mark),k,'edition').replace('<button class="',`<button aria-pressed="${ed===mark}" class="${ed===mark?'chosen ':''}`)}</div>`
 main.innerHTML=bar()+pressScene('100% 0%')+`<h2>Choose an edition</h2><p>Gild this card as it is, or have it set in its alternate edition. Either one is final for this copy.</p><div class="compare"><div class="edition"><small>Now</small>${card(id,0,'read')}</div>${choice('+','Gilded',0)}${choice('*','Alternate',1)}</div><div class="choices"><button class="action" data-action="editionok" ${ed?'':'disabled'}>${ed?'Illuminate as '+cd(edition(id,ed)).n:'Choose an edition'}</button><button data-action="editionback">Back</button></div>`
}
function pickEdition(k){if(phase!=='compare')return;picking.ed=k?'*':'+';compare();main.querySelector('[data-action="editionok"]').focus()}
function confirmEdition(){
 if(phase!=='compare'||!picking.ed)return
 phase='busy';deck[picking.i]=edition(deck[picking.i],picking.ed);picking.done()
}
// A reusable deck picker for erasing, illuminating and copying cards.
function pickCard(title,text,filter,done,skip='Skip',back=chart,preview=false){
 phase='pick';picking={done,back}
 main.innerHTML=bar()+`<h2>${title}</h2><p>${text}</p><div class="hand">`+deck.map((id,i)=>filter(id)?card(preview?edition(id,'+'):id,i,'pick',preview&&hasAlt(id)?'<span class="weave">Or its alternate edition</span>':''):'').join('')+`</div><button class="action" data-action="pickskip">${skip}</button>`
}
function picked(i){if(phase==='pick'&&deck[i]){phase='busy';picking.done(i)}}
// What a stop offers is rolled once and saved with the stop, so a reload returns to the same choice.
const kept=(o,kind,ok)=>o&&o.kind===kind&&Array.isArray(o.ids)&&o.ids.length&&o.ids.every(ok)
function treasure(kind,title=''){
 phase='treasure';node.pending=kind
 if(!kept(node.relicOffer,kind,id=>relics[id]&&!has(id))){
  const ids=shuffle(relicPool()).slice(0,kind==='elite'?2:3)
  // An encounter's own relic joins the usual elite choices while you don't own it.
  const own=kind==='elite'&&groups[node.enemy]&&groups[node.enemy].relic
  if(own&&!has(own))ids.push(R[own])
  node.relicOffer={kind,title,ids}
 }
 choices=node.relicOffer.ids.slice()
 if(!choices.length)return kind==='vault'?chart():draft(title,kind==='boss'?'boss':'elite')
 save('relics')
 main.innerHTML=bar()+scene('vault')+(title?`<small>${title}</small>`:'')+'<h1>Choose a relic</h1><p>Its blessing lasts for this run.</p><div class="treasures">'+choices.map(id=>`<button class="paper" data-action="claim" data-index="${id}">${relicTile(id)}</button>`).join('')+'</div>'
}
// A relic is never owned twice.
function gainRelic(id){if(owned.includes(id))return;owned.push(id);if(id===6){maxHP+=10;heal(10)}}
function claim(id){
 if(phase!=='treasure'||!choices.includes(id))return
 gainRelic(id)
 if(node.pending!=='vault'){node.claimed=true;save('reward')}
 if(node.pending==='elite')draft('Elite defeated','elite')
 else if(node.pending==='boss')draft((beasts[node.enemy]?beasts[node.enemy][0]:'The guardian')+'’s hoard','boss')
 else chart()
}
// Drafts weight rarity by where the reward comes from. Bosses always offer rares.
function pool(r){return Object.keys(cards).filter(id=>(cards[id].h===heroIndex||cards[id].s==='bestiary')&&!cards[id].tok&&cards[id].r!=='b'&&(!r||cards[id].r===r))}
// 'rare' is a rare-only draft that isn't a boss reward (it never advances the act).
function roll(kind){const x=Math.random();return kind==='boss'||kind==='rare'?'r':kind==='elite'?(x<.15?'r':x<.6?'u':'c'):(x<.07?'r':x<.4?'u':'c')}
function offer(kind,n=3){
 const out=[]
 for(let k=0;k<n*6&&out.length<n;k++){
   const options=pool(roll(kind)).filter(id=>!out.includes(id))
   if(options.length)out.push(options[Math.floor(Math.random()*options.length)])
 }
 return out
}
function draft(title,kind){
 phase='reward';node.pending=kind
 if(!kept(node.offer,kind,id=>cards[id]))node.offer={kind,title,ids:offer(kind)}
 choices=node.offer.ids.slice()
 save('draft')
 main.innerHTML=bar()+scene(node.type==='ink'?'scribe':'victory')+`<small>${title}</small><h1>Inscribe a card</h1><p>Choose one card to keep for the rest of the run.</p><div class="hand">${choices.map((id,i)=>card(id,i,'take')).join('')}</div><button class="action" data-action="take" data-index="-1">Skip reward</button>`
}
function take(i){
 if(phase!=='reward')return
 if(i>=0)deck.push(choices[i])
 if(node.pending==='boss'&&act<acts.length)return nextAct()
 chart()
}
function nextAct(){
 const fallen=beasts[node&&node.enemy]?beasts[node.enemy][0]:'The guardian of the road'
 phase='act';act++
 const mended=asc>=9?0:Math.ceil((maxHP-hp)/2)
 hp+=mended;road=generate();trail=[];node=null;save('map')
 if(act===3)return main.innerHTML=bar()+page('0% 0%')+honours(false,false)+`<small>Act III</small><h1>${acts[2].name}</h1><p>${fallen} has fallen. The door at the end of the Crown Road opens onto a staircase. On the desk above, someone has already written how you die.${mended?` You rest on the stair and recover ${mended} HP.`:''}</p><button class="action" data-action="onward">Climb the stair</button>`
 main.innerHTML=bar()+scene('victory')+honours(false,false)+`<small>Act II</small><h1>${acts[1].name}</h1><p>${fallen} has fallen and the Crown Road lies open. ${beasts[bossOf()][0]} waits at its end, and the beasts on the way are older and meaner.${mended?` You rest at the road’s edge and recover ${mended} HP.`:''}</p><button class="action" data-action="onward">Take the road</button>`
}

// The Printing House: one job per visit, previewed before paying. Not a merchant, so the Crown Key doesn't apply.
const PRINT=65,MARGIN=35
let pressing={}
const pressScene=cell=>`<div class="vignette press" aria-hidden="true" style="background-position:${cell}"></div>`
const notable=id=>pressable(id)&&!parseId(id).note
function press(){
 phase='press';pressing={}
 if(!node.notes){node.notes=shuffle(Object.keys(notes)).slice(0,3);save('node')}
 const can=[deck.some(pressable),deck.some(notable)],cost=[PRINT,MARGIN]
 const why=k=>!can[k]?(k?'Every card already has a note.':'You have no card to copy.'):gold<cost[k]?`You need ${cost[k]-gold} more gold.`:''
 main.innerHTML=bar()+pressScene('0% 0%')+`<small>Printing House</small><h1>The Printing House</h1><p>The printer holds up two pages. “Same words,” he says. “Different ending.” He takes one job per visit. You have ${gold} gold.</p><div class="choices column">`+
  `<button class="route" data-action="pressjob" data-index="0" ${why(0)?'disabled':''}><span><b>Print a copy · ${PRINT} gold</b><br>Add a copy of one card in your deck, in the same edition. Margin notes are handwritten, so they stay with the original.${why(0)?`<br><i>${why(0)}</i>`:''}</span></button>`+
  `<button class="route" data-action="pressjob" data-index="1" ${why(1)?'disabled':''}><span><b>Add marginalia · ${MARGIN} gold</b><br>Write one note on a card that has none: ${node.notes.map(k=>notes[k][0]).join(', ')}.${why(1)?`<br><i>${why(1)}</i>`:''}</span></button>`+
  `</div><button class="action" data-action="leave">Leave without printing</button>`
}
function pressJob(k){
 if(phase!=='press'&&phase!=='pressnote'&&phase!=='pressconfirm')return
 if(k===0)return pickCard('Print a copy',`Choose the card to copy for ${PRINT} gold. The copy has the same edition and no note.`,pressable,i=>pressPreview({job:'print',i}),'Back',press)
 pickCard('Add marginalia',`Choose a card without a note. The note costs ${MARGIN} gold.`,notable,i=>pressNotes(i),'Back',press)
}
function pressNotes(i){
 phase='pressnote';pressing={job:'note',i}
 main.innerHTML=bar()+pressScene('100% 100%')+`<h2>Choose a note</h2><p>For ${cd(deck[i]).n}. It belongs to this copy for the rest of the run and works on its first play in each fight.</p><div class="choices column">`+node.notes.map((k,n)=>`<button class="route note-choice" data-action="pressnote" data-index="${n}">${noteIcon(k,'big')}<span><b>${notes[k][0]}</b><br>${notes[k][2]}</span></button>`).join('')+`</div><button class="action" data-action="pressback">Back</button>`
}
function pressNote(n){if(phase==='pressnote'&&node.notes[n])pressPreview({job:'note',i:pressing.i,note:node.notes[n]})}
function pressPreview(job){
 phase='pressconfirm';pressing=job
 const id=deck[job.i],print=job.job==='print',cost=print?PRINT:MARGIN,made=print?plainCopy(id):annotate(id,job.note)
 main.innerHTML=bar()+`<div class="press-confirm"><span class="press-art courier" aria-hidden="true"></span><div><h2>${print?'Print this copy?':'Write this note?'}</h2><p>${print?'The new copy joins your deck. Your original keeps any note it has.':'This copy keeps the note for the rest of the run.'} It costs ${cost} gold, leaving you ${gold-cost}.</p></div></div><div class="hand">${card(made,0,'read')}</div><div class="choices"><button class="action" data-action="pressok">Pay ${cost} gold</button><button data-action="pressback">Back</button></div>`
}
function pressBack(){
 if(phase==='pressnote')return pressJob(1)
 if(phase==='pressconfirm')return pressing.job==='note'?pressNotes(pressing.i):pressJob(0)
}
// Payment, the changed deck and the finished stop are saved together.
function pressOk(){
 if(phase!=='pressconfirm')return
 phase='busy'
 const {job,i,note}=pressing,cost=job==='print'?PRINT:MARGIN,id=deck[i]
 if(!id||gold<cost)return press()
 const made=job==='print'?plainCopy(id):annotate(id,note)
 gold-=cost
 if(job==='print')deck.push(made);else deck[i]=made
 node.done=true;node.job=job;save('map')
 phase='event-done'
 main.innerHTML=bar()+pressScene(job==='print'?'0% 100%':'100% 100%')+`<h1>${job==='print'?'Fresh from the press':'Written in the margin'}</h1><p>${job==='print'?`A new ${cd(made).n} joins your deck.`:`${cd(made).n} now carries the ${notes[note][0]} note.`} You have ${gold} gold.</p><div class="hand">${card(made,0,'read')}</div><button class="action" data-action="onward">Continue</button>`
}

// The Alchemist: one free sample and one bottle for 30 gold, from three rolled once. Every choice is inspected first
// with its effect on the belt. Stock, flags, gold and belt are saved together. Not a merchant: no Crown Key.
const BOTTLE=30
// Its own class: 'abbey' is the older monk-and-chapel picture used by scene('abbey').
const abbeyScene=cell=>`<div class="vignette alchemy" aria-hidden="true" style="background-position:${cell}"></div>`
const beltView=(b=belt,hi=-1)=>`<div class="belt-view" aria-label="Your belt: ${b.map(k=>k?bottles[k][0]:'empty').join(', ')}">`+b.map((k,i)=>`<span class="slot ${k?'':'empty'} ${i===hi?'changed':''}">${k?bottleIcon(k)+'<span class="slot-name">'+bottles[k][0]+'</span>':'<span class="slot-name">Empty</span>'}</span>`).join('')+'</div>'
function alchemist(){
 phase='alchemist'
 if(!node.stock){node.stock=shuffle(Object.keys(bottles)).slice(0,3);node.sample=-1;node.bought=-1;save('node')}
 const state=i=>i===node.sample?'Taken as your free sample':i===node.bought?'Bought':node.sample<0?'Free sample':node.bought<0?`${BOTTLE} gold`:'Not for sale now'
 main.innerHTML=bar()+abbeyScene('0 0')+`<small>Alchemist</small><h1>The Alchemist</h1><p>“For a fever, take the red one. For a siege, take the one with the shield.” One bottle is free. Another costs ${BOTTLE} gold. You have ${gold} gold.</p>`+beltView()+
  `<div class="choices column">`+node.stock.map((k,i)=>{const done=i===node.sample||i===node.bought,closed=!done&&node.sample>=0&&node.bought>=0
   return `<button class="route bottle-choice" data-action="bottle" data-index="${i}" ${done||closed?'disabled':''}>${bottleIcon(k,'big')}<span><b>${bottles[k][0]} · ${state(i)}</b><br>${bottles[k][3]}</span></button>`}).join('')+
  `</div><button class="action" data-action="leave">${node.sample<0&&node.bought<0?'Leave without a bottle':'Leave'}</button>`
}
function inspectStock(i){
 if(phase!=='alchemist'&&phase!=='alchemypick')return
 const k=node.stock[i]
 if(!k||i===node.sample||i===node.bought||node.sample>=0&&node.bought>=0)return
 phase='alchemypick';picking={bottle:i}
 const free=node.sample<0,short=!free&&gold<BOTTLE,closed=!free&&node.bought>=0
 const slot=belt.indexOf(null),pay=free?'Take it free':`Buy it for ${BOTTLE} gold`
 // A full belt asks which bottle to pour out. Cancelling keeps everything.
 const options=short||closed?'':slot>=0?`<button class="action" data-action="stock" data-index="${slot}">${pay}</button>`:
  belt.map((b,s)=>`<button class="action" data-action="stock" data-index="${s}">${pay}, replacing ${bottles[b][0]}</button>`).join('')
 const after=slot>=0?belt.map((b,s)=>s===slot?k:b):belt
 main.innerHTML=bar()+abbeyScene('100% 0')+`<h2>${bottleIcon(k,'big')} ${bottles[k][0]}</h2><p>${bottles[k][3]} In a fight it takes no energy and doesn’t count as playing a card. One potion each turn.</p>`+
  `<p>Your belt now, then after:</p>`+beltView()+(slot>=0?beltView(after,slot):'<p><i>Your belt is full. Choose a bottle to replace, or go back.</i></p>')+
  (short?`<p><i>You need ${BOTTLE-gold} more gold.</i></p>`:'')+`<div class="choices">${options}<button data-action="stockback">Back</button></div>`
}
function takeStock(slot){
 if(phase!=='alchemypick')return
 const i=picking.bottle,k=node.stock[i],free=node.sample<0
 if(!k||i===node.sample||i===node.bought||slot<0||slot>1)return
 if(!free&&(node.bought>=0||gold<BOTTLE))return
 phase='busy'
 if(free)node.sample=i;else{gold-=BOTTLE;node.bought=i}
 belt[slot]=k
 save('node')
 alchemist()
}

// The Cursed Abbey: two relics not owned yet, each with its curse, rolled on the first visit and saved.
// Or, when a curse is in the deck, lift one for free. Either way the visit resolves once.
const bargains=['courier','supper','codex']
const curseOf=k=>relics[R[k]][5].curse
function cursedAbbey(){
 phase='cursed'
 if(!node.pairs){node.pairs=shuffle(bargains.filter(k=>!has(k))).slice(0,2);save('node')}
 const offers=node.pairs.filter(k=>!has(k)),cursed=deck.some(id=>cd(id).curse)
 main.innerHTML=bar()+abbeyScene('0 100%')+`<small>Cursed Abbey</small><h1>The Cursed Abbey</h1><p>The monk lays two reliquaries on the altar. Each has a name scratched out beneath it. Take one relic and its curse together${cursed?', or ask him to lift a curse you carry, free':''}.</p><div class="bargains">`+
  offers.map(k=>`<div class="bargain">${relicTile(R[k])}<div class="curse-side">${card(curseOf(k),0,'read')}</div><button class="action" data-action="bargain" data-index="${bargains.indexOf(k)}">Take ${relics[R[k]][0]} and ${cards[curseOf(k)].n}</button></div>`).join('')+
  (offers.length?'':'<p><i>The reliquaries are empty for you.</i></p>')+`</div><div class="choices">`+(cursed?`<button class="action" data-action="cleanse">Lift a curse, free</button>`:'')+`<button data-action="leave">Leave</button></div>`
}
function bargain(n){
 const k=bargains[n]
 if(phase!=='cursed'||!node.pairs.includes(k)||has(k))return
 phase='bargain';picking={bargain:k}
 main.innerHTML=bar()+abbeyScene('0 100%')+`<h2>Take both?</h2><p>The relic is yours for the run. The curse goes into your deck until you erase it or lift it.</p><div class="bargain">${relicTile(R[k])}<div class="curse-side">${card(curseOf(k),0,'read')}</div></div><div class="choices"><button class="action" data-action="bargainok">Take them</button><button data-action="cursedback">Back</button></div>`
}
function bargainOk(){
 if(phase!=='bargain')return
 const k=picking.bargain
 if(has(k))return cursedAbbey()
 phase='busy'
 gainRelic(R[k]);deck.push(curseOf(k))
 node.done=true;node.took=k;save('map')
 phase='event-done'
 main.innerHTML=bar()+abbeyScene('0 100%')+`<h1>${relics[R[k]][0]}</h1><p>The monk closes the reliquary. ${cards[curseOf(k)].n} is in your deck now.</p>${relicTile(R[k])}<button class="action" data-action="onward">Continue</button>`
}
function cleanse(){
 if(phase!=='cursed'&&phase!=='cleanse')return
 pickCard('Lift a curse','The dove carries it away. Your relic stays.',id=>cd(id).curse,i=>cleanseAsk(i),'Back',cursedAbbey)
}
function cleanseAsk(i){
 phase='cleanse';picking={curse:i}
 main.innerHTML=bar()+abbeyScene('100% 100%')+`<h2>Lift ${cd(deck[i]).n}?</h2><p>It leaves your deck for good. Your relics stay. The monk does this once, in place of a bargain.</p><div class="hand">${card(deck[i],0,'read')}</div><div class="choices"><button class="action" data-action="cleanseok">Lift it</button><button data-action="cleanseback">Back</button></div>`
}
function cleanseOk(){
 if(phase!=='cleanse')return
 const i=picking.curse,id=deck[i]
 if(!id||!cd(id).curse)return cursedAbbey()
 phase='busy'
 deck.splice(i,1);node.done=true;node.lifted=id;save('map')
 phase='event-done'
 main.innerHTML=bar()+abbeyScene('100% 100%')+`<h1>Lifted</h1><p>${cd(id).n} is gone from your deck.</p><button class="action" data-action="onward">Continue</button>`
}

// The Crown Fair and the Wild Hunt: optional encounters attached to an ordinary stop on newly rolled maps.
// The stop keeps its type, links and event; choosing the stop shows both and commits one (node.took: 'base' or 'alt').
// Saved maps without these fields are left alone. Cells: locations.webp for badges, fair-scenes.webp, fair-prizes.webp.
const fairs={
 gambler:{name:'The Gambler',badge:'50% 50%',scene:'100% 0',text:'Stake 15 gold on higher or lower, for up to 40.'},
 tournament:{name:'The Tournament',badge:'100% 0',scene:'0 0',text:'Three duels in a row for a growing purse: up to 75 gold and a rare card.'},
 library:{name:'The Ruined Library',badge:'0 50%',scene:'0 100%',text:'Take a card from another hero’s book for 4 HP.'},
 hunt:{name:'The Wild Hunt',badge:'50% 100%',scene:'100% 100%',text:'Hunt a roaming beast for its trophy and 30 gold.'}
}
const bouts=['squire','chequer','peacock'],boutPrize=[[25,null,'Blue Ribbon','0 0'],[50,'duel','Chequer Shield','50% 0'],[75,'rare','Peacock Helm','100% 0']]
const books=[['Red · The Sword','0 50%',['bash','parry','lance']],['Blue · The Star','50% 50%',['ember','veil','frostbolt']],['Green · The Fox','100% 50%',['shiv','dash','aim']]]
const quarry={hartboar:'tusk',moonstag:'antler',cockatrice:'eye'}
function attachFair(map){
 if(act===1){
  const ev=map[1].find(n=>n.type==='event')
  if(ev){ev.alt='gambler';const r=shuffle([1,2,3,4,5,6,7,8,9]),k=r.findIndex(x=>x>=3&&x<=7);ev.ranks=[r[k],...r.filter((x,i)=>i!==k)]}
  const duel=map[4].find(n=>n.type==='battle');if(duel)duel.alt='tournament'
 }
 if(act===2){const ev=map[2].find(n=>n.type==='event');if(ev){ev.alt='library';ev.books=books.map(b=>b[2][Math.floor(Math.random()*3)])}}
}
// The beast walks one connected stop per day from day 4 to day 6, taking a diagonal when there is one.
function markHunt(map){
 const beast=shuffle(Object.keys(quarry))[0],pick=a=>a[Math.floor(Math.random()*a.length)]
 let at=pick(map[3]);at.hunt=beast
 for(let r=4;r<=5;r++){const diag=at.next.filter(m=>m.c!==at.c);at=pick(diag.length?diag:at.next);at.hunt=beast}
}
// The hunt is open on the beast's stop for the day being chosen, until it is won.
const huntWon=()=>road.flat().some(n=>n.huntWon)
// Only stops still ahead offer (and show) an alternative.
const altOf=n=>n.r<trail.length?null:n.alt||(n.hunt&&!huntWon()&&n.r===trail.length?'hunt':null)
const altName=n=>{const k=altOf(n);return k==='hunt'?'Hunt the '+beasts[n.hunt][0]:k?fairs[k].name:''}
const fairBadge=(k,cls='')=>`<span class="fair-badge ${cls}" aria-hidden="true" style="background-position:${fairs[k].badge}"></span>`
const fairScene=cell=>`<div class="vignette fair" aria-hidden="true" style="background-position:${cell}"></div>`
const prizeIcon=(cell,cls='')=>`<span class="prize-art ${cls}" aria-hidden="true" style="background-position:${cell}"></span>`
// Choosing a stop with an alternative shows both before anything is committed.
let forking=null
function fork(n){
 phase='fork';forking=n
 const k=altOf(n),ord=n.enemy?placeName(n)+' · '+sites[n.type][2]:sites[n.type][2]
 const altText=k==='hunt'?huntText(n.hunt,n):fairs[k].text
 main.innerHTML=bar()+fairScene(fairs[k].scene)+`<h2>Two ways at this stop</h2><p>Day ${n.r+1}. Choose one; the other is gone for this run.</p><div class="choices column">`+
  `<button class="route fork-choice" data-action="forkgo" data-index="0">${landmark(n.type,n.enemy||n.material)}<span><b>${sites[n.type][1]}</b><br>${ord}</span></button>`+
  `<button class="route fork-choice" data-action="forkgo" data-index="1">${fairBadge(k,'big')}<span><b>${altName(n)}</b><br>${altText}${k==='hunt'?`<br><i>Instead of the ${sites[n.type][1].toLowerCase()}.</i>`:''}</span></button>`+
  `</div><button class="action" data-action="forkback">Back to the map</button>`
}
function forkGo(k){
 if(phase!=='fork'||!forking)return
 const n=forking;forking=null
 n.took=k?'alt':'base';phase='map';visit(n.c)
}
// A fighter as this stop would build it (day scaling and ascension), without starting a fight.
function previewFoe(id,st,n=node){
 const keep=scaling,u=uidNext
 scaling={scale:n.r+(acts[act-1].lift||0),bump:[asc>=2?1:0,asc>=7?2:0,asc>=10?3:0][st],tough:(partner>=0?1.15:1)*[1,asc>=1?1.15:1,asc>=3?1.15:1][st],many:false}
 const f=makeFoe(id,false);scaling=keep;uidNext=u;return f
}
const pattern=f=>f.hits.map(h=>h[1]?h[0]+' '+h[1]:h[0]).join(', ')
const huntText=(id,n)=>{const t=relics[R[quarry[id]]],f=previewFoe(id,1,n);return `${f.name}, ${f.max} HP: ${pattern(f)}. ${tipOf(id)} Trophy: ${t[0]} (${t[1]}) and 30 gold.`}

// The Tournament: three fresh fights with current HP, deck, belt and relics; no gold, draft or rest between rounds.
// node.tourney: rounds won and whether the purse is paid. Each win is saved before the intermission shows.
function tournament(){
 phase='tourney'
 if(!node.tourney){node.tourney={round:0,paid:false};save('node')}
 const t=node.tourney
 // A round once started is fought out: a reload restarts that round, never the intermission before it.
 if(t.fighting&&!t.paid&&t.round<3){stage=0;return fight()}
 main.innerHTML=bar()+fairScene('0 0')+`<small>The Crown Fair</small><h1>The Tournament</h1><p><i>The herald calls your name. The hare has already drawn his sword.</i></p><p>You have ${hp}/${maxHP} HP. Each round is a fresh fight with no rest between. Leave after a win with that round's purse; a defeat ends the run.</p><div class="bouts">`+
  bouts.map((id,i)=>{const [g,d,award,cell]=boutPrize[i],state=i<t.round?'won':i===t.round?'next':'later',f=previewFoe(id,0)
   return `<div class="bout ${state}">${prizeIcon(cell)}<img src="assets/${beasts[id][4].art}.webp" alt=""><div><b>${award} · ${f.name}</b> · ${f.max} HP<br>${pattern(f)}<br><i>Purse if you leave after it: ${purse(g)} gold${d==='duel'?' and a card':d==='rare'?' and a rare card':''}${state==='won'?' · Won':''}</i></div></div>`}).join('')+
  `</div><div class="choices">`+(t.round<3?`<button class="action" data-action="bout">${t.round?'Fight round '+(t.round+1)+': ':'Enter the lists: '}${beasts[bouts[t.round]][0]}</button>`:'')+
  (t.round>0&&t.round<3?`<button data-action="purse">Take the purse: ${purse(boutPrize[t.round-1][0])} gold${boutPrize[t.round-1][1]?' and a card':''}</button>`:'')+`</div>`
}
function startBout(){
 if(phase!=='tourney'||node.tourney.paid||node.tourney.round>=3)return
 node.tourney.fighting=true;save('node')
 stage=0;fight()
}
function boutWon(){
 const t=node.tourney
 t.round++;t.fighting=false
 if(t.round===3)return payPurse()
 save('node')
 tournament()
}
// The purse is paid once: gold, then the round's draft if it has one.
function payPurse(){
 const t=node.tourney
 if(!t||t.paid||!t.round)return
 if(phase!=='tourney'&&phase!=='battle')return
 const [g,d,award]=boutPrize[t.round-1]
 t.paid=true;t.draft=d;gold+=purse(g);node.done=true;node.reward=purse(g);save('reward')
 rewards()
}

// The Gambler: ranks 1 to 9 shuffled once (node.ranks), the first shown. 15 gold on higher or lower pays 24;
// a second call on the next card risks it for 40. A 1 or a 9 settles at 24. Every step is saved.
const STAKE=15,PAY1=24,PAY2=40
function odds(seen){const r=seen[seen.length-1],left=[1,2,3,4,5,6,7,8,9].filter(x=>!seen.includes(x));return {left,hi:left.filter(x=>x>r).length,lo:left.filter(x=>x<r).length}}
function gambler(){
 phase='gamble'
 const g=node.gamble||{step:'offer'},R0=node.ranks
 const seen=R0.slice(0,g.step==='offer'?1:g.step==='won'?2:g.step==='bust'||g.step==='jackpot'?3:2)
 const o=odds(seen.slice(0,g.step==='offer'?1:2)),cardRow=seen.map(x=>`<span class="rank">${x}</span>`).join('')
 let body=''
 if(g.step==='offer')body=`<p>The card shows <b>${R0[0]}</b>. Left in the deck: ${o.left.join(', ')}. Higher wins on ${o.hi} of ${o.left.length}, lower on ${o.lo} of ${o.left.length}.</p><p>Stake ${STAKE} gold for one call. A right call pays ${PAY1} gold in all; then you may risk it once more for ${PAY2}. You have ${gold} gold.</p>`+
  `<div class="choices"><button class="action" data-action="call" data-index="1" ${gold<STAKE?'disabled':''}>Higher · ${o.hi} in ${o.left.length}</button><button class="action" data-action="call" data-index="0" ${gold<STAKE?'disabled':''}>Lower · ${o.lo} in ${o.left.length}</button><button data-action="gamblerleave">Take the wayside stop instead</button></div>`+(gold<STAKE?`<p><i>You need ${STAKE-gold} more gold to play.</i></p>`:'')
 else if(g.step==='won')body=`<p>He turns up a <b>${R0[1]}</b>. You called it: the pot is ${PAY1} gold.</p><p>Left: ${o.left.join(', ')}. Higher wins on ${o.hi} of ${o.left.length}, lower on ${o.lo} of ${o.left.length}. Risk the pot on one more call for ${PAY2} gold in all, or collect.</p>`+
  `<div class="choices"><button class="action" data-action="collect">Collect ${PAY1} gold</button><button data-action="call" data-index="11">Higher for ${PAY2} · ${o.hi} in ${o.left.length}</button><button data-action="call" data-index="10">Lower for ${PAY2} · ${o.lo} in ${o.left.length}</button></div>`
 main.innerHTML=bar()+fairScene('100% 0')+`<small>The Crown Fair</small><h1>The Gambler</h1><p><i>The fox turns up a ${['','one','two','three','four','five','six','seven','eight','nine'][R0[0]]}. “Higher or lower?” he asks. “No second guesses.”</i></p><div class="ranks">${cardRow}</div>${body}`
}
function call(code){
 if(phase!=='gamble')return
 const g=node.gamble||{step:'offer'},R0=node.ranks,second=code>=10,high=code%10===1
 const [a,b]=second?[R0[1],R0[2]]:[R0[0],R0[1]],right=high?b>a:b<a
 if(!second){
  if(g.step!=='offer'||gold<STAKE)return
  phase='busy';gold-=STAKE;node.gamble={step:right?'won':'lost',stake:STAKE}
  // A 1 or a 9 leaves nothing to call: it settles at 24.
  if(right&&(b===1||b===9)){gold+=PAY1;node.gamble.step='settled';return gambleDone(`He turns up a ${b}. Nothing is left to call, so he pays you ${PAY1} gold.`)}
  if(!right)return gambleDone(`He turns up a ${b}. The fox sweeps your ${STAKE} gold into his hat.`)
  save('node');return gambler()
 }
 if(g.step!=='won')return
 phase='busy';node.gamble.step=right?'jackpot':'bust'
 if(right){gold+=PAY2;return gambleDone(`He turns up a ${b}. The fox pays ${PAY2} gold and shuffles, scowling.`)}
 gambleDone(`He turns up a ${b}. The pot is gone.`)
}
function collect(){if(phase!=='gamble'||(node.gamble||{}).step!=='won')return;phase='busy';node.gamble.step='collected';gold+=PAY1;gambleDone(`You pocket ${PAY1} gold.`)}
function gambleDone(text){
 node.done=true;save('map')
 phase='event-done'
 main.innerHTML=bar()+fairScene('100% 0')+`<h1>The Gambler</h1><div class="ranks">${node.ranks.slice(0,node.gamble.step==='jackpot'||node.gamble.step==='bust'?3:2).map(x=>`<span class="rank">${x}</span>`).join('')}</div><p>${text} You have ${gold} gold.</p><button class="action" data-action="onward">Continue</button>`
}
// Before staking, the ordinary wayside stop is still there. After it, it isn't.
function gamblerLeave(){if(phase!=='gamble'||node.gamble)return;node.took='base';save('node');enter()}

// The Ruined Library: one card per book, rolled once (node.books), for 4 HP. Cards keep their hero and school.
const PAGE=4
function library(){
 phase='library'
 main.innerHTML=bar()+fairScene('0 100%')+`<small>The Crown Fair</small><h1>The Ruined Library</h1><p><i>Someone has torn out every page but the one you need.</i></p><p>Take one card for ${PAGE} HP. You have ${hp} HP.${hp<=PAGE?` <i>You need more than ${PAGE} HP.</i>`:''}</p><div class="books">`+
  node.books.map((id,i)=>`<div class="book">${prizeIcon(books[i][1],'big')}<small>${books[i][0]}</small>${card(id,i,'read')}<button class="action" data-action="page" data-index="${i}" ${hp<=PAGE?'disabled':''}>Take ${cards[id].n}</button></div>`).join('')+
  `</div><button data-action="libraryleave">Take the wayside stop instead</button>`
}
function pageAsk(i){
 if(phase!=='library'||hp<=PAGE||!node.books[i])return
 phase='page';picking={book:i}
 const id=node.books[i]
 main.innerHTML=bar()+fairScene('0 100%')+`<h2>Take ${cards[id].n}?</h2><p>It joins your deck for the run, keeping its ${heroes[cards[id].h][0]} tag. It costs ${PAGE} HP, leaving you ${hp-PAGE}.</p><div class="hand">${card(id,0,'read')}</div><div class="choices"><button class="action" data-action="pageok">Pay ${PAGE} HP</button><button data-action="pageback">Back</button></div>`
}
function pageOk(){
 if(phase!=='page'||hp<=PAGE)return
 phase='busy'
 const id=node.books[picking.book]
 hp-=PAGE;deck.push(id);node.got=id;node.done=true;save('map')
 phase='event-done'
 main.innerHTML=bar()+fairScene('0 100%')+`<h1>${cards[id].n}</h1><p>You tear out the page and keep it. You have ${hp}/${maxHP} HP.</p><div class="hand">${card(id,0,'read')}</div><button class="action" data-action="onward">Continue</button>`
}
function libraryLeave(){if(phase!=='library')return;node.took='base';save('node');enter()}

// The Wild Hunt: an elite fight scaled to its day. Victory: the beast's trophy and 30 gold, nothing else.
function huntStop(){
 stage=1;fight()
 show(`${fairScene('100% 100%')}<h2>${beasts[node.hunt][0]}</h2><p>${tipOf(node.hunt)}</p><p>Trophy: ${relics[R[quarry[node.hunt]]][0]}. ${relics[R[quarry[node.hunt]]][1]}</p><button class="action" data-action="close">Begin</button>`)
}
function huntDone(){
 const t=R[quarry[node.hunt]],g=purse(30)
 gainRelic(t);gold+=g;node.huntWon=true;node.done=true;save('map')
 phase='event-done'
 main.innerHTML=bar()+fairScene('100% 100%')+`<small>The Wild Hunt · +${g} gold</small><h1>${relics[t][0]}</h1><p>The ${beasts[node.hunt][0]} is yours. Its trail ends here.</p>${relicTile(t)}<button class="action" data-action="onward">Continue</button>`
}

// Merchant
const price=n=>Math.round(n*(asc>=8?1.2:1)*(.9+Math.random()*.2))
function stock(){
 const cardsFor=[...['c','c','u','u','r'].map(r=>{const o=pool(r);return o[Math.floor(Math.random()*o.length)]}),...shuffle(marginalia).slice(0,1)]
 const uniq=[...new Set(cardsFor)]
 const sale=Math.floor(Math.random()*uniq.length)
 const relicOptions=shuffle(relicPool()).slice(0,2)
 return {cards:uniq.map((id,i)=>({id,cost:Math.round(price({c:48,u:72,r:130}[cards[id].r])*(i===sale?.5:1)),sale:i===sale})),
   relics:relicOptions.map(id=>({id,cost:price(relics[id][4]?165:145)})),erased:false}
}
const keyOff=()=>has('key')&&node.stock&&!node.stock.keyUsed?15:0
const charge=cost=>Math.max(0,cost-keyOff())
const eraseCost=()=>charge(Math.round(removeCost*(asc>=8?1.2:1)))
function shop(){
 phase='shop'
 if(!node.stock){node.stock=stock();save('node')}
 const s=node.stock,erase=eraseCost()
 const tagFor=(cost,sold,sale)=>`<span class="price ${sold?'sold':''}">${sold?'Sold':charge(cost)+' gold'+(sale?' · sale':'')+(keyOff()?' · Crown Key':'')}</span>`
 main.innerHTML=bar()+scene('vault')+'<h1>The Merchant’s Cart</h1><p>A pedlar spreads his wares on a cloth by the road.</p><h3>Cards</h3><div class="hand">'+
  s.cards.map((it,i)=>card(it.id,i,'buy',tagFor(it.cost,it.sold,it.sale)).replace('data-action="buy"',`data-action="buy" ${it.sold||gold<charge(it.cost)?'disabled':''}`)).join('')+
  '</div><h3>Relics</h3><div class="treasures">'+s.relics.map((it,i)=>`<button class="paper" data-action="buyrelic" data-index="${i}" ${it.sold||gold<charge(it.cost)?'disabled':''}>${relicTile(it.id,'<br>'+tagFor(it.cost,it.sold))}</button>`).join('')+
  `</div><h3>Services</h3><div class="choices"><button class="action" data-action="erasebuy" ${s.erased||gold<erase?'disabled':''}>${s.erased?'Erasure used':'Erase a card · '+erase+' gold'+(keyOff()?' · Crown Key':'')}</button><button class="action" data-action="leave">Leave the cart</button></div>`
}
// The Crown Key's discount is spent only once a sale goes through.
function sold(cost){gold-=charge(cost);if(keyOff())node.stock.keyUsed=true}
function buy(i){
 const it=node.stock&&node.stock.cards[i]
 if(phase!=='shop'||!it||it.sold||gold<charge(it.cost))return
 sold(it.cost);it.sold=true;deck.push(it.id);save('node');shop()
}
function buyRelic(i){
 const it=node.stock&&node.stock.relics[i]
 if(phase!=='shop'||!it||it.sold||gold<charge(it.cost))return
 sold(it.cost);it.sold=true;gainRelic(it.id);save('node');shop()
}
function eraseBuy(){
 const full=Math.round(removeCost*(asc>=8?1.2:1)),cost=charge(full)
 if(phase!=='shop'||node.stock.erased||gold<cost)return
 pickCard('Erase one card',`The merchant scrapes it from the page for ${cost} gold.`,()=>true,i=>{deck.splice(i,1);sold(full);removeCost+=25;node.stock.erased=true;save('node');shop()},'Back',shop)
}

// Wayside events. Each option: label, note, test, outcome. An outcome returns the closing text,
// or opens another screen itself and returns nothing.
const randomUpgrade=n=>{const ids=shuffle(deck.map((id,i)=>canUpgrade(id)?i:-1).filter(i=>i>=0)).slice(0,n);ids.forEach(i=>deck[i]=edition(deck[i],'+'));return ids.length}
const events={
 shrine:{title:'The Wayside Shrine',scene:'abbey',text:'A saint carved into a hollow oak watches the road. Coins glint in the moss at her feet.',options:[
  ['Pray','Heal 12 HP.',()=>true,()=>{heal(12);return 'The bark is warm under your hand. Your wounds close a little.'}],
  ['Take the coins','Gain 45 gold. Lose 6 HP.',()=>true,()=>{gold+=45;lose(6);return 'Thorns hide under the moss. You bleed for the silver.'}],
  ['Leave an offering','Pay 30 gold. Illuminate 2 random cards.',()=>gold>=30,()=>{gold-=30;const n=randomUpgrade(2);return n?'Two pages of your book catch the light and stay that way.':'Nothing in your book needs her blessing.'}]]},
 dice:{title:'The Gambling Monks',scene:'abbey',text:'Three monks crouch over a pair of bone dice. One rattles a cup and grins at you.',options:[
  ['Wager 30 gold','Even odds to win 60.',()=>gold>=30,()=>{if(Math.random()<.5){gold+=30;return 'Double sixes. The monks groan and pay up.'}gold-=30;return 'Snake eyes. The monks pocket your coins with a blessing.'}],
  ['Palm the dice','Thief only. Gain 50 gold.',()=>heroIndex===2,()=>{gold+=50;return 'The dice land how you like. The monks never notice.'}],
  ['Walk on','',()=>true,()=>'You leave them to their sin.']]},
 illuminator:{title:'The Old Illuminator',scene:'scribe',text:'An old scribe with gold leaf on his fingertips offers to finish a page of your book.',options:[
  ['Let him work','Illuminate a card of your choice.',()=>deck.some(canUpgrade),()=>{gild2();}],
  ['Pay for two pages','Pay 40 gold. Illuminate 2 random cards.',()=>gold>=40,()=>{gold-=40;randomUpgrade(2);return 'He hums while he works and charges you for the gold leaf.'}],
  ['Decline','',()=>true,()=>'He shrugs and goes back to his page.']]},
 goose:{title:'The Toll Goose',scene:'',text:'A goose in a tin helmet blocks the bridge and hisses for payment.',options:[
  ['Pay the toll','Pay 20 gold.',()=>gold>=20,()=>{gold-=20;return 'The goose bites the coin, then waddles aside.'}],
  ['Wade across','Lose 7 HP.',()=>true,()=>{lose(7);return 'The river is colder and faster than it looked.'}],
  ['Fight for the bridge',()=>`Fight a ${beasts[act===1?'goose':'goose2'][0]} for its usual rewards.`,()=>true,()=>{node.enemy=act===1?'goose':'goose2';stage=0;save('node');fight()}]]},
 garden:{title:'The Hermit’s Garden',scene:'abbey',text:'Rows of black berries grow behind a hermit’s hut. He waves you in.',options:[
  ['Eat your fill','Heal 18 HP.',()=>true,()=>{heal(18);return 'Sweet and sharp. You sleep in the shade for an hour.'}],
  ['Take a cutting','Raise maximum HP by 5.',()=>true,()=>{maxHP+=5;hp+=5;return 'You tuck the cutting in your pack. It keeps you strong.'}]]},
 knight:{title:'The Fallen Knight',scene:'',text:'A knight lies under a broken banner, still clutching a sealed letter.',options:[
  ['Read his orders','Gain a random rare card. Lose 6 HP.',()=>true,()=>{const r=pool('r');const id=r[Math.floor(Math.random()*r.length)];deck.push(id);lose(6);return `His last orders teach you ${cards[id].n}. A snapped blade cuts your palm as you take the letter.`}],
  ['Search his pack','Gain 40 gold.',()=>true,()=>{gold+=40;return 'His purse is heavier than his sword.'}],
  ['Bury him','Erase a card.',()=>deck.length>1,()=>{pickCard('Bury a card with him','It leaves your deck for the rest of the run.',()=>true,i=>{deck.splice(i,1);settle('You lay him to rest and leave something of yours beside him.')},'Keep your cards',()=>settle('You lay him to rest.'))}]]},
 library:{title:'The Burning Library',scene:'scribe',text:'Smoke pours from a chapel library. Books are still on the shelves.',options:[
  ['Rescue a book','Lose 5 HP. Choose a card to keep.',()=>true,()=>{lose(5);node.done=true;save('map');draft('Saved from the flames','elite')}],
  ['Warm your hands','Heal 8 HP.',()=>true,()=>{heal(8);return 'It is a shame about the books.'}]]},
 pool:{title:'The Mirror Pool',scene:'',text:'Still water in a stone basin shows your face, and something standing behind it.',options:[
  ['Reach in','Copy a card in your deck. Lose 4 maximum HP.',()=>deck.some(id=>!cd(id).curse),()=>{pickCard('Copy one card','The pool gives back what you show it.',id=>!cd(id).curse,i=>{deck.push(exactCopy(deck[i]));maxHP-=4;hp=Math.min(hp,maxHP);settle('Your hand comes back cold, holding two of the same page.')},'Pull back',()=>settle('You pull your hand out before the water closes.'))}],
  ['Wash your hands','Erase a card.',()=>deck.length>1,()=>{pickCard('Wash one card away','It leaves your deck for the rest of the run.',()=>true,i=>{deck.splice(i,1);settle('The ink runs off into the water.')},'Keep your cards',()=>settle('You dry your hands on your cloak.'))}],
  ['Leave','',()=>true,()=>'You do not look back.']]}
}
function gild2(){pickCard('Illuminate one card','The old man waits with his brush.',canUpgrade,i=>illuminate(i,()=>settle('The gold leaf takes. The page is finer than before.'),gild2),'Never mind',()=>settle('He shrugs and goes back to his page.'),true)}
function tale(id){
 phase='event'
 const e=events[id]
 main.innerHTML=bar()+(e.scene?scene(e.scene):'')+`<small>Wayside</small><h1>${e.title}</h1><p>${e.text}</p><div class="choices column">`+e.options.map(([label,note,can],i)=>`<button class="route" data-action="choose" data-index="${i}" ${can()?'':'disabled'}><b>${label}</b>${note?'<br>'+(typeof note==='function'?note():note):''}</button>`).join('')+'</div>'
}
function choose(i){
 if(phase!=='event')return
 const opt=events[node.event].options[i]
 if(!opt||!opt[2]())return
 phase='busy'
 const result=opt[3]()
 if(typeof result==='string')settle(result)
}
function settle(text){
 node.done=true;save('map')
 phase='event-done'
 main.innerHTML=bar()+`<h1>${events[node.event].title}</h1><p>${text}</p><button class="action" data-action="onward">Continue</button>`
}

function archive(){
 const list=ids=>'<div class="hand">'+ids.map((id,i)=>card(id,i,'read')).join('')+'</div>'
 show('<div class="collection"><h2>The card book</h2><p>Every hero starts with Strikes and Guards, then drafts their own cards plus the shared Bestiary cards. Rare cards turn up less often. Abbeys and some wayside stops illuminate a card, which improves it for the rest of the run.</p>'+list(['cut','guard'])+'<h2>Bestiary cards</h2><p>Any hero can draft these.</p>'+list(marginalia)+
  '<h2>Two editions</h2><p>At an abbey or with the Old Illuminator, each starting card can be gilded or set in its alternate edition. Either one is final for that copy. Random illumination always gilds.</p>'+['cut','guard','bash','wall','ember','veil','shiv','dash'].map(id=>list([id,id+'+',id+'*'])).join('')+
  '<h2>Margin notes</h2><p>A Printing House writes one note on one copy of a card. The note works on that copy’s first play in each fight.</p>'+Object.keys(notes).map(k=>`<div class="relic">${noteIcon(k,'big')}<div><b>${notes[k][0]}</b><br>${notes[k][2]}</div></div>`).join('')+
  '<h2>Potions</h2><p>The Alchemist gives one free and sells one more for 30 gold. Your belt holds two. In a fight, use one each turn for no energy.</p>'+Object.keys(bottles).map(k=>`<div class="relic">${bottleIcon(k,'big')}<div><b>${bottles[k][0]}</b><br>${bottles[k][3]}</div></div>`).join('')+
  '<h2>Cursed Abbey bargains</h2><p>Each relic comes with a curse. Curses can’t be played; an abbey, the merchant or the Cursed Abbey can remove them.</p>'+bargains.map(k=>relicTile(R[k],'<br><i>Comes with '+cards[curseOf(k)].n+': '+cards[curseOf(k)].t+'</i>')).join('')+
  '<h2>Wild Hunt trophies</h2><p>Each beast of the Wild Hunt gives its own trophy and 30 gold.</p>'+Object.keys(quarry).map(k=>relicTile(R[quarry[k]],'<br><i>From the '+beasts[k][0]+'</i>')).join('')+
  heroes.map(([name,,,,,,,ways],h)=>'<h2>'+name+'</h2>'+relicTile(starterOf(h))+ways.map(([key,title,about])=>'<h3>'+title+'</h3><p>'+about+'</p>'+list(Object.keys(cards).filter(id=>cards[id].h===h&&cards[id].s===key))+relics.map((r,i)=>r[2]===h&&r[3]===key?relicTile(i):'').join('')).join('')).join('')+
  '<h2>Keywords</h2>'+Object.entries(keywords).map(([k,v])=>'<p><b>'+k+'.</b> '+v+'</p>').join('')+
  '<h2>Relics for every hero</h2>'+relics.map((r,i)=>r[2]<0?relicTile(i):'').join('')+
  '<h2>Ascension</h2>'+ascensions.map((t,i)=>'<p><b>'+(i+1)+'.</b> '+t+'</p>').join('')+'</div>')
}

// Saving. The run is stored after every stop so a refresh resumes where it left off.
// A fight in progress restarts from its first turn.
const DUO='gutenbergs-fable-double-ink',SAVE='gutenbergs-fable-run',ASC='gutenbergs-fable-ascension'
const store={get:k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},drop:k=>{try{localStorage.removeItem(k)}catch(e){}}}
function save(screen,extra={}){
 if(!hero)return
 store.set(partner>=0?DUO:SAVE,{v:1,partner,screen,heroIndex,deck,hp,maxHP,gold,owned,act,battles,asc,removeCost,seen,stage,belt,look,sealsAtStart,sealsShown,tally,...extra,
  road:road.map(row=>row.map(({next,...n})=>({...n,next:next.map(m=>m.c)}))),trail:trail.map(n=>[n.r,n.c])})
}
const saved=()=>!!store.get(SAVE)
const clearSave=()=>store.drop(partner>=0?DUO:SAVE)
// A fight in progress is saved right after each card, ability and potion resolves and at the start of each turn, so a
// reload continues it exactly where it stood: same hand, draw pile, intents, statuses and resources. ending marks a turn
// that End Turn had locked; on resume that enemy phase plays out again from the same state, so nothing can be redone.
// at: the stop and fighter the state belongs to. A save from before this change has no combat and restarts the fight.
function saveFight(ending=false){
  if(phase!=='battle'||!alive().length)return
  save('fight',{combat:{v:1,at:[node.r,node.c,foeId()],ending,t:foes.indexOf(T),foes:foes.map(({o,...e})=>({...e,justTurned:false})),inked:[...inked],stung:[...stung],
    energy,block,turn,played,attacks,hand,pile,discard,valor,lost,P,echo,nextEnergy,turnEnergy,mirror,thorned,myTurn,skill,redact,sipped,
    tuskSpent,eyeSpent,cardDraws,material,matSpent,shorn,raise,bellRung,uidNext,scaling,graceOpen,healedTurn,log}})
}
function resumeFight(c){
  try{
    if(!c||c.v!==1||!Array.isArray(c.foes)||!c.foes.length||c.at[0]!==node.r||c.at[1]!==node.c||c.at[2]!==foeId()||!c.foes.every(e=>beasts[e.id]))return false
    if(![...c.hand,...c.pile,...c.discard].every(id=>cards[parseId(id).base]))return false
    phase='battle'
    ;({energy,block,turn,played,attacks,hand,pile,discard,valor,lost,P,echo,nextEnergy,turnEnergy,mirror,thorned,myTurn,skill,redact,sipped,
      tuskSpent,eyeSpent,cardDraws,material,matSpent,shorn,raise,bellRung,uidNext,scaling,graceOpen,healedTurn,log}=c)
    foes=c.foes.map(e=>({...e,o:beasts[e.id][4]||{}}))
    T=foes[c.t]&&foes[c.t].hp>0?foes[c.t]:alive()[0]
    inked=new Set(c.inked);stung=new Set(c.stung)
    fallen=null;absorbed=0;sleight=0;cleaving=piercing=false;casting=false;drawsBefore=cardDraws;stingNote='';fallNote='';resolving=false
    field=fieldFor();fieldRule=!(act===1&&node.r===0)
    render()
    if(c.ending)endTurn()
    return true
  }catch(e){console.warn('Saved fight could not be restored',e);return false}
}
function resume(double=false){
 const s=store.get(double?DUO:SAVE)
 partner=double&&s?s.partner:-1
 if(!s){title();return}
 ;({heroIndex,deck,hp,maxHP,gold,owned,act,battles,asc,removeCost,seen,stage}=s)
 // Saves from before the tally start it empty.
 const t=s.tally||{};tally={duels:+t.duels||0,elites:+t.elites||0,bosses:Array.isArray(t.bosses)?t.bosses.filter(id=>beasts[id]):[]}
 hero=heroes[heroIndex]
 // Saves from before the belt existed start with two empty slots.
 belt=Array.isArray(s.belt)&&s.belt.length===2?s.belt.map(k=>bottles[k]?k:null):[null,null]
 // Older saves and unknown looks fall back to the hero's own picture.
 look=s.look==='base'||looks[heroIndex].some(l=>l[0]===s.look)?s.look:'base'
 sealsAtStart=Array.isArray(s.sealsAtStart)?s.sealsAtStart:profile().seals.slice();sealsShown=Array.isArray(s.sealsShown)?s.sealsShown:[]
 road=s.road.map(row=>row.map(n=>({...n})))
 road.forEach((row,r)=>row.forEach(n=>n.next=n.next.map(c=>road[r+1].find(m=>m.c===c))))
 trail=s.trail.map(([r,c])=>road[r].find(n=>n.c===c))
 node=trail[trail.length-1]||null
 if(s.screen==='draft'&&node&&node.offer)return draft(node.offer.title,node.offer.kind)
 if(s.screen==='relics'&&node&&node.relicOffer)return treasure(node.relicOffer.kind,node.relicOffer.title)
 if(s.screen==='reward'&&node&&node.reward)return rewards()
 if(s.screen==='fight'&&node&&!node.done&&resumeFight(s.combat))return
 if((s.screen==='node'||s.screen==='fight')&&node&&!node.done)return enter()
 chart()
}

// Ascension: win at your highest level to open the next one for that hero.
const ascensions=[
 'Elites have 15% more HP.',
 'Duel foes deal 1 more damage.',
 'Bosses have 15% more HP.',
 'Abbeys heal 10 HP instead of 14.',
 'Start with 5 less maximum HP.',
 'Fights pay 25% less gold.',
 'Elites deal 2 more damage.',
 'The merchant charges 20% more.',
 'No rest between acts.',
 'Bosses deal 3 more damage.'
]
const unlocked=h=>(store.get(ASC)||{})[h]||0
const chosenAsc=h=>((store.get(ASC)||{}).pick||{})[h]||0
// The Book of Deeds: a cosmetic record kept in this browser, apart from the run save and the ascension unlocks.
// Profile v1: enemy IDs seen and defeated, heroes that cleared Act I or beat the Author, earned seals, chosen looks.
// It never changes how a run plays. Writes are idempotent; when storage fails it lives in memory for this visit.
const DEEDS='gutenbergs-fable-deeds'
// Each hero's two outfits: ID, name, picture. The first unlocks with an Act I clear, the second with the Author.
// IDs are per hero. The Travelling Company's outfits (heroes 3 to 5) have no seals and are counted on their own.
const looks=[[['swan','Swan Guard','expansion/knight-swan'],['lion','Lion Regent','expansion/knight-lion']],
 [['grove','Grove Keeper','expansion/wizard-grove'],['sun','Sun Reader','expansion/wizard-sun']],
 [['fox','Fox of the Fens','expansion/thief-fox'],['raven','Raven of Midnight','expansion/thief-raven']],
 [['rose','White Rose','expansion/doctor-rose'],['gilt','Gilded Beak','expansion/doctor-gilt']],
 [['sky','Skylark','expansion/bard-sky'],['court','Court Musician','expansion/bard-court']],
 [['wolf','Winter Wolf','expansion/beastmaster-wolf'],['stag','Stag King','expansion/beastmaster-stag']]]
const original=[0,1,2],company=[3,4,5]
// The nine seals in honours.webp, read across each row.
const seals=[['swan','Swan Guard','0% 0%'],['grove','Grove Keeper','50% 0%'],['fox','Fox of the Fens','100% 0%'],
 ['lion','Lion Regent','0% 50%'],['sun','Sun Reader','50% 50%'],['raven','Raven of Midnight','100% 50%'],
 ['scholar','Field Scholar','0% 100%'],['hunt','Master of the Hunt','50% 100%'],['crowns','Three Crowns','100% 100%']]
const quarries=['hartboar','moonstag','cockatrice'],SCHOLAR=10
let deeds=null,deedsKept=true
// forms: bosses whose second form the player has seen (added with the Second Telling; older profiles simply lack it).
const blankDeeds=()=>({v:1,seen:[],defeated:[],act1:[],won:[],seals:[],looks:{},forms:[]})
// Keeps only what this version understands; anything else in the stored profile is ignored, not deleted.
function cleanDeeds(p){
 const d=blankDeeds(),ids=a=>Array.isArray(a)?[...new Set(a.filter(x=>typeof x==='string'&&beasts[x]))]:[],heroesOf=a=>Array.isArray(a)?[...new Set(a.filter(h=>Number.isInteger(h)&&h>=0&&h<heroes.length))]:[]
 d.seen=ids(p.seen);d.defeated=ids(p.defeated);d.act1=heroesOf(p.act1);d.won=heroesOf(p.won);d.forms=ids(p.forms).filter(x=>secondForms[x])
 d.seals=Array.isArray(p.seals)?[...new Set(p.seals.filter(x=>seals.some(z=>z[0]===x)))]:[]
 for(const h of heroes.keys()){const k=p.looks&&p.looks[h];if(k==='base'||looks[h].some(l=>l[0]===k))d.looks[h]=k}
 for(const x of d.defeated)if(!d.seen.includes(x))d.seen.push(x)
 return d
}
function profile(){
 if(deeds)return deeds
 let raw=null
 try{raw=localStorage.getItem(DEEDS);localStorage.setItem(DEEDS+'-check','1');localStorage.removeItem(DEEDS+'-check');deedsKept=true}catch(e){deedsKept=false}
 deeds=blankDeeds()
 if(raw){
  try{const p=JSON.parse(raw);if(!p||typeof p!=='object')throw 0;deeds=cleanDeeds(p)}
  // An unreadable profile is set aside under its own key rather than thrown away.
  catch(e){try{localStorage.setItem(DEEDS+'-unreadable',raw)}catch(e2){}}
 }
 // Wins from before the Book: an unlocked ascension of 1 or more means that hero beat the final boss.
 for(const h of heroes.keys())if(unlocked(h)>=1){note('act1',h);note('won',h)}
 earn()
 return deeds
}
function keepDeeds(){if(!deedsKept)return;try{localStorage.setItem(DEEDS,JSON.stringify(deeds))}catch(e){deedsKept=false}}
function note(key,v){const d=profile();if(d[key].includes(v))return false;d[key].push(v);keepDeeds();return true}
// Sightings come from fights only: a foe present at the start or summoned or raised during it. Never from previews.
const sight=id=>beasts[id]&&note('seen',id)
const slay=id=>{if(!beasts[id])return;sight(id);note('defeated',id)}
function sealDone(k){
 const d=profile(),i=['swan','grove','fox'].indexOf(k),j=['lion','sun','raven'].indexOf(k)
 if(i>=0)return d.act1.includes(i)
 if(j>=0)return d.won.includes(j)
 if(k==='scholar')return d.seen.length>=SCHOLAR
 if(k==='hunt')return quarries.every(x=>d.defeated.includes(x))
 // Three Crowns stays with the first three heroes.
 if(k==='crowns')return original.every(h=>d.won.includes(h))
}
// Awards every seal now earned and returns the new ones. Called at fight outcomes, before rewards or a save clear.
function earn(){const d=profile(),fresh=seals.map(z=>z[0]).filter(k=>!d.seals.includes(k)&&sealDone(k));if(fresh.length){d.seals.push(...fresh);keepDeeds()}return fresh}
function sealHow(k){
 const d=profile(),i=['swan','grove','fox'].indexOf(k),j=['lion','sun','raven'].indexOf(k)
 if(i>=0)return `Clear Act I as the ${heroes[i][0]}.`
 if(j>=0)return `Defeat the Author as the ${heroes[j][0]}.`
 if(k==='scholar')return `See ${SCHOLAR} different creatures in fights: ${Math.min(SCHOLAR,d.seen.length)} of ${SCHOLAR}.`
 if(k==='hunt'){const left=quarries.filter(x=>!d.defeated.includes(x));return `Defeat the Hartboar, the Moon Stag and the Cockatrice.${left.length&&left.length<3?' Still to hunt: '+left.map(x=>beasts[x][0]).join(', ')+'.':''}`}
 if(k==='crowns'){const left=original.filter(h=>!d.won.includes(h));return `Win a run with the Knight, the Wizard and the Thief.${left.length&&left.length<3?' Still to win: '+left.map(h=>heroes[h][0]).join(', ')+'.':''}`}
}
// A look is worn only when chosen in the wardrobe and unlocked. 'base' is the hero's own picture.
const lookOpen=(h,k)=>k==='base'||(k===looks[h][0][0]&&profile().act1.includes(h))||(k===looks[h][1][0]&&profile().won.includes(h))
const chosenLook=h=>{const k=profile().looks[h];return k&&lookOpen(h,k)?k:'base'}
const heroArt=(h,k)=>{const l=looks[h].find(x=>x[0]===k);return l?l[2]:heroPics[h]}
// The next thing to aim for: this hero's outfits first, then the shared seals.
function nextGoal(h){
 const d=profile()
 if(!d.act1.includes(h))return `Clear Act I as the ${heroes[h][0]} to unlock ${looks[h][0][1]}.`
 if(!d.won.includes(h))return `Defeat the Author as the ${heroes[h][0]} to unlock ${looks[h][1][1]}.`
 for(const k of ['scholar','hunt','crowns'])if(!d.seals.includes(k))return `${seals.find(z=>z[0]===k)[1]}: ${sealHow(k)}`
 return 'Every seal in the Book is yours.'
}
const sealTile=k=>{const [,name,cell]=seals.find(z=>z[0]===k),got=profile().seals.includes(k);return `<div class="seal-entry ${got?'got':'locked'}"><span class="seal-art" style="background-position:${cell}" aria-hidden="true"></span><div><b>${name}</b> · ${got?'Earned':'Locked'}<br><span class="how">${sealHow(k)}</span></div></div>`}
const deedsScene=cell=>`<div class="vignette deeds" aria-hidden="true" style="background-position:${cell}"></div>`
// New seals: at an act change those not shown yet; at the run's end all from this run. Nothing new, no panel.
function honours(all,withScene){
 const fresh=profile().seals.filter(k=>!sealsAtStart.includes(k)&&(all||!sealsShown.includes(k)))
 if(!fresh.length)return ''
 for(const k of fresh)if(!sealsShown.includes(k))sealsShown.push(k)
 return `<section class="honours" aria-label="New in the Book of Deeds">${withScene?deedsScene('0 100%'):''}<h2>New in the Book of Deeds</h2><div class="seals">${fresh.map(sealTile).join('')}</div><p><b>Next:</b> ${nextGoal(heroIndex)}</p></section>`
}
// The Book itself. From the map it is read-only: a run keeps the look it started with.
function deedsBook(read){
 const d=profile(),outfits=hs=>hs.reduce((a,h)=>a+(d.act1.includes(h)?1:0)+(d.won.includes(h)?1:0),0)
 show(`<h2>The Book of Deeds</h2><p><i>The owl keeps every tale, even the ones that ended badly.</i></p><p class="deeds-sum"><b>${d.seals.length} of 9</b> seals · <b>${outfits(original)} of 6</b> outfits · <b>${outfits(company)} of 6</b> Travelling Company outfits · <b>${d.seen.length} of ${collection.length}</b> creatures seen · ${d.defeated.length} defeated</p>`+
  `<p class="deeds-local">${deedsKept?'Kept in this browser only.':'This browser isn’t saving the Book right now, so progress lasts only until you close the page.'}</p>`+
  `<div class="deeds-next">${heroes.map((x,h)=>`<p><b>${x[0]}:</b> ${nextGoal(h)}</p>`).join('')}</div>`+
  `<div class="choices"><button class="action" data-action="wardrobe" data-index="${read?1:0}">Wardrobe</button><button class="action" data-action="collection" data-index="${read?1:0}">Bestiary collection</button></div>`+
  `<div class="seals">${seals.map(z=>sealTile(z[0])).join('')}</div>`)
}
function wardrobe(read){
 const shelfOf=hs=>hs.map(h=>`<h3>${heroes[h][0]}</h3><div class="looks">`+
  [['base','Original',heroPics[h]],...looks[h]].map(([k,name,pic],i)=>{const open=lookOpen(h,k),worn=chosenLook(h)===k
   const how=i===1?`Clear Act I as the ${heroes[h][0]}.`:`Defeat the Author as the ${heroes[h][0]}.`
   return `<div class="look ${open?'':'locked'} ${worn?'worn':''}"><img src="assets/${pic}.webp" alt="The ${heroes[h][0]}: ${name}"><b>${name}</b>`+
    (!open?`<span class="how">Locked. ${how}</span>`:worn?'<span class="state">Wearing</span>':read?'<span class="state">Unlocked</span>':`<button class="action" data-action="wear" data-index="${h*3+i}">Wear ${name}</button>`)+'</div>'}).join('')+'</div>').join('')
 const d=profile(),count=hs=>hs.reduce((a,h)=>a+(d.act1.includes(h)?1:0)+(d.won.includes(h)?1:0),0)
 show(deedsScene('100% 100%')+`<h2>Wardrobe</h2><p>A look changes only the picture: cards, traits and stats stay the same. A run keeps the look it started with.</p>`+
  shelfOf(original)+`<h2 class="company-head">The Travelling Company · ${count(company)} of 6 outfits</h2>`+shelfOf(company)+
  (read?'<p><i>Change looks from the title screen.</i></p>':'')+`<button data-action="deeds" data-index="${read?1:0}">Back to the Book</button>`)
}
// Wearing a look is an explicit choice, outside a run.
function wear(code){
 const h=Math.floor(code/3),i=code%3,k=i===0?'base':looks[h][i-1][0]
 if(!['title','menu','finished'].includes(phase)||!lookOpen(h,k))return
 profile().looks[h]=k;keepDeeds();wardrobe(false)
 if(phase==='menu')menu()
}
// The collection: every reachable fighter once, by its stable ID. Group names, map stops and shared art add nothing.
const collection=[...['wolf','hare','boar','goose','pavise','archer','axeman','snail','bishop','levy','cantor','redwing','blackknight','jester','squire','chequer','peacock'].map(id=>[id,'Act I']),
 ...['wolf2','hare2','boar2','goose2','axeman2','snail2','bishop2','griffin2','rat','ratking','dragon','saint','hartboar','moonstag','cockatrice'].map(id=>[id,'Act II']),
 ...['illuminator','imp','author'].map(id=>[id,'Act III'])]
const fieldNotes={wolf:'Burrs in its coat from every hedge on the road.',hare:'He reloaded like a clerk, slowly and with great care.',boar:'The ground it pawed is still churned up.',goose:'It hissed at us long after it lost.',
 pavise:'The shield had more dents than the guard did.',archer:'Its last arrow is still in the fence post.',axeman:'A good axe, notched three times.',snail:'We counted the rings on its shell. It was older than the road.',
 bishop:'He tithed everything but his own hide.',levy:'The second time he fell, the bell kept quiet.',cantor:'The last note it sang was flat.',redwing:'One red feather drifted down long after the fight.',
 blackknight:'Under the raven shield, the armor was only paint.',jester:'He laughed last, then stopped.',squire:'He bowed before the first round and after the last.',chequer:'The chequers were painted on. The dents were real.',
 peacock:'Two tail feathers short of a full display.',wolf2:'It howled at the Crown Road as if it owned it.',hare2:'Even his reload sounded like an order.',boar2:'We heard its charge before we saw it.',
 goose2:'Its ribbon outranked ours.',axeman2:'He never once looked at the block.',snail2:'The shell held. The snail did not.',bishop2:'His collection plate came back full.',
 griffin2:'Its nest was woven from other people’s banners.',rat:'Loyal to the end, or close to it.',ratking:'His crown was a thimble, bent to fit.',dragon:'It had swallowed three crowns. We counted.',
 saint:'The cup was empty. It always had been.',hartboar:'Its antlers were caught in a bramble before we ever reached it.',moonstag:'The moon on its brow went dark at the end.',cockatrice:'Its glare never quite reached the page.',
 illuminator:'His brush still dripped green.',imp:'Somewhere, a brush is missing a bristle.',author:'The last page was blank when we found it.'}
let shelf='all'
function bookOfBeasts(read){
 const d=profile(),state=id=>d.defeated.includes(id)?'defeated':d.seen.includes(id)?'seen':'unseen'
 const list=collection.filter(([id])=>shelf==='all'||(shelf==='seen'?state(id)!=='unseen':state(id)===shelf))
 const tab=(k,label)=>`<button data-action="shelf" data-index="${['all','unseen','seen','defeated'].indexOf(k)*2+(read?1:0)}" aria-pressed="${shelf===k}">${label}</button>`
 show((d.seen.length?deedsScene('100% 0'):deedsScene('0 0'))+`<h2>Bestiary collection</h2><p><b>${d.seen.length} of ${collection.length}</b> seen · <b>${d.defeated.length}</b> defeated. A creature counts once it has been in one of your fights. ${deedsKept?'Kept in this browser only.':'Not being saved in this browser.'}</p>`+
  `<div class="choices shelf" role="group" aria-label="Show">${tab('all','All')}${tab('unseen','Unseen')}${tab('seen','Seen')}${tab('defeated','Defeated')}</div>`+
  (d.seen.length?'':'<p><i>No tracks yet. Every creature you meet in a fight will be written here.</i></p>')+
  list.map(([id,a])=>{const st=state(id),[name]=beasts[id],tip=tipOf(id)
   return `<div class="relic beast collect ${st}"><img src="assets/${artOf(id)}.webp" alt=""><div><b>${st==='unseen'?'Not yet seen':name}</b> · ${a} · ${st==='defeated'?'Defeated':st==='seen'?'Seen':'Unseen'}${st==='unseen'?'':'<br>'+tip}${st==='defeated'?`<br><i>${fieldNotes[id]}</i>`:''}</div></div>`}).join('')+
  `<div class="choices"><button data-action="bestiary">Tactics guide</button><button data-action="deeds" data-index="${read?1:0}">Back to the Book</button></div>`)
}
function unlock(h,level){const a=store.get(ASC)||{};a[h]=Math.max(a[h]||0,Math.min(10,level));store.set(ASC,a)}
function pickAsc(h,step){const a=store.get(ASC)||{};a.pick=a.pick||{};a.pick[h]=Math.max(0,Math.min(unlocked(h),chosenAsc(h)+step));store.set(ASC,a);menu()}

// A single listener also handles controls created after a screen change.
const actions = new Map(Object.entries({
  menu, archive, bestiary, start, play, take, visit, claim, forget, gild, buy, choose, resume:()=>resume(),
  title, duo:()=>pairMenu(), lead:pairMenu, pair:n=>start(Math.floor(n/heroes.length),n%heroes.length),
  doublecontinue:()=>resume(true), ink:openInk, write:writeSignature,
  pick: picked, target: aimAt, end: endTurn, arts: openArts, useart: useArt, deck: inspect, buyrelic: buyRelic, erasebuy: eraseBuy,
  pickskip: () => { if (phase==='pick') { phase='busy'; picking.back() } },
  leave: () => ['shop','press','alchemist','cursed'].includes(phase) && chart(),
  deeds: r => deedsBook(r===1||!['title','menu','finished'].includes(phase)), wardrobe: r => wardrobe(r===1||!['title','menu','finished'].includes(phase)), wear,
  collection: r => bookOfBeasts(r===1), shelf: c => {shelf=['all','unseen','seen','defeated'][c>>1];bookOfBeasts(c%2===1)},
  forkgo: forkGo, forkback: () => phase==='fork' && chart(), bout: startBout, purse: () => phase==='tourney' && payPurse(),
  call, collect, gamblerleave: gamblerLeave, page: pageAsk, pageok: pageOk, pageback: () => phase==='page' && library(), libraryleave: libraryLeave,
  sip: inspectBottle, drink, bottle: inspectStock, stock: takeStock, stockback: () => phase==='alchemypick' && alchemist(),
  bargain, bargainok: bargainOk, cursedback: () => phase==='bargain' && cursedAbbey(), cleanse, cleanseok: cleanseOk, cleanseback: () => phase==='cleanse' && cleanse(),
  pressjob: pressJob, pressnote: pressNote, pressok: pressOk, pressback: pressBack,
  edition: pickEdition, editionok: confirmEdition, editionback: () => phase==='compare' && picking.back(),
  onward: () => ['act','event-done'].includes(phase) && chart(),
  ascup: h => pickAsc(h,1), ascdown: h => pickAsc(h,-1),
  help: () => document.querySelector('#help').click(),
  close: () => modal.close(),
  abandon: () => { modal.close(); clearSave(); title() },
  relics: () => show('<h2>Relics</h2>'+owned.map(i=>relicTile(i)).join('')+'<h2>Potion belt</h2>'+beltView()+'<p>Use a potion during your turn from the belt beside your hero ability.</p>'),
  heal: () => phase==='rest' && restHeal(),
  again: () => phase==='finished' && hero && start(heroIndex,partner)
}))
document.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]')
  if (!button || button.disabled || (resolving && !modal.open)) return
  const run = actions.get(button.dataset.action)
  if (run) run(Number(button.dataset.index))
})
// Arrow keys move the target between living enemies.
document.addEventListener('keydown', event => {
  if (phase!=='battle' || resolving || modal.open || alive().length<2 || !['ArrowLeft','ArrowRight'].includes(event.key)) return
  const living=alive(),k=living.indexOf(retarget())
  aimAt(foes.indexOf(living[(k+(event.key==='ArrowRight'?1:living.length-1))%living.length]))
  event.preventDefault()
})
main.querySelector('.cover nav').hidden = false
main.querySelector('#startup').remove()
const titleMarkup=main.innerHTML
function title(){
  phase='title'
  partner=-1
  main.innerHTML=titleMarkup
  main.querySelector('[data-action="menu"]').insertAdjacentHTML('afterend',
    (store.get(DUO)?'<button class="action" data-action="doublecontinue">Continue Double Ink</button>':'')+
    '<button data-action="duo">'+(store.get(DUO)?'New Double Ink tale':'Double Ink · Two heroes')+'</button>')
  if(saved()){
    const nav=main.querySelector('.cover nav'),begin=nav.querySelector('[data-action="menu"]')
    begin.classList.remove('action');begin.textContent='Begin a new tale'
    nav.insertAdjacentHTML('afterbegin','<button class="action" data-action="resume">Continue the tale</button>')
  }
  window.scrollTo(0,0)
}
title()
