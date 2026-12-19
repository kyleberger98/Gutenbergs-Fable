const main=document.querySelector('main'), modal=document.querySelector('dialog')
const heroes=[
  ['Knight',48,'#923529','Sun Guard','Start each turn with 2 block.','bash','wall'],
  ['Wizard',44,'#2c4675','Moonfire','Burn deals 2 extra damage each turn it triggers.','ember','veil'],
  ['Thief',36,'#345744','Sleight of Hand','Each card after your second deals 4 extra damage.','shiv','dash']
]
// Each intent gives its label, base damage and animation.
const beasts={
 wolf:['Briar Wolf',44,[['Claw',9,'claw'],['Bite',13,'claw'],['Snap',7,'claw']],'Its bite is strongest on the second turn.'],
 hare:['Hedge Bowman',36,[['Bolt',14,'boltShot'],['Reload',0,'reload'],['Volley',17,'volley']],'Block the first bolt. Strike while he reloads.'],
 boar:['Bramble Boar',52,[['Paw ground',0,'windup'],['Charge',21,'charge'],['Tusk',10,'gore']],'It paws the earth before a heavy charge.'],
 goose:['Pike Goose',42,[['Jab',7,'thrust'],['Thrust',10,'thrust'],['Skewer',17,'thrust']],'Each thrust grows stronger until the third.'],
 axeman:['Crown Axeman',68,[['Axe',14,'axe'],['Hook',9,'axe'],['Cleave',19,'axe']],'His third blow is the one to guard.'],
 snail:['Siege Snail',72,[['Fortify',0,'fortify'],['Boulder',23,'stone'],['Crush',14,'charge']],'Raises 8 armor for the turn after Fortify. Burn passes through.'],
 bishop:['Hollow Bishop',59,[['Tithe',11,'drain'],['Judgment',19,'lightning'],['Tithe',11,'drain']],'Tithe heals him for up to 4 damage that gets past your block.'],
 griffin:['Redwing',65,[['Talons',17,'claw'],['Ascend',0,'rise'],['Dive',30,'dive']],'Redwing takes flight before diving. Save your strongest defense for the landing.'],
 dragon:['The Crown Eater',120,[['Fire',16,'breath'],['Bite',22,'claw'],['Claw',11,'claw'],['Inferno',26,'breath']],'The fourth attack is a blast of fire.']
}
const ranks={battle:['wolf','hare','boar','goose'],elite:['axeman','snail','bishop','griffin'],boss:['dragon']}
const enemies=Object.keys(beasts)
let opponent,armor
function intent(){return foe[2][(turn-1)%foe[2].length]}
function bestiary(){
 show('<h2>Bestiary</h2>'+Object.entries(ranks).map(([rank,ids])=>
   '<h3>'+sites[rank][1]+'</h3>'+ids.map(id=>{
     const [name,base,pattern,tip]=beasts[id]
     return `<div class="relic beast"><img src="assets/${id}.webp" alt=""><div><b>${name}</b><br>${tip}</div></div>`
   }).join('')).join(''))
}
// Name, energy, damage, block, burn, draw
const cards={
  cut:['Strike',1,7],guard:['Guard',1,0,6],
  bash:['Shield Bash',1,5,4],wall:['Rampart',2,0,16],
  ember:['Kindle',1,5,0,5],veil:['Star Veil',1,0,8,0,1],
  shiv:['Stiletto',0,4],dash:['Sidestep',1,0,6,0,1],
  lance:['Sun Lance',2,19],rune:['Fire Sigil',1,2,0,7],
  parry:['Riposte',1,7,6],quill:['Quick Ink',0,3,0,0,1],
  oath:['Royal Oath',0,0,6],bolt:['Comet',2,13,0,5],
  cup:['Holy Grail',1,0,4],storm:['Thunderbolt',2,14,0,0,2],
  quarrel:['Quarrel',1,6,0,0,1],rush:['Tusk Rush',2,13,8],
  pike:['Pike Guard',1,3,8],shell:['Shell Keep',2,0,13,0,1],
  tithe:['Tithe',1,0,4,0,2],swoop:['Red Dive',3,29]
}
let hero,deck,hp,stage,foe,life,burn,energy,block,turn,played,hand,pile,discard,phase,choices,log
function show(html){
  modal.querySelector('article').innerHTML=html
  modal.showModal()
  modal.scrollTop=0
}
document.querySelector('#help').onclick=()=>show('<h2>How to play</h2><p>Choose a hero and follow the gold-rimmed stops up the map to defeat the Crown Eater. Tap a card to play it. The red tab shows its energy cost. You get 3 energy each turn.</p><p>Check the enemy’s next attack. Block absorbs damage for one turn. Burn hurts the enemy before it attacks, then drops by 1.</p><p>End your turn to discard your hand and draw five more. The discard pile reshuffles when needed. Win a duel to draft a card. Elites also grant relics. Visit abbeys to heal or remove a card. Vaults offer relics and scribes offer free cards. Refreshing resets your run.</p>')
document.querySelector('#home').onclick=()=>{
  if(resolving)return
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
  phase='battle'
  opponent=node.enemy||['wolf','axeman','dragon'][stage]
  armor=0
  const [name,base,hits,tip]=beasts[opponent]
  const scale=stage===2?0:node.r
  foe=[name,base+scale*4,hits.map(([label,n,move])=>[label,n?n+Math.floor(scale/2):0,move])]
  life=foe[1];burn=has(8)?5:0;turn=0
  pile=shuffle(deck);discard=[];hand=[];log=tip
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
// All coordinates are measured from the rendered sprites, including on narrow screens.

const scene=(id)=>`<div class="vignette ${id}" aria-hidden="true"></div>`
const ink='#482219', red='#aa2f1b', blue='#254c72', gold='#edb94a'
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
const moves={
 cut:'slash',guard:'shield',bash:'bash',wall:'wall',ember:'fire',veil:'moon',
 shiv:'knife',dash:'dodge',lance:'lance',rune:'brand',parry:'crosscut',quill:'ink',
 oath:'oath',bolt:'comet',cup:'heal',storm:'lightning',
 quarrel:'boltShot',rush:'charge',pike:'thrust',shell:'fortify',tithe:'oath',swoop:'dive'
}
let resolving=false
async function animateMove(move,damage,defense=0,healed=0,fire=0,enemy=false){
  const arena=main.querySelector('.arena')
  if(!arena || !arena.animate || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return
  const [heroImg,foeImg]=arena.querySelectorAll('img')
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
  const burst=(at,height,delay=220)=>mark('star',at,height,gold,delay,.8)
  const shot=(shape,color,angle=0,high=0)=>mark(shape,x,y-high,color,0,1,angle,delta,high)
  const step=enemy&&!attack()?0:move==='dodge'?-.17:move==='burn'?0:(damage||enemy) ? .19 : .035
  if(step&&!['charge','gore','dive'].includes(move))run(from,[{transform:'none'},{transform:`translate(${delta*step}px,-4px)`,offset:.45},{transform:'none'}],380)
  switch(move){
    case 'boltShot':case 'volley':
      shot('arrow',ink,enemy?180:0)
      if(move==='volley')mark('arrow',x,y+24,ink,65,.85,180,delta)
      break
    case 'reload':mark('arrow',x,y,ink,0,.8,-40);break
    case 'windup':mark('slash',x,y+30,ink,0,.55,30);break
    case 'charge':case 'gore':
      run(from,[{transform:'none'},{transform:'translateX('+delta*.61+'px)'},{transform:'none'}],395)
      burst(tx,ty);break
    case 'thrust':mark('arrow',x,y,gold,0,1.5,enemy?180:0,delta);break
    case 'fortify':mark('shield',x,y,blue);break
    case 'stone':mark('stone',x,y-54,'#807566',0,1,0,delta,54);burst(tx,ty);break
    case 'drain':mark('cross',tx,ty,red,0,.8,0,-delta);break
    case 'rise':run(from,[{transform:'none'},{transform:'translateY(-34px)'},{transform:'none'}],420);break
    case 'dive':run(from,[{transform:'translateY(-42px)'},{transform:'translateX('+delta*.56+'px)'},{transform:'none'}],450);burst(tx,ty);break
    case 'burn':case 'brand':mark('flame',tx,ty,red,0,1.45,-90);break
    case 'fire':case 'breath':shot('flame',red,enemy?180:0);burst(tx,ty);break
    case 'comet':shot('flame',red,20,65);burst(tx,ty);break
    case 'lightning':mark('bolt',tx,ty,gold,50,1.3);burst(tx,ty);break
    case 'ink':shot('arrow',ink);break
    case 'knife':shot('dagger','#f9edd1');break
    case 'lance':shot('arrow',gold);burst(tx,ty);break
    case 'axe':mark('axe',tx,ty,'#b9c5c8',90,1.2,-46);break
    case 'claw':for(let i=-1;i<=1;i++)mark('slash',tx+i*11,ty,red,80+i*30,.74,90);break
    case 'bash':shot('shield',blue);burst(tx,ty);break
    case 'crosscut':mark('slash',tx,ty,red,150,1,90);mark('slash',tx,ty,'#fff5d8',50);break
    case 'slash':mark('slash',tx,ty,'#fff5d8',90,1.25);break
    case 'heal':mark('cross',x,y,'#388062');break
    case 'moon':mark('crescent',x,y,gold);break
    case 'wall':for(let i=-1;i<=1;i++)mark('shield',x+i*26*scale,y,blue,50+i*40,.7);break
    case 'oath':mark('star',x,y,gold,0,1.5);break
    case 'shield':mark('shield',x,y,blue);break
    case 'dodge':mark('arrow',x+dir*60,y,ink,0,.6,180,-110);break
  }
  if(defense)label(x,y-28,'+'+defense+' block',blue,80)
  if(healed)label(x,y+18,'+'+healed+' HP','#205739',130)
  if(fire)label(tx,ty+18,'+'+fire+' burn','#924814',170)
  if(enemy&&attack()&&block)mark('shield',tx+28*scale,ty,blue,140,.9)
  if(damage){
    run(to,[{transform:'none'},{transform:`translateX(${dir*14}px) rotate(${dir*4}deg)`},{transform:'none'}],190,205)
    label(tx,ty-28,'−'+damage,red,190)
  }else if(enemy&&attack())label(tx,ty-28,'Blocked',blue,190)
  await Promise.allSettled(tasks)
  nodes.forEach(el=>el.remove())
}
async function resolveMove(...args){
  resolving=true
  try{await animateMove(...args)}
  catch(error){console.warn('Animation skipped',error)}
  finally{resolving=false}
}

async function play(i){
  if(resolving||phase!=='battle'||!hand[i]) return
  const id=hand[i], [name,cost,hit,shield=0,fire=0,extra=0]=cards[id]
  if(cost>energy)return
  const previousHP=hp
  hand.splice(i,1);energy-=cost;played++
  const raw=hit+(has(2)&&played>2?4:0)
  const stopped=Math.min(raw,armor)
  armor-=stopped
  const damage=raw-stopped
  life-=damage;block+=shield;burn+=fire;draw(extra)
  if(id==='cup')heal(5)
  else discard.push(id)
  log=name+' · '+[stopped&&stopped+" absorbed",id==="cup"&&"Heal up to 5 HP",damage&&damage+' damage',shield&&shield+' block',fire&&fire+' burn',extra&&("Drew "+extra)].filter(Boolean).join(' · ')
  await resolveMove(moves[id],damage,shield,hp-previousHP,fire)
  if(life<=0) return win()
  render()
}
function attack(){return intent()[1]}
async function endTurn(){
  if(resolving||phase!=='battle')return
  const fire=burn?burn+(has(1)?2:0):0
  if(fire)await resolveMove('burn',fire)
  life-=fire;burn=Math.max(0,burn-1)
  if(life<=0)return win()
  const loss=Math.max(0,attack()-block)
  const [label,amount,move]=intent()
  const drain=move==='drain'?Math.min(loss,4,foe[1]-life):0
  armor=move==='fortify'?8:0
  await resolveMove(move,loss,armor,drain,0,true)
  life+=drain
  hp-=loss
  if(hp<=0)return finish(false)
  log=(fire?'Burn dealt '+fire+'. ':'')+(!amount?label+'. '+beasts[opponent][3]:loss?'You lost '+loss+' health.':'You blocked the entire attack.')+(drain?' Bishop healed '+drain+'.':'')
  discard.push(...hand);hand=[];begin()
}
function effects(id){
  const [,cost,damage,shield,b,d]=cards[id]
  if(id==='cup')return ['Heal 5 · 4 block','Once per fight']
  return [damage&&damage+' damage',shield&&shield+' block',b&&b+' burn',d&&'Draw '+d].filter(Boolean)
}
function card(id,i,action='play'){
  const [name,cost]=cards[id]
  const face=`<span class="cost" aria-label="${cost} energy">${cost}</span>${miniature(id)}<b>${name}</b><span class="effects">${effects(id).join('<br>')}</span>`
  if(action==='read')return `<div class="paper card">${face}</div>`
  return `<button class="paper card" data-action="${action}" data-index="${i}" ${action==='play'&&cost>energy?'disabled':''}>${face}</button>`
}
function unit(name,asset,value,max,status){
  return `<div class="unit ${enemies.includes(asset)?"stage"+stage:""} ${['wolf','dragon'].includes(asset)?'wide':''}"><div class="seal">${status}</div><img src="assets/${asset}.webp" alt="">${name} · ${value}/${max}<meter min="0" max="${max}" value="${value}"></meter></div>`
}
function render(){
  main.innerHTML=`${bar()}
  <section class="arena paper row">${unit(hero[0],hero[0].toLowerCase(),hp,maxHP,block+' block')}${unit(foe[0],opponent,life,foe[1],intent()[0]+(attack()?' · '+attack():'')+(armor?' · '+armor+' armor':'')+(burn?' · '+burn+' burn':''))}</section>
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
  main.innerHTML=`<small>❦ Gutenberg’s Fable ❦</small><h1>${won?'The manuscript is yours':'Your tale ends here'}</h1>${won?scene('victory'):`<img style="height:30vh" src="assets/${opponent}.webp" alt="">`}<p>${hero[0]} · ${battles} victories · ${owned.length} relic${owned.length===1?'':'s'}</p><button class="action" data-action="menu">Begin another tale</button>`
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
 battle:[0,'Duel','Win a card draft.'],
 elite:[1,'Elite','Win a relic and a card draft.'],
 rest:[2,'Abbey','Recover 14 health or remove a card.'],
 treasure:[3,'Vault','Choose a permanent relic for this run.'],
 ink:[4,'Scribe','Add a card to your deck without a fight.'],
 boss:[5,'Crown Eater','Defeat the Crown Eater to win.']
}
// Map, route buttons and key all use the same six manuscript miniatures.
function placeName(n){
 return n.enemy?beasts[n.enemy][0]:sites[n.type][1]
}
function landmark(type,id){
 if(id&&!['wolf','axeman','dragon'].includes(id))
   return `<span class="portraitPin ${type}" aria-hidden="true"><img src="assets/${id}.webp" alt=""></span>`
 const cell=sites[type][0]
 return `<span class="landmark" aria-hidden="true" style="background-position:${cell%3*50}% ${Math.floor(cell/3)*100}%"></span>`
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
const marginalia = ['quarrel','rush','pike','shell','tithe','swoop']
function miniature(id){
  const n=marginalia.indexOf(id)
  if(n>=0)return `<span aria-hidden="true" class="art drawing"><span class="margin-art" style="background-position:${n%3*50}% ${Math.floor(n/3)*100}%"></span></span>`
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
 // Deal opponents once per map. No duplicate enemies within a row.
 for(const [type,ids] of Object.entries(ranks)){
   let bag=shuffle(ids)
   for(const row of map){
     const nodes=row.filter(n=>n.type===type)
     if(nodes.length>bag.length)bag=shuffle(ids)
     for(const n of nodes)n.enemy=bag.pop()
   }
 }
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
 points.map(n=>`<button class="pin ${n.type} ${open.includes(n)?'open':trail.includes(n)?'done':''}" style="left:${n.x}%;top:${n.y}%" ${open.includes(n)?'':'disabled'} data-action="visit" data-index="${n.c}" title="${placeName(n)}" aria-label="${placeName(n)}, day ${n.r+1}${trail.includes(n)?', visited':''}">${landmark(n.type,n.enemy)}</button>`).join('')+
 `</div><aside><small>Day ${trail.length+1} of ${road.length}</small><h2>The King’s Road</h2><p>Travel upward. Choose a gold-rimmed stop.</p>`+
 open.slice().sort((a,b)=>a.x-b.x).map(n=>`<button class="route" data-action="visit" data-index="${n.c}">${landmark(n.type,n.enemy)}<span><b>${sites[n.type][1]} · ${['Left','Center','Right'][n.type==='boss'?1:n.c]}</b><br>${n.enemy?placeName(n)+' · '+sites[n.type][2]:sites[n.type][2]}</span></button>`).join('')+
 '<div class="legend">'+Object.keys(sites).map(type=>`<span>${landmark(type)}${sites[type][1]}</span>`).join('')+'</div><button class="action" data-action="bestiary">Bestiary</button></aside></section>'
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
   main.innerHTML=bar()+scene('abbey')+'<h1>Abbey of Thorns</h1><p>The monks offer a bed or a clean page.</p><button class="action" data-action="heal">Heal 14 HP</button> <button class="action" data-action="forget">Remove a card</button>'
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
 main.innerHTML=bar()+scene('vault')+'<h1>Choose a relic</h1><p>Its blessing lasts for this run.</p><div class="treasures">'+choices.map(id=>`<button class="paper" data-action="claim" data-index="${id}">${relicTile(id)}</button>`).join('')+'</div>'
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
 choices=shuffle(['lance','rune','parry','quill','oath','bolt','cup','storm',...marginalia,hero[5],hero[6]]).slice(0,3)
 main.innerHTML=bar()+scene(node.type==='ink'?'scribe':'victory')+`<small>${title}</small><h1>Inscribe a card</h1><p>Choose one card to keep for the rest of the run.</p><div class="hand">${choices.map((id,i)=>card(id,i,'take')).join('')}</div><button class="action" data-action="take" data-index="-1">Skip reward</button>`
}
function archive(){
 show('<div class="collection"><h2>The card book</h2><div class="hand">'+Object.keys(cards).map((id,i)=>card(id,i,'read')).join('')+'</div><h2>Relics</h2>'+relics.map((_,i)=>relicTile(i)).join('')+'</div>')
}

// A single listener also handles controls created after a screen change.
const actions = new Map(Object.entries({
  menu, archive, bestiary, start, play, take, visit, claim, erase, forget,
  end: endTurn, deck: inspect,
  help: () => document.querySelector('#help').click(),
  close: () => modal.close(),
  abandon: () => { modal.close(); title() },
  relics: () => show(owned.map(relicTile).join('')),
  heal: () => { heal(14); chart() }
}))
document.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]')
  if (!button || button.disabled || (resolving && !modal.open)) return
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
