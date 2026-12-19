const main=document.querySelector('main'), modal=document.querySelector('dialog')
const heroes=[
  ['Knight',48,'#923529','Sun Guard','Start each turn with 2 block.','bash','wall'],
  ['Wizard',36,'#2c4675','Moonfire','Burn deals 2 extra damage each turn it triggers.','ember','veil'],
  ['Thief',40,'#345744','Sleight of Hand','Each card after your second deals 4 extra damage.','shiv','dash']
]
const foes=[
  ['Hedge Wyrm',34,[7,10,5]],
  ['Keep Stalker',49,[10,7,14]],
  ['The Crown Eater',70,[12,16,8,19]]
]
// Name, energy, damage, block, burn, draw
const cards={
  cut:['Strike',1,7],guard:['Guard',1,0,6],
  bash:['Shield Bash',1,5,4],wall:['Rampart',2,0,16],
  ember:['Kindle',1,4,0,4],veil:['Star Veil',1,0,7,0,1],
  shiv:['Stiletto',0,4],dash:['Sidestep',1,0,6,0,1],
  lance:['Sun Lance',2,19],rune:['Fire Sigil',1,2,0,7],
  parry:['Riposte',1,7,6],quill:['Quick Ink',0,3,0,0,1],
  oath:['Royal Oath',0,0,6],bolt:['Comet',2,13,0,5],
  cup:['Holy Grail',1,0,4],storm:['Thunderbolt',2,14,0,0,2]
}
let hero,deck,hp,stage,foe,life,burn,energy,block,turn,played,hand,pile,discard,phase,choices,log
function show(html){
  modal.querySelector('article').innerHTML=html
  modal.showModal()
  modal.scrollTop=0
}
document.querySelector('#help').onclick=()=>show('<h2>How to play</h2><p>Choose a hero and follow the golden seals up the map to defeat the Crown Eater. Tap a card to play it. The red tab shows its energy cost. You get 3 energy each turn.</p><p>Check the enemy’s next attack. Block absorbs damage for one turn. Burn hurts the enemy before it attacks, then drops by 1.</p><p>End your turn to discard your hand and draw five more. The discard pile reshuffles when needed. Win a duel to draft a card. Elites also grant relics. Visit abbeys to heal or remove a card. Vaults offer relics and scribes offer free cards. Refreshing resets your run.</p>')
document.querySelector('#home').onclick=()=>{
  if(!['title','menu','finished'].includes(phase)) show('<p>Abandon this run?</p><button data-action="abandon">Return to title</button> ')
  else title()
}
function menu(){
  phase='menu'
  main.innerHTML='<small>The Dragon Chronicle</small><h1>Choose your champion</h1><p>Follow the King’s Road and reclaim the royal manuscript.</p><div class="grid">'+heroes.map(([name,max,color,trait,desc],i)=>
    `<button class="hero paper" style="--color:${color}" data-action="start" data-index="${i}"><span class="portrait"><img src="assets/${name.toLowerCase()}.webp" alt=""></span><h2>${name}</h2><small>${trait} · ${max} HP</small><span>${desc}</span></button>`).join('')+'</div><button class="action" data-action="archive">Browse cards &amp; relics</button>'
}
function start(i){
  hero=heroes[i];hp=maxHP=hero[1];stage=battles=0;owned=[i];road=generate();trail=[];node=null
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
function fight(){
  phase='battle';const [name,base,hits]=foes[stage]
  const scale=stage===2?0:node.r
  foe=[name,stage===2?88:base+scale*4,hits.map(x=>x+Math.floor(scale/2))]
  life=foe[1];burn=has(8)?5:0;turn=0
  pile=shuffle(deck);discard=[];hand=[];log=hero[4]
  begin()
}
function begin(){
  turn++;energy=turn===1&&has(7)?4:3;block=(has(0)?2:0)+(turn===1&&has(3)?6:0);played=0
  draw(turn===1&&has(4)?6:5);render()
}
function draw(n){
  while(n--){
    if(!pile.length){pile=shuffle(discard);discard=[]}
    if(!pile.length) break
    hand.push(pile.pop())
  }
}
function play(i){
  if(phase!=='battle'||!hand[i]) return
  const id=hand[i], [name,cost,hit,shield=0,fire=0,extra=0]=cards[id]
  if(cost>energy)return
  hand.splice(i,1);energy-=cost;played++
  const damage=hit+(has(2)&&played>2?4:0)
  life-=damage;block+=shield;burn+=fire;draw(extra)
  if(id==='cup')heal(5)
  else discard.push(id)
  log=name+' · '+[id==="cup"&&"Heal up to 5 HP",damage&&damage+' damage',shield&&shield+' block',fire&&fire+' burn',extra&&("Drew "+extra)].filter(Boolean).join(' · ')
  if(life<=0) return win()
  render()
}
function attack(){return foe[2][(turn-1)%foe[2].length]}
function endTurn(){
  if(phase!=='battle')return
  const fire=burn?burn+(has(1)?2:0):0
  life-=fire;burn=Math.max(0,burn-1)
  if(life<=0)return win()
  const loss=Math.max(0,attack()-block)
  hp-=loss
  if(hp<=0)return finish(false)
  log=(fire?'Burn dealt '+fire+'. ':'')+(loss?'You lost '+loss+' health.':'You blocked the entire attack.')
  discard.push(...hand);hand=[];begin()
}
function effects(id){
  const [,cost,damage,shield,b,d]=cards[id]
  if(id==='cup')return ['Heal 5 · 4 block','Once per fight']
  return [damage&&damage+' damage',shield&&shield+' block',b&&b+' burn',d&&'Draw '+d].filter(Boolean)
}
function card(id,i,action='play'){
  const [name,cost]=cards[id]
  const face=`<span class="cost" aria-label="${cost} energy">${cost}</span>${miniature(id)}<b>${name}</b>${effects(id).join('<br>')}`
  if(action==='read')return `<div class="paper card">${face}</div>`
  return `<button class="paper card" data-action="${action}" data-index="${i}" ${action==='play'&&cost>energy?'disabled':''}>${face}</button>`
}
function unit(name,asset,value,max,status){
  return `<div class="unit ${asset==="dragon"?"stage"+stage:""}"><div class="seal">${status}</div><img src="assets/${asset}.webp" alt="">${name} · ${value}/${max}<meter min="0" max="${max}" value="${value}"></meter></div>`
}
function render(){
  main.innerHTML=`${bar()}
  <section class="arena paper row">${unit(hero[0],hero[0].toLowerCase(),hp,maxHP,block+' block')}${unit(foe[0],'dragon',life,foe[1],'Attack · '+attack()+''+(burn?' · '+burn+' burn':''))}</section>
  <div class="row"><strong>${energy}/${turn===1&&has(7)?4:3} energy</strong><span>Turn ${turn} · Draw ${pile.length} · Discard ${discard.length}</span><button class="action" data-action="end">End turn</button></div>
  <div id="log" aria-live="polite">${log}</div><div class="hand">${hand.map((id,i)=>card(id,i)).join('')||'End your turn to draw more cards.'}</div>`
}
function inspect(){
  show('<h2>Your deck</h2>'+[...new Set(deck)].map(id=>'<div class="relic">'+miniature(id)+'<div><b>'+deck.filter(c=>c===id).length+' × '+cards[id][0]+' · '+cards[id][1]+' energy</b><br>'+effects(id).join(' · ')+'</div></div>').join(''))
}
function win(){
  battles++
  if(has(5))heal(4)
  if(stage===2)return finish(true)
  if(stage===1)return treasure()
  draft(foe[0]+' defeated')
}
function take(i){
  if(phase!=='reward')return
  if(i>=0)deck.push(choices[i])
  chart()
}
function finish(won){
  phase='finished'
  main.innerHTML=`<small>❦ Gutenberg’s Fable ❦</small><h1>${won?'The manuscript is yours':'Your tale ends here'}</h1><img style="height:30vh" src="assets/${won?hero[0].toLowerCase():'dragon'}.webp" alt=""><p>${hero[0]} · ${battles} victories · ${owned.length} relics</p><button class="action" data-action="menu">Begin another tale</button>`
}

// Each relic's index is also its position in the illustrated inventory.
const relics=[
 ['Sun Guard',heroes[0][4]],['Moonfire',heroes[1][4]],['Sleight of Hand',heroes[2][4]],
 ['Royal Seal','Gain 6 block on the first turn of each battle.'],
 ['Book of Hours','Draw one extra card at the start of each battle.'],
 ['Abbey Honey','Heal 4 HP after every victory.'],
 ['Garnet Heart','Raise maximum health by 10 and heal 10 immediately.'],
 ['Winged Boot','Gain 1 extra energy on the first turn of each battle.'],
 ['Pilgrim’s Lamp','Apply 5 burn at the start of each battle.']
]
const sites={
 battle:['⚔','Duel','Defeat a dragon to draft a card.'],
 elite:['✹','Elite','Fight a stronger dragon for a relic and a card.'],
 rest:['✚','Abbey','Recover 14 health or remove a card.'],
 treasure:['❖','Vault','Choose a permanent relic for this run.'],
 ink:['✒','Scribe','Add a card to your deck without a fight.'],
 boss:['♛','Crown Eater','Defeat the Crown Eater to win.']
}
let road,trail,owned,node,maxHP,battles
const has=id=>owned.includes(id)
const heal=n=>hp=Math.min(maxHP,hp+n)
// Art is keyed by card, independent of the order in the rules table.
// Nudge the irregular manuscript margins at the edges of the sheet.
const folios = {
  cut:[0,0], guard:[32,0], bash:[66,0], wall:[100,0],
  ember:[0,32.8], veil:[33,32.8], shiv:null, dash:[99.4,32.8],
  lance:[0,65.7], rune:[33,65.7], parry:[66.4,65.7], quill:[100,65.7],
  oath:[0,99], bolt:[32.6,99], cup:[66,99], storm:[100,99]
}
function miniature(id){
  const pos=folios[id]
  const image=pos ? `class="leaf" style="background-position:${pos[0]}% ${pos[1]}%"` : 'class="fox"'
  return `<span aria-hidden="true" class="art drawing"><span ${image}></span></span>`
}
function relicIcon(n){
  return `<span aria-hidden="true" class="art sheet3" style="background-position:${n%3*50}% ${Math.floor(n/3)*50}%"></span>`
}
function relicTile(id){
  return `<div class="relic">${relicIcon(id)}<div><b>${relics[id][0]}</b><br>${relics[id][1]}</div></div>`
}
function bar(){
 return `<div class="row nav"><strong>${hero[0]} · ${hp}/${maxHP} HP</strong><button data-action="deck">Deck (${deck.length})</button><button data-action="relics">Relics (${owned.length})</button></div>`
}
function generate(){
 const rows=[
  ['battle','battle','ink'],['battle','treasure','ink'],['elite','battle','rest'],
  ['treasure','treasure','treasure'],['battle','elite','battle'],['ink','rest','elite'],
  ['rest','treasure','ink'],['boss']
 ]
 const map=rows.map((types,r)=>shuffle(types).map((type,c)=>({
   type,r,c,x:types.length===1?50:23+27*c+Math.random()*8-4,y:92-r*12,next:[]
 })))
 // Straight roads guarantee reachability. Add a fork across each lane boundary
 // in one direction only, so two diagonals can never cross.
 for(let r=0;r<map.length-1;r++){
   const row=map[r],next=map[r+1]
   row.forEach((n,i)=>n.next.push(next[i]||next[0]))
   if(next.length===1)continue
   for(let i=0;i<2;i++){
     const j=Math.random()<.5?i:i+1
     row[j].next.push(next[j===i?i+1:i])
   }
 }
 return map
}
function available(){return node?node.next:road[0]}
function chart(){
 phase='map'
 const open=available()
 const points=road.flat()
 const links=points.map(a=>a.next.map(b=>{
   const active=a===node,done=trail.includes(a)&&trail.includes(b)
   return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${done?'#186154':active?'#ae2914':'#785533'}" stroke-width="${active||done?4:2}" stroke-dasharray="${done?'none':'4 5'}" vector-effect="non-scaling-stroke"/>`
 }).join('')).join('')
 main.innerHTML=bar()+`<section class="atlas"><div class="map"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${links}</svg>`+
 points.map(n=>`<button class="pin ${n.type} ${open.includes(n)?'open':trail.includes(n)?'done':''}" style="left:${n.x}%;top:${n.y}%" ${open.includes(n)?'':'disabled'} data-action="visit" data-index="${n.c}" title="${sites[n.type][1]}" aria-label="${sites[n.type][1]}">${trail.includes(n)?'✓':sites[n.type][0]}</button>`).join('')+
 `</div><aside><small>Day ${trail.length+1} of ${road.length}</small><h2>The King’s Road</h2><p>Travel upward. Choose a gold seal.</p>`+
 open.slice().sort((a,b)=>a.x-b.x).map(n=>`<button class="route" data-action="visit" data-index="${n.c}"><b>${sites[n.type][0]} &nbsp;${sites[n.type][1]} · ${['Left','Center','Right'][n.type==='boss'?1:n.c]}</b><br>${sites[n.type][2]}</button>`).join('')+
 '<div class="legend">'+Object.values(sites).map(s=>s[0]+' '+s[1]).join(' &nbsp; ')+'</div></aside></section>'
 window.scrollTo(0,0)
}
function visit(c){
 window.scrollTo(0,0)
 if(phase!=='map')return
 const target=available().find(n=>n.c===c)
 if(!target)return
 node=target;trail.push(node)
 if(node.type==='treasure')return treasure()
 if(node.type==='ink')return draft('The travelling scribe')
 if(node.type==='rest'){
   phase='rest'
   main.innerHTML=bar()+'<h1>Abbey of Thorns</h1><p>The monks offer a bed or a clean page.</p><button class="action" data-action="heal">Heal 14 HP</button> <button class="action" data-action="forget">Remove a card</button>'
   return
 }
 stage=node.type==='boss'?2:node.type==='elite'?1:0
 fight()
}
function forget(){
 phase='forget'
 main.innerHTML=bar()+'<h2>Erase one card</h2><div class="hand">'+deck.map((id,i)=>card(id,i,'erase')).join('')+'</div><button class="action" data-action="heal">Heal instead</button>'
}
function erase(i){if(phase==='forget'){deck.splice(i,1);chart()}}
function treasure(){
 phase='treasure'
 choices=shuffle([3,4,5,6,7,8].filter(id=>!has(id))).slice(0,2)
 if(!choices.length)return chart()
 main.innerHTML=bar()+'<h1>Choose a relic</h1><p>Its blessing lasts for this run.</p><div class="treasures">'+choices.map(id=>`<button class="paper" data-action="claim" data-index="${id}">${relicTile(id)}</button>`).join('')+'</div>'
}
function claim(id){
 if(phase!=='treasure'||!choices.includes(id))return
 owned.push(id)
 if(id===6){maxHP+=10;heal(10)}
 if(node.type==='elite')draft('Elite defeated')
 else chart()
}
function draft(title){
 phase='reward'
 choices=shuffle(['lance','rune','parry','quill','oath','bolt','cup','storm',hero[5],hero[6]]).slice(0,3)
 main.innerHTML=bar()+`<small>${title}</small><h1>Inscribe a card</h1><p>Choose one card to keep for the rest of the run.</p><div class="hand">${choices.map((id,i)=>card(id,i,'take')).join('')}</div><button class="action" data-action="take" data-index="-1">Skip reward</button>`
}
function archive(){
 show('<div class="collection"><h2>The card book</h2><div class="hand">'+Object.keys(cards).map((id,i)=>card(id,i,'read')).join('')+'</div><h2>Relics</h2>'+relics.map((_,i)=>relicTile(i)).join('')+'</div>')
}

// A single listener also handles controls created after a screen change.
const actions = new Map(Object.entries({
  menu, archive, start, play, take, visit, claim, erase, forget,
  end: endTurn, deck: inspect,
  help: () => document.querySelector('#help').click(),
  close: () => modal.close(),
  abandon: () => { modal.close(); title() },
  relics: () => show(owned.map(relicTile).join('')),
  heal: () => { heal(14); chart() }
}))
document.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]')
  if (!button || button.disabled) return
  const run = actions.get(button.dataset.action)
  if (run) run(Number(button.dataset.index))
})
main.querySelector('.cover nav').hidden = false
main.querySelector('#startup').remove()
const titleMarkup=main.innerHTML
function title(){
  phase='title'
  main.innerHTML=titleMarkup
  window.scrollTo(0,0)
}
phase='title'
