// The Ideas page is deliberately separate from the wiki's playable roster.
function mountIdeas(main) {
  const {bees, tokens, recipes, tags} = beeIdeas;
  const getBee = id => bees.find(b => b.id === (id==='guard'?'buckler':id));
  const related = b => recipes.filter(r => r.slice(3,5).includes(b.name.slice(0,-4)));
  const dropsFor = b => b.drops.concat(b.ascDrops);
  const carriers = id => bees.filter(b => dropsFor(b).includes(id));
  const options = field => [...new Set(bees.map(b => b[field]))].map(x => `<option>${x}</option>`).join('');
  const query = new URLSearchParams(location.hash.split('?')[1]);
  const tabs = {bees:'Bees',gather:'Gathering',tokens:'Tokens',hive:'Tags & synergies'};
  const gatherers = bees.filter(b=>b.role==='Gatherer');
  const tabCounts = {bees:bees.length,gather:gatherers.length,tokens:Object.keys(tokens).length};
  const gatherRate = b => b.stats[0]/b.stats[1];
  const fmtRate = n => Number(n.toFixed(2));
  let view = Object.hasOwn(tabs,query.get('tab')) ? query.get('tab') : 'bees';
  let flat = false, asc = false, focusBee, list = bees, size = 25;
  main.innerHTML = `<div class="ideas">
    <div class="id-hero">
      <div><span class="id-kicker">Concept gallery</span><h1>Bee ideas</h1>
      <p>Meet ${bees.length} possible hive mates. Explore their faces, tokens and favorite teammates.</p>
      <strong>These bees are ideas only. You can’t hatch them in game.</strong></div>
      <div class="id-flight" role="img" aria-label="Poppy, Match and Mantis Bee">${['poppy','match','mantis'].map(id=>ideaBeeArt(id)).join('')}</div>
    </div>
    <div class="id-tabs" role="group" aria-label="Explore ideas">${Object.entries(tabs).map(([key,title]) =>
      `<button data-idea-tab="${key}">${title}${tabCounts[key]?` <span>${tabCounts[key]}</span>`:''}</button>`).join('')}</div>
    <div data-section="bees">
      <div class="id-filters">
        <label>${icon('search')}<input type="search" aria-label="Search bee concepts" placeholder="Find a bee, token or tag" maxlength="70"></label>
        <select aria-label="Filter by role" id="id-role"><option value="">All roles</option>${options('role')}</select>
        <select aria-label="Filter by rarity" id="id-tier"><option value="">All rarities</option>${options('rarity')}</select>
        <div class="id-modes"><button data-art-toggle aria-pressed="false">Face decals</button><button data-asc-toggle aria-pressed="false">Ascended</button></div>
      </div>
      <div class="id-count"><span role="status"></span><button data-reset hidden>Clear filters</button></div>
      <div class="id-grid"></div>
    </div>
    <div data-section="gather" hidden></div>
    <div data-section="tokens" hidden></div>
    <div data-section="hive" hidden></div>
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
    if (focusBee) params.set('bee',focusBee.id);
    const suffix = params.toString();
    history.replaceState(null,'','#ideas'+(suffix?'?'+suffix:''));
  }
  function showGallery() {
    const term = search.value.trim().toLowerCase();
    list = bees.filter(b => (!role.value || b.role===role.value) && (!tier.value || b.rarity===tier.value) &&
      [b.name,b.id==='buckler'?'Guard Bee':'',b.role,b.color,b.trait,b.rarity,b.passive?.[0],...dropsFor(b).map(id=>tokens[id].name),...related(b).flatMap(r=>r.slice(0,5))]
        .join(' ').toLowerCase().includes(term));
    find('.id-count span').textContent = list.length+' of '+bees.length+' bees';
    find('[data-reset]').hidden = !(term||role.value||tier.value);
    find('.id-grid').innerHTML = list.map(b => `
      <button class="id-card" data-concept="${b.id}" data-color="${b.color}" aria-haspopup="dialog">
        <span class="id-stage">${badge(b)}${art(b,flat)}</span>
        <span class="id-body"><strong>${b.name}</strong>
          <span class="id-meta"><b data-role="${b.role}">${b.role}</b> · ${b.trait}</span>
          ${b.role==='Gatherer'?`<span class="id-rate">${fmtRate(gatherRate(b))} nectar/s base</span>`:''}
          <span class="id-drops">${dropsFor(b).map(id=>`<span>${ideaTokenIcon(id)}${tokens[id].name}${b.ascDrops.includes(id)?' · Ascended':''}</span>`).join('')||'<span>No tokens</span>'}
            ${b.passive?`<span class="id-passive-label">Passive · ${b.passive[0]}</span>`:''}</span>
        </span>
      </button>`).join('') || '<p class="id-empty">No bees match. Try a different name or clear the filters.</p>';
  }

  function renderGathering() {
    const pane = find('[data-section="gather"]');
    pane.innerHTML = `
      <div class="id-intro"><h2>Which bee fills the bag fastest?</h2>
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
    const choices=pane.querySelectorAll('[data-left]');
    const travel=find('#id-travel');
    function calculate() {
      const supply=Number(pane.querySelector('[aria-pressed=true]').dataset.left)||Infinity;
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
  function tokenBlock(id, showBees=false) {
    const t = tokens[id];
    const activity = t.activity==='Both'?'Gather + combat':t.activity;
    return `<div class="id-token">
      <div>${ideaTokenIcon(id)}<div><h3>${t.name}</h3><span>${activity} · ${t.chance===100/3?'1 in 3':t.chance+'%'} chance</span></div></div>
      <p>${t.effect}</p>
      <small>Roll every ${t.interval}s · ${t.cooldown}s cooldown</small>
      ${showBees?`<div class="id-carriers">${carriers(id).map(beeButton).join('')}</div>`:''}
    </div>`;
  }
  function renderTokens() {
    find('[data-section="tokens"]').innerHTML = `
      <div class="id-intro"><h2>Same token, different job</h2>
      <p>Poppy and Pepper both drop Red Boost. Poppy gathers more nectar. Pepper hits harder and can reinforce your red bees. Pick a bee below to compare their numbers.</p>
      <p>${carriers('link').length} of these bees carry Token Link and ${bees.filter(b=>b.drops.some(id=>['red','blue','white'].includes(id))).length} carry a color boost. More species can share either ability. These proposed rules apply only to the gallery.</p></div>
      <details class="id-rules"><summary>How drops and copies work</summary>
        <p>Each bee rolls on a successful gather or hit once the listed interval has passed. A success starts that bee’s cooldown for that token. With two eligible drops, alternate attempts. Ascended Pebble alone can roll Pebble Throw. When Poppy or Dew rolls a triple drop, each pickup gives one stack. Extra copies roll independently.</p>
        <p>Pick up a drop within 10 seconds. Token Link collects your other bee drops, including boosts. You still need to pick up Links, Last Light and Finish Line by hand. Linked drops keep their usual targets and timing.</p>
        <p>A new stack refreshes the group timer except for Converting Boost, whose stacks expire independently. Repeated Ascended bees never raise a shared cap twice. Copies share the stated limit. Other timed effects refresh without adding charges. Each bee keeps its own attack charges. Bonus hits can’t trigger other effects. A lost target or expired window spends the drop. Numbers shown are for level one.</p>
      </details>
      <div class="id-pairs">${Object.keys(tokens).map(id=>tokenBlock(id,true)).join('')}</div>`;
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
    const [g,gs,c,cs,speed,energy,atk,hit] = b.stats;
    const stats = [['Gather',g+' / '+gs+'s'],['Convert',c+' / '+cs+'s'],['Flight speed',speed],['Energy',energy],['Attack',atk],['Hit interval',(hit ?? Number((36/speed).toFixed(2)))+'s']];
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
        <p class="id-use">${b.use}</p>
        <h3>Level 1 stats</h3>
        <div class="id-stats">${stats.map(([name,value])=>`<div><span>${name}</span><b>${value}</b></div>`).join('')}</div>
        <p class="id-rate">Base gathering · ${fmtRate(gatherRate(b))} nectar/s on full flowers before travel and rest.</p>
        <p class="id-ascend"><b>Ascended</b> ${b.ascended}</p>
        ${b.passive?`<div class="id-passive"><h3>Passive · ${b.passive[0]}</h3><p>${b.passive[1]}</p>
          ${b.phases?`<div class="id-phases"><b>Phase</b><b>Courier</b><b>Shared</b>${b.phases.map(row=>row.map(x=>`<span>${x}</span>`).join('')).join('')}</div>
            <small>Shared values need Ascension. Proposed cycle of 9–12 minutes of daylight and 3–6 minutes of night. Morning, midday and evening divide the daylight.</small>`:''}</div>`:''}
        <h3>Tokens</h3>
        ${b.drops.length?b.drops.map(id=>tokenBlock(id)).join(''):'<p>No base token drops. Hive deliveries could count toward rank progress.</p>'}
        ${b.ascDrops.map(id=>`<h3>Ascended only</h3>${tokenBlock(id)}`).join('')}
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
    if (data.concept) showBee(getBee(data.concept));
    if ('dismiss' in data) dialog.close();
    if ('decal' in data || 'asc' in data) {
      btn.setAttribute('aria-pressed',String(btn.getAttribute('aria-pressed')!=='true'));
      find('.id-portrait .id-art').outerHTML = art(focusBee,
        find('[data-decal]').getAttribute('aria-pressed')==='true',
        find('[data-asc]').getAttribute('aria-pressed')==='true');
    }
    if ('ascToggle' in data) {
      asc = !asc;
      btn.setAttribute('aria-pressed',String(asc));
      showGallery();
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
