from pathlib import Path
from base64 import b64encode
def uri(p,t):
 return 'data:image/'+t+';base64,'+b64encode(p.read_bytes()).decode()
js=Path('game.js').read_text()
import json
assets={p.stem:uri(p,'webp') for p in Path('assets').glob('*.webp') if p.stem in ['knight','thief','wizard','dragon','wolf','axeman','goose','hare','snail','griffin','bishop','boar']}
# Fighters from the expansion folder are keyed by their nested path, as game.js refers to them.
assets.update({'expansion/'+p.stem:uri(p,'webp') for p in Path('assets/expansion').glob('*.webp') if p.stem in ['pavise-guard','yew-archer','bone-cantor','risen-levy','rat-king','rat','black-knight','false-saint','court-jester','mad-illuminator','ink-imp','author','hare-squire','chequer-knight','peacock-champion','hartboar','moon-stag','cockatrice','knight-swan','knight-lion','wizard-grove','wizard-sun','thief-fox','thief-raven','doctor','doctor-rose','doctor-gilt','bard','bard-sky','bard-court','beastmaster','beastmaster-wolf','beastmaster-stag','phase-redwing','phase-blackknight','phase-jester','phase-dragon','phase-saint','phase-author']})
js='const art='+json.dumps(assets)+';\n'+js
import re
js=re.sub(r'assets/\$\{([^}]+)\}\.webp',r'${art[\1]}',js)
css=Path('style.css').read_text().replace('keep.svg',uri(Path('keep.svg'),'svg+xml'))
for name in ['expansion/combat','expansion/crypt-court','expansion/three-challengers','expansion/hero-arts','expansion/manuscript','expansion/scriptorium-icons','expansion/scriptorium-map','expansion/scriptorium-scenes','expansion/press-cards','expansion/press-notes','expansion/press-scenes','expansion/locations','expansion/abbey-items','expansion/abbey-scenes','expansion/chronicle','expansion/fair-scenes','expansion/fair-prizes','expansion/honours','expansion/chronicle-scenes','expansion/doctor-cards','expansion/bard-cards','expansion/beastmaster-cards','expansion/company-relics','expansion/arena-orchard','expansion/arena-lists','expansion/arena-crown','expansion/arena-hunt','expansion/arena-scriptorium','expansion/arena-author','expansion/road-signs','expansion/road-motes','expansion/phase-strikes','cards','marginalia','strategies1','strategies2','strategies3','strategies4','strategies5','strategies6','regalia1','regalia2','wayside','stiletto','map','relics','encounters','landmarks']:
 css=css.replace('assets/'+name+'.webp',uri(Path('assets/'+name+'.webp'),'webp'))
Path('../Gutenbergs-Fable.html').write_text(Path('index.html').read_text().replace('assets/dragon.webp',assets['dragon']).replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>').replace('<script src="game.js"></script>','<script>'+js+'</script>'))
