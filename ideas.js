// The Ideas page is deliberately separate from the wiki's playable roster.
function mountIdeas(main) {
  const {bees, tokens, recipes, tags, noob, luckyMistake, replacements} = beeIdeas;
  const getBee = id => bees.find(b => b.id === (id==='guard'?'buckler':id));
  const related = b => recipes.filter(r => r.slice(3,5).includes(b.name.slice(0,-4)));
  const dropsFor = b => b.drops.concat(b.ascDrops);
  const carriers = id => bees.filter(b => dropsFor(b).includes(id));
  const options = field => [...new Set((field==='rarity'?noob:bees).map(b => b[field]))].map(x => `<option>${x}</option>`).join('');
  const query = new URLSearchParams(location.hash.split('?')[1]);
  const tabs = {bees:'Bees',gather:'Gathering',tokens:'Tokens',hive:'Tags & synergies',noob:'Noob Bee'};
  const gatherers = bees.filter(b=>b.role==='Gatherer');
  const tabCounts = {bees:bees.length+1,gather:gatherers.length,tokens:Object.keys(tokens).length};
  const gatherRate = b => b.stats[0]/b.stats[1];
  const fmtRate = n => Number(n.toFixed(2));
  let view = Object.hasOwn(tabs,query.get('tab')) ? query.get('tab') : 'bees';
  let stage = noob[Number(query.get('stage'))] ? Number(query.get('stage')) : 0;
  if (/^noob(?:[ -]?bee)?$/i.test(query.get('bee'))) view = 'noob';
  let flat = false, asc = query.get('asc')==='1', focusBee, list = bees, size = 25;
  main.innerHTML = `<div class="ideas">
    <div class="id-hero">
      <div><span class="id-kicker">Concept gallery</span><h1>Bee ideas</h1>
      <p>Meet Noob Bee and ${bees.length} other concepts. Switch on Ascended to see what each bee learns.</p>
      <strong>Design ideas only. Your in-game hive stays the same.</strong></div>
      <div class="id-flight" role="img" aria-label="Toast, Special Noob and Quilt Bee">${['toast','noob5','quilt'].map(id=>ideaBeeArt(id)).join('')}</div>
    </div>
    <div class="id-tabs" role="group" aria-label="Explore ideas">${Object.entries(tabs).map(([key,title]) =>
      `<button data-idea-tab="${key}">${title}${tabCounts[key]?` <span>${tabCounts[key]}</span>`:''}</button>`).join('')}</div>
    <div data-section="bees">
      <div class="id-filters">
        <label>${icon('search')}<input type="search" aria-label="Search bee concepts" placeholder="Find a bee, token or tag" maxlength="70"></label>
        <select aria-label="Filter by role" id="id-role"><option value="">All roles</option>${options('role')}</select>
        <select aria-label="Filter by rarity" id="id-tier"><option value="">All rarities</option>${options('rarity')}</select>
        <div class="id-modes"><button data-art-toggle aria-pressed="false">Face decals</button><button data-asc-toggle aria-pressed="${asc}">Ascended</button></div>
      </div>
      <div class="id-count"><span role="status"></span><button data-reset hidden>Clear filters</button></div>
      <div class="id-grid"></div>
    </div>
    <div data-section="gather" hidden></div>
    <div data-section="tokens" hidden></div>
    <div data-section="hive" hidden></div>
    <div data-section="noob" hidden></div>
    <dialog aria-labelledby="id-name" class="id-dialog"></dialog>
  </div>`;
  const root = main.firstElementChild;
  const find = sel => root.querySelector(sel);
  const dialog = find('dialog');
  const search = find('input'), role = find('#id-role'), tier = find('#id-tier');
  const art = (b, decal, upgraded=asc) => `<span class="id-art ${decal?'id-flat':''}" role="img" aria-label="${esc(decal?b.name+' face decal':b.look)}">${ideaBeeArt(b.id,decal,upgraded)}</span>`;
  const badge = b => `<span class="id-rarity" data-rarity="${b.rarity}">${b.rarity}</span>`;
  const beeButton = b => `<button class="id-chip" data-concept="${b.id}">${ideaBeeArt(b.id,true)}${b.name.slice(0,-4)}</button>`;
  function updateAddress() {
    const params = new URLSearchParams();
    if (view!=='bees') params.set('tab',view);
    if (view==='noob') params.set('stage',stage);
    if (asc) params.set('asc','1');
    if (focusBee) params.set('bee',focusBee.id);
    const suffix = params.toString();
    history.replaceState(null,'','#ideas'+(suffix?'?'+suffix:''));
  }
  function ascSummary(b) {
    const unlock = b.ascDrops?.[0];
    return `<span class="id-gift" title="Ascended · ${b.ascName}">
      <b>${unlock?ideaTokenIcon(unlock):'<span aria-hidden="true">✦</span>'} ${b.ascName}</b>
      ${asc?`<span>${b.ascended}</span>`:''}
    </span>`;
  }
  function ascPanel(b) {
    const unlock=b.ascDrops?.[0];
    return `<div class="id-ascend">
      <span class="id-kicker">Ascended${unlock?' · New token':''}</span>
      <h3>${unlock?ideaTokenIcon(unlock):''}${b.ascName}</h3>
      <p>${unlock?tokens[unlock].effect:b.ascended}</p>
      ${unlock?`<small>${tokens[unlock].activity} · ${tokens[unlock].chance}% chance · ${tokens[unlock].interval}s between attempts · ${tokens[unlock].cooldown}s cooldown</small>`:''}
    </div>`;
  }
  function partnerCard(term) {
    if(role.value && role.value!=='Support') return '';
    const match=noob.findIndex((b,i)=>(!tier.value || b.rarity===tier.value) &&
      ['Noob Bee','NoobBee','Noob-Bee','Support','Colorless','Field Specialist',b.rarity,b.title,
        i>=2?luckyMistake.ascName:'',...b.drops.map(id=>tokens[id].name)]
        .join(' ').toLowerCase().includes(term));
    if(match<0) return '';
    const i=asc && !tier.value && match===0?5:match;
    const b=noob[i];
    return `<button class="id-card id-partner" data-stage="${i}" data-color="Colorless">
      <span class="id-stage">${badge(b)}${art(b,flat,asc && i>=2)}</span>
      <span class="id-body"><strong>Noob Bee</strong>
        <span class="id-meta"><b data-role="Support">Support</b> · Field Specialist</span>
        <span class="id-journey">Regular → Special</span>
        <span class="id-lessons">Explore all six stages →</span>
        ${asc && i<2?'<span class="id-gift">Lucky Mistake unlocks at Rare.</span>':ascSummary(luckyMistake)}
      </span>
    </button>`;
  }
  function showGallery() {
    const term = search.value.trim().toLowerCase();
    list = bees.filter(b => (!role.value || b.role===role.value) && (!tier.value || b.rarity===tier.value) &&
      [b.name,replacements[b.id]?.[0],b.id==='buckler'?'Guard Bee':'',b.role,b.color,b.trait,b.rarity,b.ascName,b.passive?.[0],...dropsFor(b).map(id=>tokens[id].name),...related(b).flatMap(r=>r.slice(0,5))]
        .join(' ').toLowerCase().includes(term));
    const partner=partnerCard(term);
    find('.id-count span').textContent = (list.length+Number(!!partner))+' of '+(bees.length+1)+' bees'+(asc?' · Ascended abilities':'');
    find('[data-reset]').hidden = !(term||role.value||tier.value);
    find('.id-grid').classList.toggle('id-upgraded',asc);
    find('.id-grid').innerHTML = partner+list.map(b => `
      <button class="id-card" data-concept="${b.id}" data-color="${b.color}" aria-haspopup="dialog">
        <span class="id-stage">${badge(b)}${art(b,flat)}</span>
        <span class="id-body"><strong>${b.name}</strong>
          <span class="id-meta"><b data-role="${b.role}">${b.role}</b> · ${b.trait}</span>
          ${asc?'':`${b.role==='Gatherer'?`<span class="id-rate">${fmtRate(gatherRate(b))} nectar/s base</span>`:''}
          <span class="id-drops">${b.drops.map(id=>`<span>${ideaTokenIcon(id)}${tokens[id].name}</span>`).join('')||'<span>No base tokens</span>'}
            ${b.passive?`<span class="id-passive-label">Passive · ${b.passive[0]}</span>`:''}</span>`}
          ${ascSummary(b)}
        </span>
      </button>`).join('') || '<p class="id-empty">No bees match. Try a different name or clear the filters.</p>';
  }

  function statBlock(b) {
    const [g,gs,c,cs,speed,energy,atk,hit] = b.stats;
    const stats = [['Gather',g+' / '+gs+'s'],['Convert',c+' / '+cs+'s'],['Flight speed',speed],['Energy',energy],['Attack',atk],['Hit interval',(hit ?? Number((36/speed).toFixed(2)))+'s']];
    return `<div class="id-stats">${stats.map(([name,value])=>`<div><span>${name}</span><b>${value}</b></div>`).join('')}</div>`;
  }
  function renderNoob() {
    const pane = find('[data-section="noob"]');
    pane.innerHTML = `
      <div class="id-intro"><h2>Noob Bee · One partner, six rarities</h2>
      <p>Start with a silly smile in one of your first hive slots. Help the same bee grow from Regular to Special. Pick a portrait to see what it learns.</p></div>
      <div class="id-path" role="group" aria-label="Noob Bee rarity">${noob.map((b,i)=>`<button data-stage="${i}">${ideaBeeArt(b.id,true)}${badge(b)}</button>`).join('')}</div>
      <div class="id-lesson"></div>
      <details class="id-rules"><summary>What if I already have a Rare Noob Bee?</summary>
        <p>Keep it. Pick one Rare Noob to join at Rare with its level, bond, rank choices and Ascension intact. If you skip the starter, a later Rare can still join. Only one partner grows per account. Other copies stay as they are.</p>
        <p>The partner takes one normal slot. Its early gathers count for token-based rank progress while it has no drops. It can always come home with the starter net. Keep the usual Rare egg and Jel chances. No extra rolls or duplicates for each step.</p>
        <p>Each step keeps the previous tricks. Special keeps the Legendary matching-color bonus. Count every stage as Noob for Rain Check, Drum Circle, Round Trip, Bright Idea, Team Lunch and Warm Up. Keep the same Support and Field Specialist tags.</p>
      </details>`;
    showStage();
  }
  function showStage() {
    const b = noob[stage];
    const prior = noob[stage-1];
    const learned = b.drops.filter(id=>!prior?.drops.includes(id));
    root.querySelectorAll('.id-path button').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===stage)));
    find('.id-lesson').innerHTML = `
      <div class="id-profile id-demo">
        <div class="id-portrait" data-color="Colorless">${art(b,false,asc && stage>=2)}</div>
        <div>${badge(b)}<h2>Noob Bee · ${b.title}</h2>
          <p>${b.character}</p><small>${b.look}</small>
          <p class="id-step">${b.lesson}</p>
          <small>Level 1 · Colorless · Support</small>${statBlock(b)}
        </div>
      </div>
      ${stage>=2?ascPanel(luckyMistake):'<p class="id-unlock">From Rare onward, Ascended Noob learns Lucky Mistake. Rarity and Ascension progress separately.</p>'}
      <div class="id-intro"><h2>${learned.length?'Learns '+learned.map(id=>tokens[id].name).join(' · '):stage?'Learns a second bounce':'Just a smile'}</h2>
        <p>${stage?b.drops.length+' tokens available at this stage.':'No abilities yet. Watch it carry home its first bit of nectar.'}</p></div>
      <div class="id-pairs">${b.drops.map(id=>tokenBlock(id,false,stage)).join('')}</div>`;
  }
  function mountField() {
    const patterns={
      bomb:(x,y)=>x||y?14:21,
      flame:(x,y,t)=>x+y<=1?3*t:0,
      petals:(x,y)=>x===y?8:0,
      bubble:(x,y)=>x+y<=1?(x||y?6:10):0,
      cut:(x,y)=>x||y?12:0,
      prism:x=>x?12:0
    };
    const upgrades={
      flame:['marigold',(x,y,t)=>x===1 && y===1 && t===6?8:0],
      cut:['sickle',(x,y)=>Math.max(x,y)===2?4:0],
      prism:['mosaic',(x,y)=>x===0 && y<=1?12:0],
    };
    let origin=12, kind='bomb';
    const field=find('.id-field');
    field.innerHTML=`
      <div class="id-bed" role="group" aria-label="Choose the center flower">
        ${Array.from({length:25},(_,i)=>`<button data-tile="${i}"></button>`).join('')}
      </div>
      <div><h2>Try a harvest</h2>
        <p>Choose an ability, then tap a flower to aim it. Try a corner to see how much you lose at the edge.</p>
        <div class="id-presets" role="group" aria-label="Harvest pattern">${Object.keys(patterns).map(id=>`<button data-pattern="${id}">${ideaTokenIcon(id)}${tokens[id].name}</button>`).join('')}</div>
        <label hidden>Burn time <input type="range" min="1" max="6" value="6" aria-label="Burn seconds"><b></b></label>
        <button data-field-asc aria-pressed="false" hidden></button>
        <output role="status"></output><p class="id-effect"></p>
        <small>One pickup on full flowers, with space in your bag. Each number shows nectar taken from that flower.</small>
        <div class="id-carriers"></div>
      </div>`;
    const burn=field.querySelector('input');
    const enhance=field.querySelector('[data-field-asc]');
    const flowers=field.querySelectorAll('[data-tile]');
    const patternButtons=field.querySelectorAll('[data-pattern]');
    function paint() {
      const bonus=upgrades[kind];
      enhance.hidden=!bonus;
      const owner=bonus && getBee(bonus[0]);
      enhance.textContent=owner?'✦ Ascended '+owner.name+' · '+owner.ascName:'';
      const upgraded=owner && enhance.getAttribute('aria-pressed')==='true';
      let amount=0, touched=0;
      flowers.forEach((tile,i)=>{
        const x=Math.abs(i%5-origin%5);
        const y=Math.abs(Math.floor(i/5)-Math.floor(origin/5));
        const extra=upgraded ? bonus[1](x,y,+burn.value) : 0;
        const nectar=(x>1||y>1 ? 0 : patterns[kind](x,y,+burn.value))+extra;
        tile.classList.toggle('id-extra',!!extra);
        if(nectar) {amount+=nectar; touched++;}
        tile.setAttribute('aria-pressed',String(i===origin));
        tile.setAttribute('aria-label','Row '+(Math.floor(i/5)+1)+', column '+(i%5+1)+', '+nectar+' nectar');
        tile.classList.toggle('id-picked',!!nectar);
        tile.textContent=nectar||'✿';
      });
      patternButtons.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.pattern===kind)));
      burn.parentElement.hidden=kind!=='flame';
      burn.nextElementSibling.textContent=burn.value+'s';
      field.querySelector('output').textContent=amount+' nectar from '+touched+(touched===1?' flower':' flowers');
      field.querySelector('.id-effect').textContent=upgraded?owner.ascended:tokens[kind].effect;
      field.querySelector('small').textContent=upgraded?'Gold shows the base harvest. Purple shows the extra nectar when the condition is met. This counts only the pattern.':'One pickup on full flowers, with space in your bag. Each number shows nectar taken from that flower.';
      field.querySelector('.id-carriers').innerHTML=upgraded?beeButton(owner):carrierButtons(kind);
    }
    flowers.forEach((btn,i)=>btn.onclick=()=>{origin=i;paint()});
    enhance.onclick=()=>{
      enhance.setAttribute('aria-pressed',String(enhance.getAttribute('aria-pressed')!=='true'));
      paint();
    };
    patternButtons.forEach(btn=>btn.onclick=()=>{
      kind=btn.dataset.pattern;
      enhance.setAttribute('aria-pressed','false');
      paint();
    });
    burn.oninput=paint;
    paint();
  }
  function renderGathering() {
    const pane = find('[data-section="gather"]');
    pane.innerHTML = `
      <div class="id-demo id-field"></div>
      <div class="id-intro"><h2>Which bee gathers fastest between tokens?</h2>
        <p>Orchid takes big loads, Mosaic makes quick medium cuts and Zipper works in short bursts. Change how much nectar each flower has left to see when the lead changes.</p></div>
      <div class="id-harvest">
        <div class="id-presets" role="group" aria-label="Nectar per flower">
          <button data-left="full" aria-pressed="true">Full flowers</button>
          <button data-left="22" aria-pressed="false">22 nectar left</button>
          <button data-left="12" aria-pressed="false">12 nectar left</button>
          <label><input type="checkbox" id="id-travel"> Fly 8 studs between flowers</label>
        </div>
        <p class="id-winner" role="status"></p>
        <div class="id-yields"></div>
        <small>Level 1 estimate. Each bee takes up to the nectar left on one flower. Divide that amount by gather time plus any flight time. Each visit starts with a fresh target. This leaves out bonuses, token casts, rest, bag limits and conversion.</small>
      </div>`;
    mountField();
    const choices=pane.querySelectorAll('[data-left]');
    const travel=find('#id-travel');
    function calculate() {
      const supply=Number(pane.querySelector('[data-left][aria-pressed=true]').dataset.left)||Infinity;
      const distance=travel.checked?8:0;
      const order=gatherers.map(b=>{
        const [amount,seconds,,,speed]=b.stats;
        const load=Math.min(amount,supply);
        const rate=load/(seconds+distance/speed);
        return {b,load,rate};
      }).sort((a,b)=>b.rate-a.rate);
      const first=order[0];
      find('.id-winner').textContent=first.b.name+' leads at '+fmtRate(first.rate)+' nectar per second.';
      find('.id-yields').innerHTML=order.map(({b,load,rate})=>`
        <button class="id-yield" data-concept="${b.id}" aria-haspopup="dialog">
          ${ideaBeeArt(b.id,true)}
          <span class="id-yield-name">${b.name}<small>${b.rarity} · ${b.color}</small></span>
          <span class="id-yield-load">${load} / ${b.stats[1]}s<small>${distance?'+'+(distance/b.stats[4]).toFixed(2)+'s flight':'per gather'}</small></span>
          <meter min="0" max="${first.rate}" value="${rate}" aria-label="Relative gathering speed"></meter>
          <span class="id-yield-result">${fmtRate(rate)}<small>nectar/s</small></span>
        </button>`).join('');
    }
    for (const choice of choices) choice.onclick=()=>{
      for (const el of choices) el.setAttribute('aria-pressed',String(choice===el));
      calculate();
    };
    travel.onchange=calculate;
    calculate();
  }
  function tokenBlock(id, showBees=false, partnerStage=-1) {
    const t = tokens[id];
    const ascOnly=carriers(id).some(b=>b.ascDrops.includes(id));
    const activity = t.activity==='Both'?'Gather + combat':t.activity;
    return `<div class="id-token">
      <div>${ideaTokenIcon(id)}<div><h3>${t.name}</h3><span>${ascOnly?'Ascended only · ':''}${activity} · ${t.chance===100/3?'1 in 3':t.chance+'%'} chance</span></div></div>
      <p>${t.effect}${id==='tumble' && partnerStage>=4?' At Legendary and Special, a full three-flower tip adds up to 8 on either side of the last flower.':''}</p>
      <small>Try every ${t.interval}s at most · ${t.cooldown}s cooldown</small>
      ${showBees?`<div class="id-carriers">${carrierButtons(id)}</div>`:''}
    </div>`;
  }
  function carrierButtons(id) {
    const first = noob.findIndex(b=>b.drops.includes(id));
    const partner = first===-1?'':`<button class="id-chip" data-stage="${first}">${ideaBeeArt(noob[first].id,true)}Noob · ${noob[first].rarity}</button>`;
    return carriers(id).map(beeButton).join('')+partner;
  }
  function renderTokens() {
    const pane = find('[data-section="tokens"]');
    pane.innerHTML = `
      <div class="id-intro"><h2>Find a token</h2>
      <p>Try “Toast” to see its whole kit, or “bomb” to find bees that burst a patch of flowers. Select a face to meet a bee.</p>
      <p>${carriers('link').length} bees share Token Link and ${bees.filter(b=>b.drops.some(id=>['red','blue','white'].includes(id))).length} carry a color boost. Any number of species can share a drop.</p></div>
      <details class="id-rules"><summary>How do several drops work on one bee?</summary>
        <p>After a successful gather or basic hit, try the first listed token for that activity if it’s ready. If it’s waiting or misses, try one other ready token. Rotate through the other choices. This lets Poppy keep popping petals even when it also carries Red Boost.</p>
        <p>Each attempt starts that token’s interval. A success starts its cooldown too. Wait for both timers to finish. Each bee rolls separately and can produce one drop per action. Ascended Poppy and Dew can roll three separate pickups of their color boost.</p>
        <p>Drops last 10 seconds unless specified. Pick up Links, Last Light, Finish Line, Special Delivery, Patchwork Quilt and Oops! by hand. The pot breaks after 5 seconds even if you leave it. Link can reach up to five other eligible drops at any distance. A linked harvest starts at the original drop.</p>
        <p>Ascended-only tokens join the end of that bee’s list. A free replay, counter or bonus harvest uses the base effect once. It can’t activate another Ascended ability, repeat itself or roll a token. Only the original set of three Poppy or Dew drops counts as a trio.</p>
        <p>Each flower gives only the nectar left in it. Stop at field edges and at a full bag. An extra harvest, instant delivery or bonus hit never rolls another token. A shatter can follow a normal harvest or Lightning but never another shatter.</p>
        <p>Stacks share a timer except for Converting Boost. Other timed effects refresh without adding charges. Each bee keeps its own attack charges. Only the bee that earned a token upgrade changes its own drops. A higher shared cap applies once across the hive. A lost target or expired window spends the drop.</p>
      </details>
      <div class="id-filters">
        <label>${icon('search')}<input type="search" aria-label="Search token names and carriers" placeholder="Find a token or bee" maxlength="70"></label>
        <select aria-label="Filter by activity"><option value="">All activities</option><option>Gather</option><option>Combat</option></select>
        <button data-only-upgrades aria-pressed="false">Ascended only</button>
      </div>
      <div class="id-count" role="status"></div>
      <div class="id-pairs"></div>`;
    const filter=pane.querySelector('input'), activity=pane.querySelector('select');
    const upgrades=pane.querySelector('[data-only-upgrades]');
    upgrades.onclick=()=>{
      upgrades.setAttribute('aria-pressed',String(upgrades.getAttribute('aria-pressed')!=='true'));
      listTokens();
    };
    function listTokens() {
      const term=filter.value.trim().toLowerCase();
      const ids=Object.keys(tokens).filter(id=>{
        const t=tokens[id];
        if(upgrades.getAttribute('aria-pressed')==='true' && !carriers(id).some(b=>b.ascDrops.includes(id))) return false;
        const names=[t.name,...carriers(id).map(b=>b.name)];
        if(noob.some(b=>b.drops.includes(id))) names.push('Noob Bee');
        return (!activity.value||t.activity==='Both'||t.activity===activity.value) && names.join(' ').toLowerCase().includes(term);
      });
      pane.querySelector('.id-count').textContent=ids.length+' of '+Object.keys(tokens).length+' tokens';
      pane.querySelector('.id-pairs').innerHTML=ids.map(id=>tokenBlock(id,true)).join('') || '<p>No tokens match. Try another bee name or activity.</p>';
    }
    filter.oninput=activity.onchange=listTokens;
    listTokens();
  }
  function tagRow(key) {
    const [benefit,steps] = tags[key];
    return `<div class="id-tag"><h3>${key}</h3><p>${benefit}</p>${steps.map(([n,d,p])=>
      `<div><span>${n} bees · ${d} ${d===1?'type':'types'}</span><b>+${p}%</b></div>`).join('')}</div>`;
  }
  function formation(r) {
    const [name,shape,anchor,first,second,effect] = r;
    const points = shape==='Line' ? [[6,13],[18,13],[30,13]] : [[18,6],[12,17],[24,17]];
    const article = ARTICLES.find(a=>a.category==='bees' && beeDefinition(a)?.Id===anchor+'Bee');
    const diagram = `<svg viewBox="0 0 36 24" aria-hidden="true">${points.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="currentColor"/>`).join('')}</svg>`;
    return `<div class="id-formation"><div class="id-recipe-title"><h3>${name}</h3><small>${diagram}${shape}</small></div>
      <div class="id-lineup"><a class="id-anchor" href="#${article?.id||'bees'}" title="Open ${anchor} Bee’s wiki page"><span class="bee-face" data-bee="${anchor}Bee" aria-hidden="true"></span>${anchor} ↗</a>
      ${[first,second].map(name=>beeButton(getBee(name.toLowerCase()))).join('')}</div>
      <p>${effect}</p></div>`;
  }
  function compare() {
    const mono = find('#id-mono').checked;
    const start = ({7:1,25:3,35:5})[size];
    const results = [start,start+1].map(n => {
      const types = mono ? 1 : Math.ceil(n/2);
      const bonus = tags.Support[1].reduce((best,[count,k,p])=>n>=count&&types>=k?p:best,0);
      const damage = ((size-n)*getBee('match').stats[6]+n*getBee('whistle').stats[6])*(1+bonus/100);
      return {n,types,bonus,damage};
    });
    const delta = results[1].damage-results[0].damage;
    find('.id-comparison').innerHTML = results.map(({n,types,bonus,damage})=>
      `<div><b>${size-n} fighters + ${n} Support</b><span>${types} Support ${types===1?'type':'types'} · +${bonus}%</span><strong>${damage.toFixed(2)}</strong> damage</div>`
    ).join('')+`<p>One more Support ${delta>0?'adds':'costs'} <b>${Math.abs(delta).toFixed(2)} damage</b> per volley. ${delta>0?'The higher tag bonus pays for the fighter’s slot.':results[0].bonus===results[1].bonus?'Another copy alone can’t unlock the next tier.':'With so few teammates, the bonus can’t cover the lost hit.'}</p>`;
  }
  function renderHive() {
    find('[data-section="hive"]').innerHTML = `
      <div class="id-intro"><h2>Is one more Support worth it?</h2>
      <p>Trade one fighter for a Support. Try a larger hive, then see what happens if every Support is the same bee.</p></div>
      <div class="id-demo">
        <div class="id-presets">${[7,25,35].map(n=>`<button data-size="${n}" aria-pressed="${n===size}">${n} slots</button>`).join('')}
        <label><input id="id-mono" type="checkbox"> Only one Support type</label></div>
        <div class="id-comparison" aria-live="polite"></div>
        <small>One hit per bee. Each fighter hits for ${getBee('match').stats[6]} like Match and each Support for ${getBee('whistle').stats[6]} like Whistle. Only the Support tag applies. This example leaves out attack speed, other tags, tokens and formations.</small>
      </div>
      <div class="id-intro"><h2>Tag bonuses</h2><p>Each bee counts toward two tags, a role and a trait. Copies fill slots, but each species counts as one type. Use the highest qualifying tier per tag.</p></div>
      <div class="id-tags">${Object.keys(tags).map(tagRow).join('')}</div>
      <div class="id-intro"><h2>Hive synergies</h2><p>Keep Basic for a faster Barb, better red harvests or bigger loads at the hive. Place a familiar bee and two new ones in adjacent cells in the indicated shape, in any order. Each named bonus applies once.</p></div>
      <details class="id-rules"><summary>When does Basic earn a late-game slot?</summary>
        <p>Put Basic next to Poppy and Pepper. At eight Red Boost stacks, 1,000 base red nectar becomes 2,600 without Red Bed and 2,680 with it. If replacing Basic would add 50 net nectar over the same trip, keeping Basic wins by 30.</p>
        <p>At only two stacks, the formation adds 20 per 1,000 base red nectar. Now that replacement wins by 30. Both examples assume room in the bag and no changes to other bonuses.</p>
      </details>
      <details class="id-rules id-swaps"><summary>Which bees could replace existing ones?</summary>
        <p>Try one version per slot. A rework would keep the original’s hive cell, progress and place in recipes. Marigold could fill Ember’s spot in Quick Draw, for example. Rarity moves are proposals too.</p>
        ${Object.entries(replacements).map(([id,[name,why]])=>`<div><b>${name} →</b> ${beeButton(getBee(id))}<small>${why}</small></div>`).join('')}
      </details>
      <div class="id-pairs">${recipes.map(formation).join('')}</div>`;
    find('#id-mono').onchange = compare;
    compare();
  }
  function exampleFor(b) {
    if(b.id==='thimble') return `<details class="id-rules id-example"><summary>Try Thimble’s hive loads</summary>
      <label>Sleeping teammates<input data-sleep type="range" min="0" max="34" value="2"><b></b></label>
      <label>Boost stacks<input data-stacks type="range" min="0" max="5" value="1"><b></b></label>
      <output></output><small>Level 1, every 4.4 seconds. Multiply the 111 base load by each sleeper and each active stack. Real loads stop at the nectar left in the bag. No formation bonus here.</small>
    </details>`;
    if(b.id==='match') return `<details class="id-rules id-example"><summary>Try Short Fuse damage and stun</summary>
      <label>Bee damage<input data-damage type="number" step="0.1" min="0" max="99999" value="${b.stats[6]}"></label>
      <label>Max energy<input data-energy type="number" step="1" min="0" max="99999" value="${b.stats[5]}"></label>
      <output></output><small>The energy term caps at 20. Stun uses full hundreds of damage after mitigation. This example assumes no resistance.</small>
    </details>`;
    return '';
  }
  function calculateExample() {
    const example=find('.id-example');
    if(!example) return;
    const output=example.querySelector('output');
    if(focusBee.id==='thimble'){
      const read=selector=>{
        const el=find(selector);
        el.nextElementSibling.textContent=el.value;
        return Number(el.value);
      };
      const sleepers=read('[data-sleep]'), stacks=read('[data-stacks]');
      const factor=1.3**sleepers;
      const load=boost=>Math.round(focusBee.stats[2]*factor*boost**stacks).toLocaleString('en-US');
      output.textContent='Normal · '+load(1.10)+' nectar per trip. Ascended · '+load(1.12)+' nectar and +'+sleepers+'% bee speed. Sleeping bees alone give ×'+factor.toFixed(2)+'.';
    }else{
      const fields=[find('[data-damage]'),find('[data-energy]')];
      if(fields.some(input=>!input.value || !input.validity.valid)){
        output.textContent='Enter a damage value in tenths and whole energy between 0 and 99,999.';
        return;
      }
      const [attack,energy]=fields.map(el=>el.valueAsNumber);
      const damage=Math.round(attack*20+Math.min(200,100+energy))/10;
      const stun=Math.min(25,Math.floor(damage/100))/10;
      output.textContent=damage+' damage after 2 seconds. Ascended · '+damage+' damage after 1 second and '+stun+' seconds of stun.';
    }
  }
  dialog.addEventListener('input',calculateExample);
  function showBee(b) {
    focusBee = b;
    dialog.innerHTML = `
      <div class="id-head"><span class="id-kicker">Bee concept</span><button data-dismiss aria-label="Close bee details" autofocus>×</button></div>
      <div class="id-sheet">
        <div class="id-profile">
          <div class="id-portrait" data-color="${b.color}">
            ${art(b,flat)}<div class="id-modes"><button data-decal aria-pressed="${flat}">Face</button><button data-asc aria-pressed="${asc}">Ascended</button></div>
          </div>
          <div>${badge(b)}<h2 id="id-name">${b.name}</h2><strong data-role="${b.role}">${b.role} · ${b.trait} · ${b.color}</strong>
          <p>${b.character}</p><small>${b.look}</small></div>
        </div>
        <div class="id-compare" data-upgraded="${asc}">
          <p class="id-use">${b.use}</p>
          ${ascPanel(b)}
        </div>
        ${replacements[b.id]?`<p class="id-source"><b>Possible rework of ${replacements[b.id][0]}.</b> ${replacements[b.id][1]}</p>`:''}
        <h3>Level 1 stats</h3>
        ${statBlock(b)}
        <p class="id-rate">Base gathering · ${fmtRate(gatherRate(b))} nectar/s on full flowers before travel and rest.</p>
        ${b.passive?`<div class="id-passive"><h3>Passive · ${b.passive[0]}</h3><p>${b.passive[1]}</p>
          ${b.phases?`<div class="id-phases"><b>Phase</b><b>Courier</b><b>Shared</b>${b.phases.map(row=>row.map(x=>`<span>${x}</span>`).join('')).join('')}</div>
            <small>Shared values need Ascension. Proposed cycle of 9–12 minutes of daylight and 3–6 minutes of night. Morning, midday and evening divide the daylight.</small>`:''}</div>`:''}
        <h3>${b.drops.length>1?'Base tokens · '+b.drops.length:'Base tokens'}</h3>
        ${b.drops.length?b.drops.map(id=>tokenBlock(id)).join(''):'<p>No base token drops. Hive deliveries could count toward rank progress.</p>'}
        ${exampleFor(b)}
        <h3>Appears in hive synergies</h3>${related(b).map(formation).join('')}
        <h3>Tag bonuses</h3>
        <div class="id-pairs">${[b.role,b.trait].map(tagRow).join('')}</div>
        <small>Each tier needs the listed number of bees and different species. Only the highest qualifying tier applies per tag.</small>
      </div>`;
    calculateExample();
    if (!dialog.open) dialog.showModal();
    else find('[data-dismiss]').focus({preventScroll:true});
    dialog.scrollTop = 0;
    updateAddress();
  }
  function selectTab(key) {
    view = key;
    root.querySelectorAll('[data-idea-tab]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.ideaTab===key)));
    root.querySelectorAll('[data-section]').forEach(el=>el.hidden=el.dataset.section!==key);
    const section = find('[data-section="'+key+'"]');
    if (!section.children.length) {
      if (key==='gather') renderGathering();
      if (key==='tokens') renderTokens();
      if (key==='hive') renderHive();
      if (key==='noob') renderNoob();
    }
    updateAddress();
  }
  search.oninput = role.onchange = tier.onchange = showGallery;
  dialog.onclose = () => {
    if (dialog.open) return;
    dialog.replaceChildren();
    focusBee = null;
    if (root.isConnected && getId()==='ideas') updateAddress();
  };
  dialog.addEventListener('keydown',event=>event.stopPropagation());
  root.addEventListener('click', event => {
    if (event.target===dialog) {
      const area=dialog.getBoundingClientRect();
      if (event.clientX<area.left||event.clientX>area.right||event.clientY<area.top||event.clientY>area.bottom) dialog.close();
    }
    const btn = event.target.closest('button');
    if (!btn) return;
    const data = btn.dataset;
    if (data.ideaTab) selectTab(data.ideaTab);
    if ('stage' in data) {
      stage=Number(data.stage);
      if (view!=='noob') {
        selectTab('noob');
        find('.id-tabs').scrollIntoView({block:'start'});
      }
      showStage();
      updateAddress();
    }
    if (data.concept) showBee(getBee(data.concept));
    if ('dismiss' in data) dialog.close();
    if ('decal' in data || 'asc' in data) {
      btn.setAttribute('aria-pressed',String(btn.getAttribute('aria-pressed')!=='true'));
      dialog.querySelector('.id-compare').dataset.upgraded=find('[data-asc]').getAttribute('aria-pressed');
      dialog.querySelector('.id-portrait .id-art').outerHTML = art(focusBee,
        find('[data-decal]').getAttribute('aria-pressed')==='true',
        find('[data-asc]').getAttribute('aria-pressed')==='true');
    }
    if ('ascToggle' in data) {
      asc = !asc;
      btn.setAttribute('aria-pressed',String(asc));
      showGallery();
      if (find('.id-lesson')) showStage();
      updateAddress();
    }
    if ('artToggle' in data) {
      flat = !flat;
      btn.setAttribute('aria-pressed',String(flat));
      showGallery();
    }
    if ('reset' in data) {
      search.value = tier.value = role.value = '';
      showGallery();
      search.focus();
    }
    if (data.size) {
      size=Number(data.size);
      root.querySelectorAll('[data-size]').forEach(el=>el.setAttribute('aria-pressed',String(el===btn)));
      compare();
    }
  });
  showGallery();
  selectTab(view);
  const initial = getBee(query.get('bee'));
  if (initial) showBee(initial);
}
