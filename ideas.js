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
  const {projection,levelChoices,patterns,fieldCast}=beeIdeas;
  const level=Math.min(6,Math.max(1,Math.trunc(Number(query.get('level')))||1));
  const setup={level,training:query.has('picks')?Math.max(-1,Math.min(levelChoices(level),Math.trunc(+query.get('picks'))||0)):-1,
    rank:level>=5 && query.get('rank')==='1',match:query.get('match')==='1'};
  const statsAt=b=>projection(b,setup);
  const gatherRate = b => statsAt(b).gather/b.stats[1];
  const fmtRate = n => Number((n+1e-10).toFixed(2));
  const timers=t=>beeIdeas.durations(t,setup);
  let refreshField, refreshGather, refreshTokens;
  function settings() {
    const n=levelChoices(setup.level);
    const option=(value,label,selected)=>`<option value="${value}"${selected?' selected':''}>${label}</option>`;
    return `<div class="id-build">
      <label>Bee level<select data-build="level">${[1,2,3,4,5,6].map(l=>option(l,'Level '+l,setup.level===l)).join('')}</select></label>
      <label>Level choices<select data-build="training" ${!n?'disabled':''}>
        ${option(-1,n?'Unspent':'Opens at Lv. 2',setup.training<0)}
        ${n?Array.from({length:n+1},(_,g)=>option(g,[g?'+'+5*g+'% Gather':'',n-g?'+'+(n-g)+'% Rate':''].filter(Boolean).join(' · '),setup.training===g)).join(''):''}</select></label>
      <label>Rank<select data-build="rank" ${setup.level<5?'disabled':''}>
        ${option(0,setup.level<5?'0 · Needs Lv. 5':'Rank 0',!setup.rank)}
        ${option(1,'1 · Combo ready',setup.rank)}</select></label>
      <label class="id-match"><input type="checkbox" data-build="match" ${setup.match?'checked':''}> Matching flowers</label>
    </div>`;
  }
  function guide() {
    return `<details class="id-math"><summary>How levels, ranks and ability formulas work</summary>
      <p><b>Level</b> multiplies base Gather, Convert, Attack and flight speed by 1 + 10% × (level − 1). Max energy grows by one per level. Work times stay fixed. Gather means a full harvest from one flower. Convert means one load at the hive. Attack means one ordinary hit before criticals or resistance.</p>
      <p><b>Level choices</b> unlock at 2, 3, 4 and 6. Each adds 5% personal gathering or 1% ability rate. Rate divides both the attempt interval and cooldown. This proposal also lets personal Gather choices strengthen harvest abilities.</p>
      <p><b>Rank 1</b> needs level 5 and 25 pickups from that species. It grants one permanent ability. For tokenless concepts, count Mason’s full deliveries or Pebble’s landed hits instead. The extra combo here is a proposal. Collect that bee’s rank token. Support acts immediately. Other roles hold one use for 30 seconds. A second pickup refreshes the timer. Each example assumes a fresh charge.</p>
      <p><b>Matching flowers</b> model a field of the bee’s preferred color, white for colorless bees. Apply the rarity bonus once to the harvest after calculating the pattern. Regular through Legendary gain 10% through 50% in steps of 10. Special Noob keeps 50%.</p>
      <p>Calculations assume full flowers and bag space unless specified. Drain, instant conversion and Honey earned are separate. Each preview excludes equipment, mutations, formations and extra buffs. Values display up to two decimals. Whole hive transfers round once and stop at the nectar in the bag.</p>
    </details>`;
  }
  function rankLine(b) {
    if(b.id==='noob0'||b.id==='noob1')return '<small>The partner starts rank combos at Rare. Earlier gathers can earn credit.</small>';
    const p=statsAt(b);
    const options=[['link','Token Link'],['water','Watering Can'],['focus','Focus'],['speed','Speed Up'],['critical','Critical'],['mark','Nectar Mark'],['honey','Honey']].filter(([id])=>!b.drops.includes(id)).slice(0,2);
    const effect={
      Gatherer:'The next harvest ability takes another 15% of Gather from each distinct flower it harvests, once per flower. At these stats that adds '+fmtRate(.15*p.gather)+' per flower.',
      Converter:'Add 50% of Convert to the next personal delivery or special transfer limit. That adds up to '+fmtRate(.5*p.C)+' to its limit. Bag limits still apply.',
      Damage:'The next successful basic hit lands a follow-up for 50% of Attack, plus 10% of Attack per Critical stack up to 100% total. That’s '+fmtRate(.5*p.A)+'–'+fmtRate(p.A)+' bonus damage.',
      Support:'When the rank token is picked up, the two most tired awake teammates each recover 10% of this bee’s max energy, up to '+Math.round(.1*p.E)+' energy each.'
    }[p.role];
    return `<div class="id-combo" data-ready="${p.charged}"><b>Rank 1 · ${p.charged?'Combo preview':'Proposed combo'}</b>
      <p>Choose ${options.map(o=>o[1]).join(' or ')} at level 5 after 25 ${b.drops.length?'same-species pickups':b.id==='mason'?'full deliveries':'landed hits'}. Collect that token for one use. ${effect}</p></div>`;
  }
  function tokenExample(id,b) {
    if(!b) return '';
    const p=statsAt(b), {G,C,A,E,level,extraLoad}=p;
    const tip=x=>fmtRate(p.tile(x)), amount=fmtRate;
    const delivery=x=>Math.round(C*x+extraLoad);
    const charge=p.extraGather?' · Includes the Rank 1 harvest':'';
    let msg='';
    if(patterns[id]){
      const cast=fieldCast(id,p);
      msg=amount(cast.total)+' nectar across '+cast.touched+' full flowers'+(id==='flame'?' in '+p.ticks+'s':'')+charge;
    } else switch(id) {
      case 'brick':msg='Cap after 0–4 full gathers · '+delivery(1)+'–'+delivery(2)+' before the bag limit';break;
      case 'tumble':msg='Three-flower tip · '+amount(3*p.tile(.8*G))+(b.id==='noob4'||b.id==='noob5'?' + '+amount(.8*p.gather)+' on the bounce':'')+' nectar';break;
      case 'kite':msg=(6+Math.floor(level/3))+' flowers × '+tip(.7*G)+' nectar each';break;
      case 'thermos':msg='Full square · '+amount(9*p.tile(.6*C/9))+' nectar';break;
      case 'bellflower':msg='All three rings · '+amount(p.tile(G)+8*p.tile(.4*G)+16*p.tile(.2*G))+' nectar';break;
      case 'lightning':msg=(9+level)+' targets · '+tip(.25*G)+' per flower or '+tip(.375*G)+' on blue';break;
      case 'freeze':msg='One shatter · '+tip(.25*G)+' per side neighbor';break;
      case 'rake':msg='Full row · '+amount(5*p.tile(.75*G))+' nectar';break;
      case 'zip':msg='Complete trail · '+amount(8*p.tile(.65*G))+' nectar';break;
      case 'spill':msg='Full strip · '+amount(6*p.tile(.35*G+.05*C))+' nectar';break;
      case 'carry':msg='First cart · up to '+delivery(1)+' nectar before other boosts';break;
      case 'lanternfly':msg='Full cross · '+amount(p.tile(1.5*G)+4*p.tile(.6*G))+' nectar';break;
      case 'ribbon':msg='Each side flower · '+tip(.7*G)+' nectar';break;
      case 'caramel':msg='First boosted trip · up to '+delivery(1.4)+' nectar';break;
      case 'jaw':msg='Leviathan’s share · up to '+delivery(3)+' nectar';break;
      case 'clover':msg='Two untouched leaves · '+amount(p.tile(.8*G)+p.tile(.4*G))+' nectar';break;
      case 'steam':msg='First whistle · up to '+delivery(1)+' nectar';break;
      case 'drift':msg='One return · '+tip(G)+' nectar';break;
      case 'static':msg='Full gust · '+amount(4*p.tile(.5*G))+' nectar';break;
      case 'mosaic':msg='One other color · '+tip(.35*G)+' extra nectar';break;
      case 'throw':msg=amount(A)+' × (3 × '+level+') = '+amount(A*3*level)+' damage';break;
      case 'fuse':msg='One explosion · '+amount(2*A+Math.min(20,10+E/10))+' damage';break;
      case 'pincer':msg='Three paired swings · '+amount(3*A)+' from Mantis plus three ally hits';break;
      case 'quill':msg=amount(.8*A)+' damage per enemy';break;
      case 'sting':msg=amount(1.5*A)+' damage per charged hit';break;
      case 'surf':msg=amount(A)+' damage first, then '+amount(.5*A)+' per bounce';break;
      case 'acorn':case 'burrow':case 'riposte':case 'pact':msg='Double hit · '+amount(2*A)+' damage';break;
      case 'skewer':case 'mitt':case 'butter':msg=amount(A)+' damage per target';break;
    }
    return msg?`<span class="id-result">${b.name} · Lv. ${level} · ${msg}</span>`:'';
  }
  let view = Object.hasOwn(tabs,query.get('tab')) ? query.get('tab') : 'bees';
  let stage = noob[Number(query.get('stage'))] ? Number(query.get('stage')) : 0;
  if (/^noob(?:[ -]?bee)?$/i.test(query.get('bee'))) view = 'noob';
  let flat = false, asc = query.get('asc')==='1', focusBee, list = bees, size = 25;
  main.innerHTML = `<div class="ideas">
    <div class="id-hero">
      <div><span class="id-kicker">Concept gallery</span><h1>Bee ideas</h1>
      <p>Try a level, compare ability formulas and see what each bee learns when it ascends.</p>
      <strong>Design ideas only. Your in-game hive stays the same.</strong></div>
      <div class="id-flight" role="img" aria-label="Toast, Special Noob and Quilt Bee">${['toast','noob5','quilt'].map(id=>ideaBeeArt(id)).join('')}</div>
    </div>
    <div class="id-tabs" role="group" aria-label="Explore ideas">${Object.entries(tabs).map(([key,title]) =>
      `<button data-idea-tab="${key}">${title}${tabCounts[key]?` <span>${tabCounts[key]}</span>`:''}</button>`).join('')}</div>
    <div class="id-levels">${settings()}${guide()}</div>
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
  const search = find('[data-section=bees] input'), role = find('#id-role'), tier = find('#id-tier');
  const art = (b, decal, upgraded=asc) => `<span class="id-art ${decal?'id-flat':''}" role="img" aria-label="${esc(decal?b.name+' face decal':b.look)}">${ideaBeeArt(b.id,decal,upgraded)}</span>`;
  const badge = b => `<span class="id-rarity" data-rarity="${b.rarity}">${b.rarity}</span>`;
  const beeButton = b => `<button class="id-chip" data-concept="${b.id}">${ideaBeeArt(b.id,true)}${b.name.slice(0,-4)}</button>`;
  function updateAddress() {
    const params = new URLSearchParams();
    if (view!=='bees') params.set('tab',view);
    if (view==='noob') params.set('stage',stage);
    if (asc) params.set('asc','1');
    if (focusBee) params.set('bee',focusBee.id);
    if (setup.level!==1) params.set('level',setup.level);
    if (setup.training>=0) params.set('picks',setup.training);
    if (setup.rank) params.set('rank','1');
    if (setup.match) params.set('match','1');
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
      ${unlock?tokenExample(unlock,b):''}
      ${unlock?`<small>${tokens[unlock].activity} · ${tokens[unlock].chance}% chance · ${timers(tokens[unlock])[0]}s between attempts · ${timers(tokens[unlock])[1]}s cooldown</small>`:''}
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
          ${asc?'':`${b.role==='Gatherer'?`<span class="id-rate">${fmtRate(gatherRate(b))} nectar/s · Lv. ${setup.level}</span>`:''}
          <span class="id-drops">${b.drops.map(id=>`<span>${ideaTokenIcon(id)}${tokens[id].name}</span>`).join('')||'<span>No base tokens</span>'}
            ${b.passive?`<span class="id-passive-label">Passive · ${b.passive[0]}</span>`:''}</span>`}
          ${ascSummary(b)}
        </span>
      </button>`).join('') || '<p class="id-empty">No bees match. Try a different name or clear the filters.</p>';
  }

  function statBlock(b) {
    const {G,gs,C:c,cs,speed,E:energy,A:atk,time:hit}=statsAt(b);
    const g=fmtRate(G);
    const stats = [['Gather',g+' / '+gs+'s'],['Convert',c+' / '+cs+'s'],['Flight speed',speed],['Energy',energy],['Attack',atk],['Hit interval',hit+'s']];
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
          <small>Level ${setup.level} · Colorless · Support</small>${statBlock(b)}
        </div>
      </div>
      ${rankLine(b)}
      ${stage>=2?ascPanel(luckyMistake):'<p class="id-unlock">From Rare onward, Ascended Noob learns Lucky Mistake. Rarity and Ascension progress separately.</p>'}
      <div class="id-intro"><h2>${learned.length?'Learns '+learned.map(id=>tokens[id].name).join(' · '):stage?'Learns a second bounce':'Just a smile'}</h2>
        <p>${stage?b.drops.length+' tokens available at this stage.':'No abilities yet. Watch it carry home its first bit of nectar.'}</p></div>
      <div class="id-pairs">${b.drops.map(id=>tokenBlock(id,false,stage)).join('')}</div>`;
  }
  function mountField() {
    const upgrades={flame:'marigold',cut:'sickle',prism:'mosaic'};
    let origin=12, kind='bomb';
    const field=find('.id-field');
    field.innerHTML=`
      <div class="id-bed" role="group" aria-label="Choose the center flower">
        ${Array.from({length:25},(_,i)=>`<button data-tile="${i}"></button>`).join('')}
      </div>
      <div><h2>Try a harvest</h2>
        <p>Pick a token and its bee. Tap a flower to aim it, then change the bee’s level above.</p>
        <div class="id-presets" role="group" aria-label="Harvest pattern">${Object.keys(patterns).map(id=>`<button data-pattern="${id}">${ideaTokenIcon(id)}${tokens[id].name}</button>`).join('')}</div>
        <label>Cast by <select data-caster></select></label>
        <label hidden>Burn time <input type="range" min="1" max="6" value="6" aria-label="Burn seconds"><b></b></label>
        <button data-field-asc aria-pressed="false" hidden></button>
        <output role="status"></output><p class="id-effect"></p>
        <small></small>
        <div class="id-carriers"></div>
      </div>`;
    const burn=field.querySelector('input');
    const caster=field.querySelector('select');
    const enhance=field.querySelector('[data-field-asc]');
    const flowers=field.querySelectorAll('[data-tile]');
    const patternButtons=field.querySelectorAll('[data-pattern]');
    function paint() {
      const owner=getBee(caster.value)||noob.find(b=>b.id===caster.value);
      const p=statsAt(owner);
      const wasFull=burn.value===burn.max;
      burn.max=p.ticks;
      if(wasFull) burn.value=p.ticks;
      enhance.hidden=upgrades[kind]!==owner.id;
      enhance.textContent=enhance.hidden?'':'✦ Ascended '+owner.name+' · '+owner.ascName;
      const upgraded=!enhance.hidden && enhance.getAttribute('aria-pressed')==='true';
      const {tiles,total,touched}=fieldCast(kind,p,origin,+burn.value,upgraded);
      flowers.forEach((tile,i)=>{
        const {value,extra}=tiles[i];
        tile.classList.toggle('id-extra',extra);
        tile.setAttribute('aria-pressed',String(i===origin));
        tile.setAttribute('aria-label','Row '+(Math.floor(i/5)+1)+', column '+(i%5+1)+', '+fmtRate(value)+' nectar');
        tile.classList.toggle('id-picked',!!value);
        tile.textContent=value?fmtRate(value):'✿';
      });
      patternButtons.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.pattern===kind)));
      burn.parentElement.hidden=kind!=='flame';
      burn.nextElementSibling.textContent=burn.value+'s';
      field.querySelector('output').textContent=total+' nectar from '+touched+(touched===1?' flower':' flowers');
      field.querySelector('.id-effect').textContent=tokens[kind].effect+(upgraded?' '+owner.ascended:'');
      field.querySelector('small').textContent='Gather '+fmtRate(p.G)+' · Attack '+p.A+(setup.match?' · +'+p.affinity+'% matching':'')+(p.extraGather?' · Rank 1 adds 15% of Gather once per flower':'')+'. Full flowers and free space. Totals use unrounded tiles.'+(upgraded?' Purple shows the Ascended extension.':'');
      field.querySelector('.id-carriers').innerHTML=carrierButtons(kind);
    }
    function choose(id) {
      kind=id;
      const eligible=carriers(id).concat(noob.filter(b=>b.drops.includes(id)));
      caster.innerHTML=eligible.map(b=>`<option value="${b.id}">${b.name} · ${b.rarity}</option>`).join('');
      caster.value=patterns[id];
      enhance.setAttribute('aria-pressed','false');
      burn.value=burn.max;
      paint();
    }
    flowers.forEach((btn,i)=>btn.onclick=()=>{origin=i;paint()});
    enhance.onclick=()=>{
      enhance.setAttribute('aria-pressed',String(enhance.getAttribute('aria-pressed')!=='true'));
      paint();
    };
    caster.onchange=()=>{enhance.setAttribute('aria-pressed','false');paint()};
    patternButtons.forEach(btn=>btn.onclick=()=>choose(btn.dataset.pattern));
    burn.oninput=paint;
    refreshField=paint;
    choose(kind);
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
        <small>Ordinary gathers only. A partial flower supplies the same fraction of a gather as the fraction of the requested drain available. Level changes the payout. Matching color applies once. Excludes abilities, rest, bag limits and hive conversion.</small>
      </div>`;
    mountField();
    const choices=pane.querySelectorAll('[data-left]');
    const travel=find('#id-travel');
    function calculate() {
      const supply=Number(pane.querySelector('[data-left][aria-pressed=true]').dataset.left)||Infinity;
      const distance=travel.checked?8:0;
      const order=gatherers.map(b=>{
        const {gather,drain,gs:seconds,speed}=statsAt(b);
        const load=gather*Math.min(1,supply/drain);
        const rate=load/(seconds+distance/speed);
        return {b,load:fmtRate(load),rate};
      }).sort((a,b)=>b.rate-a.rate);
      const first=order[0];
      find('.id-winner').textContent=first.b.name+' leads at '+fmtRate(first.rate)+' nectar per second.';
      find('.id-yields').innerHTML=order.map(({b,load,rate})=>`
        <button class="id-yield" data-concept="${b.id}" aria-haspopup="dialog">
          ${ideaBeeArt(b.id,true)}
          <span class="id-yield-name">${b.name}<small>${b.rarity} · ${b.color}</small></span>
          <span class="id-yield-load">${load} / ${b.stats[1]}s<small>${distance?'+'+(distance/statsAt(b).speed).toFixed(2)+'s flight':'per gather'}</small></span>
          <meter min="0" max="${first.rate}" value="${rate}" aria-label="Relative gathering speed"></meter>
          <span class="id-yield-result">${fmtRate(rate)}<small>nectar/s</small></span>
        </button>`).join('');
    }
    for (const choice of choices) choice.onclick=()=>{
      for (const el of choices) el.setAttribute('aria-pressed',String(choice===el));
      calculate();
    };
    refreshGather=calculate;
    travel.onchange=calculate;
    calculate();
  }
  function tokenBlock(id, showBees=false, partnerStage=-1) {
    const owner=partnerStage>=0?noob[partnerStage]:showBees?(getBee(patterns[id])||carriers(id)[0]||noob.find(b=>b.drops.includes(id))):focusBee;
    const t = tokens[id];
    const ascOnly=carriers(id).some(b=>b.ascDrops.includes(id));
    const activity = t.activity==='Both'?'Gather + combat':t.activity;
    return `<div class="id-token">
      <div>${ideaTokenIcon(id)}<div><h3>${t.name}</h3><span>${ascOnly?'Ascended only · ':''}${activity} · ${t.chance===100/3?'1 in 3':t.chance+'%'} chance</span></div></div>
      <p>${t.effect}${id==='tumble' && partnerStage>=4?' At Legendary and Special, a full three-flower tip takes 40% of Gather from each side of the last flower.':''}</p>
      ${tokenExample(id,owner)}
      <small>Try every ${timers(t)[0]}s at most · ${timers(t)[1]}s cooldown</small>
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
    refreshTokens=listTokens;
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
      const damage = ((size-n)*statsAt(getBee('match')).A+n*statsAt(getBee('whistle')).A)*(1+bonus/100);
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
        <small data-comparison-note></small>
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
    renderHiveComparison();
  }
  function exampleFor(b) {
    if(b.id==='mason') return `<details class="id-rules id-example" open><summary>Try Wax Brick</summary>
      <label>Bag contents<input data-bag type="number" value="1000" step="1" min="0" max="99999999"></label>
      <label>Full gathers in a row<input data-streak type="range" min="0" max="4" value="2"><b></b></label>
      <output></output><small>Take the smaller of 25% of carried nectar and Convert × (1 + 25% per full gather${setup.rank?' + 50% for Rank 1':''}). Round once for the hive transfer.</small>
    </details>`;
    if(b.id==='thimble') return `<details class="id-rules id-example"><summary>Try Thimble’s hive loads</summary>
      <label>Sleeping teammates<input data-sleep type="range" min="0" max="34" value="2"><b></b></label>
      <label>Boost stacks<input data-stacks type="range" min="0" max="5" value="1"><b></b></label>
      <output></output><small>Level ${setup.level}, every 4.4 seconds. Multiply Convert by 1.30 per sleeper and the boost per stack. A primed Rank 1 delivery adds half the unboosted Convert once. Real loads stop at the nectar left in the bag. No formation bonus here.</small>
    </details>`;
    if(b.id==='match') return `<details class="id-rules id-example"><summary>Try Short Fuse damage and stun</summary>
      <label>Bee damage<input data-damage type="number" step="0.01" min="0" max="99999" value="${statsAt(b).A}"></label>
      <label>Max energy<input data-energy type="number" step="1" min="0" max="99999" value="${statsAt(b).E}"></label>
      <output></output><small>The energy term caps at 20. Stun uses full hundreds of damage after mitigation. This example assumes no resistance.</small>
    </details>`;
    return '';
  }
  function calculateExample() {
    const example=find('.id-example');
    if(!example) return;
    const output=example.querySelector('output');
    const p=statsAt(focusBee);
    if(focusBee.id==='mason'){
      const bag=find('[data-bag]'), streak=find('[data-streak]');
      streak.nextElementSibling.textContent=streak.value;
      if(!bag.value||!bag.validity.valid){output.textContent='Enter a whole amount from 0 to 99,999,999.';return;}
      const amount=p.brick(+bag.value,+streak.value);
      output.textContent='Brick · '+amount+' nectar at level '+p.level+'. Bag after dispatch · '+(+bag.value-amount)+'.';
    }else if(focusBee.id==='thimble'){
      const read=selector=>{
        const el=find(selector);
        el.nextElementSibling.textContent=el.value;
        return Number(el.value);
      };
      const sleepers=read('[data-sleep]'), stacks=read('[data-stacks]');
      const factor=1.3**sleepers;
      const load=boost=>Math.round(p.C*factor*boost**stacks+p.extraLoad).toLocaleString('en-US');
      output.textContent='Normal · '+load(1.10)+' nectar per trip. Ascended · '+load(1.12)+' nectar and +'+sleepers+'% bee speed. Sleeping bees alone give ×'+factor.toFixed(2)+'.';
    }else{
      const fields=[find('[data-damage]'),find('[data-energy]')];
      if(fields.some(input=>!input.value || !input.validity.valid)){
        output.textContent='Enter a damage value to two decimals and whole energy between 0 and 99,999.';
        return;
      }
      const [attack,energy]=fields.map(el=>el.valueAsNumber);
      const damage=fmtRate(2*attack+Math.min(20,10+energy/10));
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
        ${settings()}
        <div class="id-compare" data-upgraded="${asc}">
          <p class="id-use">${b.use}</p>
          ${ascPanel(b)}
        </div>
        ${replacements[b.id]?`<p class="id-source"><b>Possible rework of ${replacements[b.id][0]}.</b> ${replacements[b.id][1]}</p>`:''}
        <h3>Level ${setup.level} stats</h3>
        ${statBlock(b)}
        <p class="id-rate">Ordinary gather · ${fmtRate(gatherRate(b))} nectar/s${setup.match?' with +'+statsAt(b).affinity+'% matching':''} before travel and rest.</p>
        ${rankLine(b)}
        ${exampleFor(b)}
        ${guide()}
        ${b.passive?`<div class="id-passive"><h3>Passive · ${b.passive[0]}</h3><p>${b.passive[1]}</p>
          ${b.phases?`<div class="id-phases"><b>Phase</b><b>Courier</b><b>Shared</b>${b.phases.map(row=>row.map(x=>`<span>${x}</span>`).join('')).join('')}</div>
            <small>Shared values need Ascension. Proposed cycle of 9–12 minutes of daylight and 3–6 minutes of night. Morning, midday and evening divide the daylight.</small>`:''}</div>`:''}
        <h3>${b.drops.length>1?'Base tokens · '+b.drops.length:'Base tokens'}</h3>
        ${b.drops.length?b.drops.map(id=>tokenBlock(id)).join(''):'<p>No base token drops. See the proposed Rank 1 requirement above.</p>'}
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
  root.addEventListener('change',event=>{
    const control=event.target;
    const field=control.dataset.build;
    if(!field) return;
    if(field==='match') setup.match=control.checked;
    if(field==='rank') setup.rank=control.value==='1';
    if(field==='training') setup.training=Number(control.value);
    if(field==='level'){
      setup.level=Number(control.value);
      if(setup.level<5)setup.rank=false;
      const n=levelChoices(setup.level);
      setup.training=n?Math.min(n,setup.training):-1;
    }
    find('.id-levels .id-build').outerHTML=settings();
    showGallery();
    if(find('.id-lesson')) showStage();
    refreshField?.();
    refreshGather?.();
    refreshTokens?.();
    if(find('#id-mono')) renderHiveComparison();
    const inSheet=dialog.open;
    if(inSheet){
      const position=dialog.scrollTop;
      const old={flat,asc}, expanded=find('.id-example')?.open;
      const values=[...dialog.querySelectorAll('[data-bag],[data-streak],[data-sleep],[data-stacks]')].map(el=>el.value);
      flat=find('[data-decal]').getAttribute('aria-pressed')==='true';
      asc=find('[data-asc]').getAttribute('aria-pressed')==='true';
      showBee(focusBee);
      ({flat,asc}=old);
      if(find('.id-example')){
        find('.id-example').open=expanded;
        dialog.querySelectorAll('[data-bag],[data-streak],[data-sleep],[data-stacks]').forEach((el,i)=>el.value=values[i]);
        calculateExample();
      }
      dialog.scrollTop=position;
    }
    const scope=inSheet?dialog:find('.id-levels');
    scope.querySelector('[data-build="'+field+'"]').focus({preventScroll:true});
    updateAddress();
  });
  function renderHiveComparison(){
    compare();
    const note=find('.id-demo [data-comparison-note]');
    if(note)note.textContent='One hit per bee. Each fighter hits for '+statsAt(getBee('match')).A+' like Match and each Support for '+statsAt(getBee('whistle')).A+' like Whistle. Only the Support tag applies. This example leaves out attack speed, other tags, tokens and formations.';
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
