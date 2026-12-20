// The Ideas page is deliberately separate from the wiki's playable roster.
function mountIdeas(main) {
  const {bees, tokens, recipes, tags} = beeIdeas;
  const getBee = id => bees.find(b => b.id === id);
  const related = b => recipes.find(r => r.slice(3,5).includes(b.name.slice(0,-4)));
  const carriers = id => bees.filter(b => b.drops.includes(id));
  const options = field => [...new Set(bees.map(b => b[field]))].map(x => `<option>${x}</option>`).join('');
  const query = new URLSearchParams(location.hash.split('?')[1]);
  const tabs = {bees:'Bees',tokens:'Tokens',hive:'Tags & synergies'};
  let view = Object.hasOwn(tabs,query.get('tab')) ? query.get('tab') : 'bees';
  let flat = false, focusBee, list = bees, size = 25;
  main.innerHTML = `<div class="ideas">
    <div class="id-hero">
      <div><span class="id-kicker">Concept gallery</span><h1>Bee ideas</h1>
      <p>Meet ${bees.length} possible hive mates. Explore their faces, tokens and favorite teammates.</p>
      <strong>These bees are ideas only. You can’t hatch them in game.</strong></div>
      <img src="assets/ideas-flight.png" alt="Poppy, Demon and Nimbus flying together" width="1897" height="829">
    </div>
    <div class="id-tabs" role="group" aria-label="Explore ideas">${Object.entries(tabs).map(([key,title]) =>
      `<button data-idea-tab="${key}">${title}${key==='hive'?'':` <span>${key==='bees'?bees.length:Object.keys(tokens).length}</span>`}</button>`).join('')}</div>
    <div data-section="bees">
      <div class="id-filters">
        <label>${icon('search')}<input type="search" aria-label="Search bee concepts" placeholder="Find a bee, token or tag" maxlength="70"></label>
        <select aria-label="Filter by role" id="id-role"><option value="">All roles</option>${options('role')}</select>
        <select aria-label="Filter by rarity" id="id-tier"><option value="">All rarities</option>${options('rarity')}</select>
        <button data-art-toggle aria-pressed="false">Face decals</button>
      </div>
      <div class="id-count"><span role="status"></span><button data-reset hidden>Clear filters</button></div>
      <div class="id-grid"></div>
    </div>
    <div data-section="tokens" hidden></div>
    <div data-section="hive" hidden></div>
    <dialog aria-labelledby="id-name" class="id-dialog"></dialog>
  </div>`;
  const root = main.firstElementChild;
  const find = sel => root.querySelector(sel);
  const dialog = find('dialog');
  const search = find('input'), role = find('#id-role'), tier = find('#id-tier');
  const art = (b, decal) => `<span class="id-art ${decal?'id-flat':''}" role="img" aria-label="${esc(decal?b.name+' face decal':b.look)}">${ideaBeeArt(b.id,decal)}</span>`;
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
      [b.name,b.role,b.color,b.trait,b.rarity,...b.drops.map(id=>tokens[id].name),...related(b).slice(0,5)]
        .join(' ').toLowerCase().includes(term));
    find('.id-count span').textContent = list.length+' of '+bees.length+' bees';
    find('[data-reset]').hidden = !(term||role.value||tier.value);
    find('.id-grid').innerHTML = list.map(b => `
      <button class="id-card" data-concept="${b.id}" data-color="${b.color}" aria-haspopup="dialog">
        <span class="id-stage">${badge(b)}${art(b,flat)}</span>
        <span class="id-body"><strong>${b.name}</strong>
          <span class="id-meta"><b data-role="${b.role}">${b.role}</b> · ${b.trait}</span>
          <span class="id-drops">${b.drops.length ? b.drops.map(id=>`<span>${ideaTokenIcon(id)}${tokens[id].name}</span>`).join(''):'<span>No tokens</span>'}</span>
        </span>
      </button>`).join('') || '<p class="id-empty">No bees match. Try a different name or clear the filters.</p>';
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
      <p>Poppy and Pepper both drop Red Boost. Poppy gathers more nectar. Pepper hits harder and opens fights with a bonus once Ascended. Pick a bee below to compare their numbers.</p>
      <p>Four of these bees carry Token Link and seven carry a nectar boost. More species can share either ability. These proposed rules apply only to the gallery.</p></div>
      <details class="id-rules"><summary>How drops and copies work</summary>
        <p>Each bee rolls on a successful gather or hit once the listed interval has passed. A success starts that bee’s cooldown for that token. With two eligible drops, alternate attempts. Extra copies roll independently.</p>
        <p>Pick up a drop within 10 seconds. Token Link collects your other bee drops, including boosts. You still need to pick up Links, Last Light and Finish Line by hand. Linked drops keep their usual targets and timing.</p>
        <p>A new stack refreshes its timer. Copies share the stated limit. Other timed effects refresh without adding charges. Each bee keeps its own attack charges. Bonus hits can’t trigger other effects. A lost target or expired window spends the drop. Numbers shown are for level one.</p>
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
    const diagram = `<svg viewBox="0 0 36 24" aria-hidden="true">${points.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="currentColor"/>`).join('')}</svg>`;
    return `<div class="id-formation"><div class="id-recipe-title"><h3>${name}</h3><small>${diagram}${shape}</small></div>
      <div class="id-lineup"><span class="id-anchor"><span class="bee-face" data-bee="${anchor}Bee" aria-hidden="true"></span>${anchor}</span>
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
        <small>One hit per bee. Each fighter hits for 3 like Match and each Support for 1.5 like Whistle. Only the Support tag applies. This example leaves out attack speed, other tags, tokens and formations.</small>
      </div>
      <div class="id-intro"><h2>Tag bonuses</h2><p>Each bee counts toward two tags, a role and a trait. Copies fill slots, but each species counts as one type. Use the highest qualifying tier per tag.</p></div>
      <div class="id-tags">${Object.keys(tags).map(tagRow).join('')}</div>
      <div class="id-intro"><h2>Hive synergies</h2><p>Keep Basic for a faster Barb, better red harvests or bigger loads at the hive. Place a familiar bee and two new ones in adjacent cells in the indicated shape, in any order. Each named bonus applies once.</p></div>
      <details class="id-rules"><summary>When does Basic earn a late-game slot?</summary>
        <p>Suppose Poppy and Pepper already live in your hive. With Basic beside them, Red Bed boosts every 1,000 red nectar gathered during Red Boost to 1,080. If another bee would gather 50 more than Basic over that time, keeping Basic still earns you 30 extra nectar.</p>
        <p>On a short trip with only 400 red nectar during the boost, the same formation adds 32. Now that replacement wins by 18. Both examples assume room in the bag and no changes to other bonuses.</p>
      </details>
      <div class="id-pairs">${recipes.map(formation).join('')}</div>`;
    find('#id-mono').onchange = compare;
    compare();
  }
  function showBee(b) {
    focusBee = b;
    const [g,gs,c,cs,speed,energy,atk] = b.stats;
    const stats = [['Gather',g+' / '+gs+'s'],['Convert',c+' / '+cs+'s'],['Flight speed',speed],['Energy',energy],['Attack',atk],['Hit interval',(36/speed).toFixed(2)+'s']];
    dialog.innerHTML = `
      <div class="id-head"><span class="id-kicker">Bee concept</span><button data-dismiss aria-label="Close bee details" autofocus>×</button></div>
      <div class="id-sheet">
        <div class="id-profile">
          <div class="id-portrait" data-color="${b.color}">
            ${art(b,flat)}<button data-decal aria-pressed="${flat}">Face decal</button>
          </div>
          <div>${badge(b)}<h2 id="id-name">${b.name}</h2><strong data-role="${b.role}">${b.role} · ${b.trait} · ${b.color}</strong>
          <p>${b.character}</p><small>${b.look}</small></div>
        </div>
        <p class="id-use">${b.use}</p>
        <h3>Level 1 stats</h3>
        <div class="id-stats">${stats.map(([name,value])=>`<div><span>${name}</span><b>${value}</b></div>`).join('')}</div>
        <p class="id-ascend"><b>Ascended</b> ${b.ascended}</p>
        <h3>Tokens</h3>
        ${b.drops.length?b.drops.map(id=>tokenBlock(id)).join(''):'<p>No token drops. Pebble could earn rank progress by completing hive deliveries.</p>'}
        <h3>Hive synergy</h3>${formation(related(b))}
        <h3>Tag bonuses</h3>
        <div class="id-pairs">${[b.role,b.trait].map(tagRow).join('')}</div>
        <small>Each tier needs the listed number of bees and different species. Only the highest qualifying tier applies per tag.</small>
      </div>`;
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
    if ('decal' in data) {
      const on = btn.getAttribute('aria-pressed')!=='true';
      btn.setAttribute('aria-pressed',String(on));
      find('.id-portrait .id-art').outerHTML = art(focusBee,on);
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
