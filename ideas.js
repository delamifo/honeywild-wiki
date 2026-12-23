// The Ideas page is deliberately separate from the wiki's playable roster.
function mountIdeas(main) {
  const {harvestIdeas,bees, tokens, recipes, tags, noob, luckyMistake, replacements} = beeIdeas;
  const getBee = id => bees.find(b => b.id === (id==='guard'?'buckler':id));
  // Adapt the wiki catalog in memory. Keep the playable recipes and member records untouched.
  const byName = new Map([...bees,noob[0]].map(b=>[b.name.slice(0,-4),b]));
  const oldSlots={BasicBee:'Noob',RoseBee:'Fencer',PetalBee:'Poppy',MagnetBee:'Beacon',
    ClockBee:'Courier',SolarBee:'Orchid',NeonBee:'Zipper',EpicBee1:'Demon',EpicBee2:'Nimbus',
    EpicBee3:'Mosaic',MusicBee:'Siren'};
  const formerName=id=>HIVE_SYNERGIES.bees[id].name.replace(/ Bee$/,'');
  const shapeName=shape=>({Line3:'Line of 3',Line4:'Line of 4',Line5:'Line of 5'})[shape]||shape;
  const fresh=recipes.map(([title,shape,...parts])=>({title,shape:shape==='Line'?'Line3':shape,
    members:parts.slice(0,3),effect:parts[3],type:'New ideas',changes:[]}));
  function adaptRecipe(e){
    const changes=[];
    let basics=e.Bees?.includes('NoobBee')?1:0;
    const members=(e.Bees||[]).map(id=>{
      const old=formerName(id);
      const next=id==='BasicBee'?['Noob','Button','Whistle'][basics++] : oldSlots[id]||old;
      if(next!==old) changes.push(old+' → '+next);
      return next;
    });
    // Member bonuses come from the source prose. Only names in the effect change, never field names.
    function translate(line=''){
      return line.replace(/Epic Bee III|Epic Bee II|Epic Bee I|\b(?:Clock|Music|Magnet|Solar|Neon|Basic|Petal|Rose)(?! Field)\b/g,
        name=>oldSlots[Object.keys(oldSlots).find(id=>formerName(id)===name)]||name)
        .replace(/; /g,' · ').replace(/: /g,' ').replace('a Bomb token','a Nectar Bomb token');
    }
    const effect=translate(e.Description);
    const original=e.Recipe;
    const extra=[e.Requirement!=='None'?translate(e.Requirement).split(' · Bellkeeper uses')[0]:'',translate(e.Trigger),
      e.MaxCopies>1?'Up to '+e.MaxCopies+' formations':''].filter(Boolean).join(' · ');
    return {source:e.Id,title:e.Title,shape:e.Shape,members,effect,extra,original,
      changes:[...new Set(changes)],type:changes.length?'Retooled':'Carried over'};
  }
  const heritage=SYNERGIES.filter(e=>e.Shape!=='Task').map(adaptRecipe);
  const allRecipes=[...fresh,...heritage];
  const partnerRecipes=allRecipes.filter(r=>r.members.includes('Noob'));
  const groups=noob.map((b,i)=>{
    const entries=partnerRecipes.filter(r=>beeIdeas.noobUnlocks[b.rarity].includes(r.source||r.title));
    for(const r of entries) r.noobStage=i;
    return entries;
  });
  const related = (b,pool=fresh) => pool.filter(r=>r.members.includes(b.name.slice(0,-4)));
  const rosterOptions=()=>[...byName].sort(([a],[b])=>a.localeCompare(b)).map(([name,b])=>`<option value="${b.id}">${name} Bee</option>`).join('');
  const dropsFor = b => b.drops.concat(b.ascDrops);
  const carriers = id => bees.filter(b => dropsFor(b).includes(id));
  const options = field => [...new Set(bees.map(b => b[field]))].map(x => `<option>${x}</option>`).join('');
  const query = new URLSearchParams(location.hash.split('?')[1]);
  const trials={};
  let chosen=Object.hasOwn(harvestIdeas,query.get('token'))?query.get('token'):'moonmoth';
  const proposalFor=b=>Object.keys(harvestIdeas).find(id=>harvestIdeas[id].owner===b.id);
  const tabs = {bees:'Bees',gather:'Gathering',tokens:'Tokens',harvest:'Harvest ideas',hive:'Hive synergies',noob:'Noob Bee',index:'Index preview'};
  const gatherers = bees.filter(b=>b.role==='Gatherer');
  const tabCounts = {bees:bees.length+1,gather:gatherers.length,tokens:Object.keys(tokens).length,harvest:Object.keys(harvestIdeas).length};
  const {projection,levelChoices,patterns,fieldCast}=beeIdeas;
  const level=Math.min(6,Math.max(1,Math.trunc(Number(query.get('level')))||1));
  const setup={level,training:query.has('picks')?Math.max(-1,Math.min(levelChoices(level),Math.trunc(+query.get('picks'))||0)):-1,
    rank:level>=5 && query.get('rank')==='1',match:query.get('match')==='1'};
  const statsAt=b=>projection(b,setup);
  const gatherRate = b => statsAt(b).gather/b.stats[1];
  const fmtRate = n => Number((n+1e-10).toFixed(2));
  const timers=(t,bee)=>beeIdeas.durations(t,setup,bee);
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
      <p><b>Noob Bee</b> grows through its own ranks. Choose a rank on the Noob tab or select a Noob caster in the harvest preview. Ordinary bee levels, training picks and Rank 1 combos apply only to other bees.</p>
      <p><b>Level</b> multiplies base Gather, Convert, Attack and flight speed by 1 + 10% × (level − 1). Max energy grows by one per level. Work times stay fixed. Gather means a full harvest from one flower. Convert means one load at the hive. Attack means one ordinary hit before criticals or resistance.</p>
      <p><b>Level choices</b> unlock at 2, 3, 4 and 6. Each adds 5% personal gathering or 1% ability rate. Rate divides both the attempt interval and cooldown. This proposal also lets personal Gather choices strengthen harvest abilities.</p>
      <p><b>Rank 1</b> needs level 5 and 25 pickups from that species. It grants one permanent ability. For tokenless concepts, count Mason’s full deliveries or Pebble’s landed hits instead. The extra combo here is a proposal. Collect that bee’s rank token. Support acts immediately. Other roles hold one use for 30 seconds. A second pickup refreshes the timer. Each example assumes a fresh charge.</p>
      <p><b>Matching flowers</b> model a field of the bee’s preferred color, white for colorless bees. Apply the rarity bonus once to the harvest after calculating the pattern. Regular through Legendary gain 10% through 50% in steps of 10. Mythic is modeled at 60%. Special Noob keeps the Mythic 60%. The two other Specials use a provisional 10%.</p>
      <p>Calculations assume full flowers and bag space unless specified. Drain, instant conversion and Honey earned are separate. Each preview excludes equipment, mutations, formations and extra buffs. Values display up to two decimals. Whole hive transfers round once and stop at the nectar in the bag.</p>
    </details>`;
  }
  function rankLine(b) {
    if(b.fixed||b.partnerRank) return '';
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
      const cast=fieldCast(id,p,id==='skipcoal'||id==='bean'?10:12);
      msg=amount(cast.total)+' nectar across '+cast.touched+' full flowers'+(id==='flame'?' in '+p.ticks+'s':'')+charge;
    } else switch(id) {
      case 'brick':msg='Cap after 0–4 full gathers · '+delivery(1)+'–'+delivery(2)+' before the bag limit';break;
      case 'tumble':msg='Three-flower tip · '+amount(3*p.tile(.8*G))+(noob.indexOf(b)>=4?' + '+amount(.8*p.gather)+' on the bounce':'')+' nectar';break;
      case 'kite':msg=(6+Math.floor(level/3))+' flowers × '+tip(.7*G)+' nectar each';break;
      case 'thermos':msg='Full square · '+amount(9*p.tile(.6*C/9))+' nectar';break;
      case 'bellflower':msg='All three rings · '+amount(p.tile(G)+8*p.tile(.4*G)+16*p.tile(.2*G))+' nectar';break;
      case 'embrace':msg=(12+2*level)+'s of Sweet Embrace';break;
      case 'dash':msg='Full lane · '+amount(6*p.tile(.65*G))+' nectar';break;
      case 'downpour':msg='Three beats over nine flowers · '+amount(9*p.tile(.90*G))+' nectar';break;
      case 'citrus':msg=(10+10*level)+' damage';break;
      case 'zest':msg=tip(.8*G)+' nectar per flower · '+amount(2*A)+' damage';break;
      case 'boulder':msg='After five flowers · '+amount(4*A)+' damage';break;
      case 'oyster':msg='Both halves · '+amount(6*p.tile(1.25*G))+' nectar';break;
      case 'crescent':msg=tip(.9*G)+' nectar per flower · '+amount(1.8*A)+' damage';break;
      case 'moonbeam':msg='Eight fresh tiles · '+amount(8*p.tile(.85*G))+' nectar';break;
      case 'shard':msg='Full path · '+amount(6*p.tile(.75*G))+' nectar';break;
      case 'hex':msg='Press limit · '+delivery(1.5)+' alone, '+delivery(2.4)+' with six neighbors';break;
      case 'crimson':msg='Red center · '+tip(3*(.75*G+A))+' nectar';break;
      case 'breaker':msg='Full wave · '+amount(15*p.tile(.6*G))+' nectar';break;
      case 'foam':msg=tip(1.2*G)+' nectar per bubble';break;
      case 'ebb':msg='Return path · '+tip(.6*G)+' per distinct flower';break;
      case 'wishstar':msg=amount(2.5*A)+' damage per mob · '+amount(9*p.tile(.9*G))+' nectar in a full square';break;
      case 'orbit':msg=amount(1.6*A)+' damage or '+tip(1.1*G)+' nectar per star';break;
      case 'twinkle':msg='Five points · '+amount(5*p.tile(.9*G))+' nectar';break;
      case 'wind':msg='Cool by '+(10+level)+' degrees';break;
      case 'lightning':msg=(7+level)+' targets · '+tip(.25*G)+' per flower or '+tip(.375*G)+' on blue';break;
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
    const progress=b.partnerRank?b.rarity+' rank':'Lv. '+level;
    return msg?`<span class="id-result">${b.name} · ${progress} · ${msg}</span>`:'';
  }
  let view = Object.hasOwn(tabs,query.get('tab')) ? query.get('tab') : 'bees';
  // Old shared URLs used stage 5 for Special. New links use rarity names.
  const legacyStage=Number(query.get('stage'));
  let stage=query.has('rarity')?noob.findIndex(b=>b.rarity.toLowerCase()===query.get('rarity').toLowerCase()):
    legacyStage===5?noob.length-1:legacyStage;
  if(!noob[stage])stage=0;
  if (/^noob(?:[ -]?bee)?$/i.test(query.get('bee'))) view = 'noob';
  let flat = false, asc = query.get('asc')==='1', focusBee, list = bees, size = 25;
  let returning=query.get('returning')==='1';
  main.innerHTML = `<div class="ideas">
    <div class="id-hero">
      <div><span class="id-kicker">Concept gallery</span><h1>Bee ideas</h1>
      <p>Meet 21 returning bees, try their tokens and plan a hive around your favorites.</p>
      <strong>Design ideas only. Your in-game hive stays the same.</strong></div>
      <div class="id-flight" role="img" aria-label="Tsunami, Special Noob and Shadow Bee">${['tsunami','noob5','shadow'].map(id=>ideaBeeArt(id)).join('')}</div>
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
      <div class="id-count id-return"><span role="status"></span><button data-reset hidden>Clear filters</button><button data-returning aria-pressed="${returning}">Returning bees · 21</button></div>
      <div class="id-grid"></div>
    </div>
    <div data-section="gather" hidden></div>
    <div data-section="tokens" hidden></div>
    <div data-section="harvest" hidden></div>
    <div data-section="hive" hidden></div>
    <div data-section="noob" hidden></div>
    <div data-section="index" hidden></div>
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
    if (view==='bees'&&returning) params.set('returning','1');
    if (view==='harvest') params.set('token',chosen);
    if (view==='index'&&find('[data-sample]')) params.set('sample',find('[data-sample]').value);
    if (view==='noob') params.set('rarity',noob[stage].rarity.toLowerCase());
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
      <span class="id-kicker">${b.fixed&&b.id!=='charm'?'Preserved':'Ascended'}${unlock?' · New token':''}</span>
      <h3>${unlock?ideaTokenIcon(unlock):''}${b.ascName}</h3>
      <p>${unlock?tokens[unlock].effect:b.ascended}</p>
      ${b.signature?`<small>${b.signature[0]}% chance · ${fmtRate(b.signature[1]/statsAt(b).rate)}s between attempts · ${fmtRate(b.signature[2]/statsAt(b).rate)}s cooldown</small>`:''}
      ${unlock?tokenExample(unlock,b):''}
      ${unlock?`<small>${tokens[unlock].activity} · ${tokens[unlock].chance}% chance · ${timers(tokens[unlock])[0]}s between attempts · ${timers(tokens[unlock])[1]}s cooldown</small>`:''}
    </div>`;
  }
  function partnerCard(term) {
    if(returning) return '';
    if(role.value && role.value!=='Support') return '';
    const match=noob.findIndex((b,i)=>(!tier.value || b.rarity===tier.value) &&
      ['Noob Bee','NoobBee','Noob-Bee','Support','Colorless','Field Specialist',b.rarity,b.title,
        i>=2?luckyMistake.ascName:'',...b.drops.map(id=>tokens[id].name)]
        .join(' ').toLowerCase().includes(term));
    if(match<0) return '';
    const i=asc && !tier.value && match===0?noob.length-1:match;
    const b=noob[i];
    return `<button class="id-card id-partner" data-stage="${i}" data-color="Colorless">
      <span class="id-stage">${badge(b)}${art(b,flat,asc && i>=2)}</span>
      <span class="id-body"><strong>Noob Bee</strong>
        <span class="id-meta"><b data-role="Support">Support</b> · Field Specialist</span>
        <span class="id-journey">Regular → Special</span>
        <span class="id-lessons">Explore all seven ranks →</span>
        ${asc && i<2?'<span class="id-gift">Lucky Mistake unlocks at Rare.</span>':ascSummary(luckyMistake)}
      </span>
    </button>`;
  }
  function showGallery() {
    const term = search.value.trim().toLowerCase();
    list = bees.filter(b => (!returning||b.returning) && (!role.value || b.role===role.value) && (!tier.value || b.rarity===tier.value) &&
      [b.name,replacements[b.id]?.[0],b.id==='buckler'?'Guard Bee':'',b.role,b.color,b.trait,b.rarity,b.ascName,harvestIdeas[proposalFor(b)]?.name,b.id==='storm'?'Zap':'',b.passive?.[0],...dropsFor(b).map(id=>tokens[id].name),...related(b).map(r=>r.title)]
        .join(' ').toLowerCase().includes(term));
    const partner=partnerCard(term);
    find('.id-count span').textContent = (list.length+Number(!!partner))+' of '+(bees.length+1)+' bees'+(asc?' · Ascended abilities':'');
    find('[data-reset]').hidden = !(term||role.value||tier.value||returning);
    find('[data-returning]').setAttribute('aria-pressed',String(returning));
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
      <div class="id-intro"><h2>Noob Bee · One partner, seven ranks</h2>
      <p>Each rank has its own stats, tricks and hive synergies. Try a rank to see the next task and a suggested ingredient. Normal bee levels and training picks have no effect here.</p></div>
      <div class="id-path" role="group" aria-label="Noob Bee rank">${noob.map((b,i)=>`<button data-stage="${i}">${ideaBeeArt(b.id,true)}${badge(b)}<span>+${groups[i].length} recipes</span></button>`).join('')}</div>
      <div class="id-lesson"></div>
      <details class="id-rules"><summary>What if I already have a Rare Noob Bee?</summary>
        <p>One existing Rare Noob can join at the Rare rank with earlier milestones credited. Preserve its saved experience, bond, choices and Ascension. How to credit earlier training is still open. Other copies stay as they are.</p>
        <p>The partner takes one normal hive slot. Its seven rank previews use the listed stats directly. Rank-up ingredients are suggestions. Costs and any growth between ranks are still open. Mythic is earned through play. A separate Mythic roll is never required.</p>
        <p>Rare unlocks Rain Check, Drum Circle, Round Trip, Bright Idea, Team Lunch and Warm Up together. Promotion keeps all six. Mythic and Special share the same matching bonus. Your partner stays a Support and Field Specialist.</p>
      </details>`;
    showStage();
  }
  function pathRecipes(){
    const current=noob[stage],next=noob[stage+1];
    const newly=groups[stage];
    const previous=groups.slice(0,stage).flat();
    const available=previous.length+newly.length;
    return `<section class="id-ledger" aria-label="Noob synergy unlocks">
      <div class="id-recipe-title"><h2>${current.rarity} hive synergies</h2>
      <strong>${available} of ${partnerRecipes.length} unlocked</strong></div>
      <p>${newly.length} new at ${current.rarity}${previous.length?' · '+previous.length+' carried forward':''}. You still need the bees, shape and any listed requirements.</p>
      ${next?'':'<strong>Every Noob recipe is unlocked.</strong>'}
      <div class="id-pairs id-new-recipes">${newly.map(formation).join('')}</div>
      ${previous.length?`<details class="id-rules"><summary>Earlier unlocks · ${previous.length}</summary>
        <div class="id-pairs id-kept-recipes">${previous.map(formation).join('')}</div></details>`:''}
      ${next?`<details class="id-rules id-locked"><summary>Still locked · ${partnerRecipes.length-available}</summary>
        ${noob.slice(stage+1).map((b,j)=>`<button data-stage="${stage+1+j}">${badge(b)}<span>${groups[stage+1+j].map(r=>esc(r.title)).join(' · ')}</span></button>`).join('')}</details>`:''}
    </section>`;
  }
  function promotionCard(b) {
    const next=noob[stage+1];
    const target=next||b;
    const [material,task]=target.promotion;
    const images={'Treat':'treat','Sun Seed':'sun-seed','Pollen Puff':'pollenpuff','Pins':'pins','Moon Pebble':'moon-pebble','Melon':'melon'};
    return `<div class="id-promotion">
      <div class="id-ingredient">
        <span>${material.split(' + ').map(key=>`<img src="assets/webp/items/${images[key]}.webp" width="48" height="48" alt="">`).join('')}</span>
        <div><small>Suggested ingredient${material.includes('+')?'s':''}</small><b>${material}</b></div>
      </div>
      <div><h3>${next?'Rank up to '+next.rarity:'Special · Final rank'}</h3>
        <p>${task}</p></div>
      ${next?`<button class="id-next" data-stage="${stage+1}">Preview ${next.rarity} →</button>`:`<button data-stage="0">Back to Regular</button>`}
    </div>`;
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
          <small>Partner rank ${b.partnerRank} of ${noob.length} · Colorless · Support</small>${statBlock(b)}
        </div>
      </div>
      ${promotionCard(b)}
      ${stage>=2?ascPanel(luckyMistake):'<p class="id-unlock">From Rare onward, Ascended Noob learns Lucky Mistake. Partner ranks and Ascension progress separately.</p>'}
      <div class="id-intro"><h2>${learned.length?'Learns '+learned.map(id=>tokens[id].name).join(' · '):stage===5?'Learns to wet the landing':stage?'Learns a second bounce':'Just a smile'}</h2>
        <p>${stage?b.drops.length+' tokens available at this stage.':'No abilities yet. Watch it carry home its first bit of nectar.'}</p></div>
      <div class="id-pairs">${b.drops.map(id=>tokenBlock(id,false,stage)).join('')}</div>
      ${pathRecipes()}`;
  }
  function mountField() {
    const upgrades={flame:'marigold',cut:'sickle',rays:'mosaic',bean:'sprout',skipcoal:'ember'};
    let origin=12, kind='bomb';
    const field=find('.id-field');
    field.innerHTML=`
      <div class="id-bed" role="group" aria-label="Choose the center flower">
        ${Array.from({length:25},(_,i)=>`<button data-tile="${i}"></button>`).join('')}
      </div>
      <div><h2>Try a harvest</h2>
        <p>Pick a token and a bee, then tap a flower to aim. For Noob, choose the rank in the caster menu.</p>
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
      field.querySelector('.id-effect').textContent=(kind==='skipcoal'||kind==='bean'?'Facing right → ':'')+tokens[kind].effect+(upgraded?' '+owner.ascended:'')+(upgraded&&kind==='bean'?' Preview assumes you cut the seed.':'');
      field.querySelector('small').textContent=(owner.partnerRank?'Noob · '+owner.rarity+' rank · ':'')+'Gather '+fmtRate(p.G)+' · Attack '+p.A+(setup.match?' · +'+p.affinity+'% matching':'')+(p.extraGather?' · Rank 1 adds 15% of Gather once per flower':'')+'. Full flowers and free space. Totals use unrounded tiles.'+(upgraded?' Purple shows the Ascended extension.':'');
      field.querySelector('.id-carriers').innerHTML=carrierButtons(kind);
    }
    function choose(id) {
      if(id==='skipcoal'||id==='bean')origin=10;
      else if(kind==='skipcoal'||kind==='bean')origin=12;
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
    const activity = t.activity.replace('Both','Gather + combat');
    return `<div class="id-token">
      <div>${ideaTokenIcon(id)}<div><h3>${t.name}</h3><span>${ascOnly?'Ascended only · ':''}${activity} · ${t.chance===100/3?'1 in 3':fmtRate(t.chance)+'%'} chance</span></div></div>
      <p>${t.effect}${id==='tumble' && partnerStage>=4?' From Legendary onward, a full three-flower tip takes 40% of Gather from each side of the last flower.':''}${id==='tumble' && partnerStage>=5?' Start a full tip in your Nectar Mark to wet the last flower for 8 seconds.':''}</p>
      ${tokenExample(id,owner)}
      <small>Try every ${timers(t,owner)[0]}s at most · ${timers(t,owner)[1]}s cooldown</small>
      ${showBees?`<div class="id-carriers">${carrierButtons(id)}</div>`:''}
    </div>`;
  }
  function carrierButtons(id) {
    const first = noob.findIndex(b=>b.drops.includes(id));
    const partner = first===-1?'':`<button class="id-chip" data-stage="${first}">${ideaBeeArt(noob[first].id,true)}Noob · ${noob[first].rarity}</button>`;
    return carriers(id).map(beeButton).join('')+partner;
  }
  function proposalButton(id) {
    const t=harvestIdeas[id];
    return `<button class="id-try-harvest" data-harvest="${id}">${ideaTokenIcon(id)}<span>${t.name} · Preview idea →</span></button>`;
  }
  function renderHarvest(){
    const pane=find('[data-section="harvest"]');
    const t=harvestIdeas[chosen],b=getBee(t.owner),p=statsAt(b);
    const [interval,cooldown]=timers(t,b);
    const state=trials[chosen]??={};
    const cells=Array.from({length:25},(_,i)=>i);
    const draw=(n,pattern)=>beeIdeas.scatterFlowers(cells,n,pattern);
    const shapes=[[12],[11,12,13],[7,11,12,13,17]];
    const fires=[[],[[0,1400]],[[0,750],[1500,2250]],[[0,1500]]];
    const picks=(key,title,labels)=>`<strong>${title}</strong>
      <div class="id-harvest-picks" role="group" aria-label="${title}">${labels.map((label,i)=>
        `<button data-choice="${key}" data-pick="${i}">${label}</button>`).join('')}</div>`;
    const board=(label,help,buttons)=>`<div class="id-trial-garden">
      <div class="id-trial-bed" role="group" aria-label="${label}">${cells.map(i=>buttons?
        `<button data-cell="${i}"></button>`:'<span aria-hidden="true"></span>').join('')}</div>
      <div class="id-trial-tools">${help}</div></div>`;
    let controls;
    if(chosen==='moonmoth'){
      state.shape??=2;
      state.extra??=draw(3,shapes[state.shape]);
      controls=board('Tool footprint',picks('shape','Tool pattern',['Dot','Row','Cross'])+
        `<small><b class="id-honey-key">✿</b> Tool pattern<br><b class="id-lunar-key">✦</b> Extra flowers</small>
        <button data-action="roll">Swing again</button>`,false);
    }else if(chosen==='jackpot'){
      state.mode=Number(asc);
      controls=picks('mode','Clover Bee',['Normal','✦ Ascended'])+'<div class="id-buff-bar" aria-hidden="true"></div>';
    }else if(chosen==='teatime'){
      state.pots??=draw(3);
      state.collected??=[];
      state.bee??='button';
      state.convert??=0;
      controls=board('Collect three teapots',`<strong>Pick up the teapots</strong>
        <label>Kettle’s Convert<select data-tea-convert>
          <option value="0">Level ${p.level} · ${p.C}</option>
          <optgroup label="Future examples">${[1000,16000,100000,1000000,2000000,3000000,3165623,5000000].map(n=>`<option value="${n}">${n.toLocaleString('en-US')}</option>`).join('')}</optgroup>
        </select></label>
        <label>Compare loads with<select data-recipient>${rosterOptions()}</select></label>
        <button data-action="reset">Scatter again</button>`,true);
    }else if(chosen==='snowball'){
      state.ice??=0;
      state.heat??=0;
      controls=picks('ice','Flowers on the route',['Ordinary','Frozen'])+
        picks('heat','Time in fire',['None','1.4s','2 × 0.75s','1.5s'])+
        '<div class="id-snow-track" aria-hidden="true"></div>';
    }else{
      if(state.last && state.last.level!==p.level)state.last=null;
      state.seeds??=draw(8);
      state.base??=100;
      controls=board('Aim a bomb at any flower',`<strong>Tap to blast a 3 × 3 patch</strong>
        <small><b class="id-honey-key">✦</b> Seeded · <b class="id-lunar-key">✓</b> Used</small>
        <label>Base hit per flower<select data-base>${[0,25,100,250].map(n=>`<option value="${n}">${n||'Empty hit'}</option>`).join('')}</select></label>
        <button data-action="reset">Scatter again</button>`,true);
    }
    pane.innerHTML=`
      <div class="id-harvest-choices" role="group" aria-label="Proposed harvest tokens">${Object.entries(harvestIdeas).map(([id,k])=>
        `<button data-harvest="${id}" aria-pressed="${id===chosen}">${ideaTokenIcon(id)}<span>${k.name}<small>${getBee(k.owner).name}</small></span></button>`).join('')}</div>
      <article class="id-harvest-idea" data-trial="${chosen}">
        <div class="id-harvest-cover">
          <div class="id-harvest-picture">${chosen==='moonmoth'?ideaMoonMothArt():ideaBeeArt(b.id,false,asc)}${ideaTokenIcon(chosen)}</div>
          ${beeButton(b)}
          <small>${b.rarity} · ${b.role}</small>
        </div>
        <div class="id-harvest-content">
          <div class="id-kicker">Proposed · ${t.theme}</div>
          <h2>${t.name}</h2>
          <p>${t.effect}</p>
          <div class="id-harvest-action">
            ${controls}
            <output aria-live="polite"></output>
          </div>
          <p class="id-harvest-tip">${t.tip}</p>
          <small>${t.slot} · ${t.chance}% on gather · ${interval}s between attempts · ${cooldown}s cooldown</small>
        </div>
      </article>
      <details class="id-rules"><summary>How the harvest works</summary>
        <p>${t.detail}</p>
        <p>These are optional trials. The gallery keeps each bee’s original kit. Pick up the first token by hand within 10 seconds. Copies of the same bee share a cooldown. Only one instance of each effect can be active per player.</p>
        <p>Use the strongest timed nectar boost from Lucky Break, Sweet Embrace or Night Mark. Moon Moth applies separately to tools. A seed multiplies just its own flower’s payout. Conversion never receives harvest multipliers.</p>
        <p>Samples assume full flowers, room in the bag and no extra field buffs. Frost’s preview includes your Gather choices, matching flowers and a charged Gatherer’s bonus once per distinct flower. Extra hits cannot roll a new token.</p>
      </details>`;
    const action=pane.querySelector('.id-harvest-action');
    const result=action.querySelector('output');
    const tiles=action.querySelectorAll('.id-trial-bed > *');
    const precise=n=>Number(n.toFixed(3));
    const outcome=options=>beeIdeas.harvestResult(chosen,p,options);
    const show=(headline,detail)=>{result.innerHTML=`<b>${headline}</b><span>${detail}</span>`};
    function paint(i,kind,symbol,label){
      const tile=tiles[i];
      tile.className=kind;
      tile.innerHTML=symbol;
      if(label)tile.setAttribute('aria-label',label+' · row '+(1+Math.floor(i/5))+', column '+(1+i%5));
    }
    function previewCast(){
      for(const btn of action.querySelectorAll('[data-choice]')){
        btn.setAttribute('aria-pressed',String(state[btn.dataset.choice]===Number(btn.dataset.pick)));
      }
      if(chosen==='moonmoth'){
        const pattern=shapes[state.shape];
        const out=outcome({pattern,extra:state.extra});
        for(const i of cells){
          if(pattern.includes(i))paint(i,'is-gold','✿');
          else if(state.extra.includes(i))paint(i,'is-violet','✦');
          else paint(i,'','✿');
        }
        show(`×${out.tool} Tool Nectar for ${out.duration}s`,
          `${pattern.length} + ${state.extra.length} = ${out.flowers} flowers per swing. On equal flowers that’s ${out.equivalent} ordinary flower hits, or ×${fmtRate(out.equivalent/pattern.length)} the original swing.`);
      }else if(chosen==='jackpot'){
        const out=outcome({ascended:asc});
        const regular=outcome({ascended:false});
        const extra=(out.multiplier-1)*100;
        action.querySelector('.id-buff-bar').innerHTML=Array.from({length:16},(_,i)=>
          `<i class="${i<Math.round(16*out.duration/regular.duration)?'is-active':''}"></i>`).join('');
        show(`×${precise(out.multiplier)} nectar for ${precise(out.duration)}s`,
          `+${fmtRate(extra)}% nectar at level ${p.level}. ${asc?
            `The normal +${fmtRate((regular.multiplier-1)*100)}% bonus grows by half. You keep 75% of the ${regular.duration}s window.`:
            'Applies to your tool, your bees and their gathering abilities.'}`);
      }else if(chosen==='teatime'){
        const C=state.convert||p.C;
        const out=beeIdeas.harvestResult(chosen,{...p,C},state);
        const other=noob[0].id===state.bee?noob[0]:getBee(state.bee);
        const recipient=statsAt(other);
        for(const i of cells){
          const pot=state.pots.includes(i),taken=state.collected.includes(i);
          tiles[i].disabled=!pot||taken;
          if(taken)paint(i,'is-gold','✓','Collected');
          else if(pot)paint(i,'is-pot',ideaTokenIcon('teatime'),'Take teapot');
          else paint(i,'','✿','Flower');
        }
        const source=state.convert?`Future example at ${C.toLocaleString('en-US')} Convert. `:'';
        show(out.duration?`+${fmtRate(out.amount)} Additional Convert Amount · ${out.duration}s`:`${out.count} / 3 teapots collected`,
          out.duration?`${source}Kettle goes from ${Math.round(C).toLocaleString('en-US')} to ${out.load(C).toLocaleString('en-US')}. ${other.id==='kettle'?'':`${other.name} goes from ${Math.round(recipient.C)} to ${out.load(recipient.C)}. `}Full loads before other bonuses. Spin times stay the same.`:
          `${source}Collect all three for +${fmtRate(out.bonus)} per bee load. Kettle’s ${p.cs}s spin stays the same.`);
      }else if(chosen==='snowball'){
        const out=outcome({ice:state.ice,fire:fires[state.heat]});
        const track=action.querySelector('.id-snow-track');
        track.innerHTML=Array.from({length:Math.round(out.duration*5)},(_,i)=>
          `<i class="${out.steps[i]?'size-'+Math.round(out.steps[i]*2):'stopped'}"></i>`).join('');
        track.classList.toggle('is-melted',out.melted);
        show(`${out.melted?'Vaporise':'Intact finish'} · ${fmtRate(out.total)} nectar`,
          `Rolled ${out.elapsed}s of ${out.duration}s · ${out.contact}s in fire · ×${fmtRate(out.size)} size. ${fmtRate(out.rolled)} on the path + ${fmtRate(out.finish)} ${out.melted?'in steam. Melted Winter grants +5% Ice Nectar for 10s.':'from eight more flowers.'}`);
      }else{
        const out=outcome({base:state.base,seeds:state.seeds,patch:[]});
        for(const i of cells){
          const hit=state.last?.patch.includes(i);
          if(state.seeds.includes(i))paint(i,'is-gold','✦','Blast seeded flower');
          else if(state.last?.used.includes(i))paint(i,'is-violet','✓','Blast spent flower');
          else paint(i,'','✿','Blast flower');
          tiles[i].classList.toggle('is-hit',!!hit);
        }
        const last=state.last;
        show(`×${precise(out.multiplier)} once · ${state.base} → ${fmtRate(out.perSeed)} nectar`,
          (last?`${fmtRate(last.total)} in the last blast. ${last.used.length} of ${last.patch.length} flowers used a seed. `:'')+
          `${state.seeds.length} seeds left. ${state.base?'Other flowers still give '+state.base+'.':'Empty hits leave seeds in place.'}`);
      }
    }
    const convert=action.querySelector('[data-tea-convert]');
    if(convert){
      convert.value=state.convert;
      convert.onchange=()=>{state.convert=Number(convert.value);previewCast()};
    }
    const receiver=action.querySelector('[data-recipient]');
    if(receiver){
      receiver.value=state.bee;
      receiver.onchange=()=>{state.bee=receiver.value;previewCast()};
    }
    const base=action.querySelector('[data-base]');
    if(base){
      base.value=state.base;
      base.onchange=()=>{state.base=Number(base.value);state.last=null;previewCast()};
    }
    action.onclick=event=>{
      const button=event.target.closest('button');
      if(!button || button.disabled)return;
      const {choice,pick,cell}=button.dataset;
      if(choice)state[choice]=Number(pick);
      if(chosen==='moonmoth'){
        state.extra=draw(3,shapes[state.shape]);
      }else if(chosen==='jackpot'){
        asc=!!state.mode;
        find('[data-asc-toggle]').setAttribute('aria-pressed',String(asc));
        pane.querySelector('.id-harvest-picture').innerHTML=ideaBeeArt(b.id,false,asc)+ideaTokenIcon(chosen);
        showGallery();
        if(find('.id-lesson'))showStage();
        updateAddress();
      }else if(chosen==='teatime'){
        if(cell!==undefined){
          state.collected.push(Number(cell));
        }else{
          state.pots=draw(3);
          state.collected=[];
        }
      }else if(chosen==='wishfan'){
        if(cell!==undefined){
          const center=Number(cell);
          const patch=cells.filter(i=>Math.abs(i%5-center%5)<=1 && Math.abs(Math.floor(i/5)-Math.floor(center/5))<=1);
          const blast=outcome({patch,seeds:state.seeds,base:state.base});
          state.last={...blast,patch,level:p.level};
          state.seeds=blast.remaining;
        }else{
          state.seeds=draw(8);
          state.last=null;
        }
      }
      previewCast();
    };
    previewCast();
  }
  function renderTokens() {
    const pane = find('[data-section="tokens"]');
    pane.innerHTML = `
      <div class="id-intro"><h2>Find a token</h2>
      <p>Try “Toast” to see its whole kit, or “bomb” to find bees that burst a patch of flowers. Select a face to meet a bee.</p>
      <p>${carriers('link').length} bees share Token Link and ${bees.filter(b=>b.drops.some(id=>['red','blue','white','purple'].includes(id))).length} carry a color boost. Any number of species can share a drop.</p></div>
      <details class="id-rules"><summary>How do several drops work on one bee?</summary>
        <p>At night, Night Mark can join the roll. Skip it in daylight. Idle drops use their listed attempt interval while the bee is idle. After a successful gather or basic hit, try the first listed token for that activity if it’s ready. If it’s waiting or misses, try one other ready token. Rotate through the other choices. This lets Poppy keep popping petals even when it also carries Red Boost.</p>
        <p>Each attempt starts that token’s interval. A success starts its cooldown too. Wait for both timers to finish. Each bee rolls separately and can produce one drop per action. Ascended Poppy and Dew can roll three separate pickups of their color boost.</p>
        <p>Drops last 10 seconds unless specified. Pick up Links, Guiding Chain, Last Light, Finish Line, Special Delivery, Patchwork Quilt and Oops! by hand. The pot breaks after 5 seconds even if you leave it. Link can reach up to five other eligible drops at any distance. A linked harvest starts at the original drop.</p>
        <p>Ascended-only tokens join the end of that bee’s list. A free replay, counter or bonus harvest uses the base effect once. It can’t activate another Ascended ability, repeat itself or roll a token. Only the original set of three Poppy or Dew drops counts as a trio.</p>
        <p>Each flower gives only the nectar left in it. Stop at field edges and at a full bag. An extra harvest, instant delivery or bonus hit never rolls another token. A shatter can follow a normal harvest or Lightning but never another shatter.</p>
        <p>Stacks share a timer except for Converting Boost. Other timed effects refresh without adding charges. Each bee keeps its own attack charges. Only the bee that earned a token upgrade changes its own drops. A higher shared cap applies once across the hive. A lost target or expired window spends the drop.</p>
      </details>
      <div class="id-filters">
        <label>${icon('search')}<input type="search" aria-label="Search token names and carriers" placeholder="Find a token or bee" maxlength="70"></label>
        <select aria-label="Filter by activity"><option value="">All activities</option><option>Gather</option><option>Combat</option><option>Idle</option></select>
        <button data-only-upgrades aria-pressed="false">Ascended only</button>
      </div>
      <div class="id-count" role="status"></div>
      <div class="id-find-proposals"></div>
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
        const names=[t.name,id==='lightning'?'Zap':'',...carriers(id).map(b=>b.name)];
        if(noob.some(b=>b.drops.includes(id))) names.push('Noob Bee');
        return (!activity.value||t.activity.replace('Both','Gather + Combat').toLowerCase().includes(activity.value.toLowerCase())) && names.join(' ').toLowerCase().includes(term);
      });
      const ideas=Object.keys(harvestIdeas).filter(id=>{
        const entry=harvestIdeas[id];
        return upgrades.getAttribute('aria-pressed')!=='true'&&(!activity.value||activity.value==='Gather')&&
          [entry.name,getBee(entry.owner).name,entry.theme].join(' ').toLowerCase().includes(term);
      });
      const links=pane.querySelector('.id-find-proposals');
      links.innerHTML=ideas.length?`<small>Harvest ideas</small>${ideas.map(proposalButton).join('')}`:'';
      links.hidden=!ideas.length;
      pane.querySelector('.id-count').textContent=ids.length+' of '+Object.keys(tokens).length+' tokens';
      pane.querySelector('.id-pairs').innerHTML=ids.map(id=>tokenBlock(id,true)).join('') || (ideas.length?'':'<p>No tokens match. Try another bee name or activity.</p>');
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
    const points=HIVE_SYNERGIES.layouts[r.shape];
    // Orient the diagram horizontally so even long straight lines remain legible.
    const diagram=`<svg viewBox="-3 -2.15 6 4.3" aria-hidden="true">${points.map(([x,y])=>`<circle cx="${y}" cy="${x}" r=".37" fill="currentColor"/>`).join('')}</svg>`;
    const lineup = r.members.length?r.members.map(name=>name==='Noob'?
      `<button class="id-chip" data-stage="${r.noobStage}">${ideaBeeArt(noob[r.noobStage].id,true)}Noob</button>`:beeButton(byName.get(name))).join(''):esc(r.original);
    return `<div class="id-formation id-recipe">
      <div class="id-recipe-title"><h3>${esc(r.title)}</h3><small>${diagram}${shapeName(r.shape)}</small></div>
      <div class="id-lineup">${lineup}</div>
      ${r.noobStage!=null?`<div class="id-requires-noob" data-needs="${r.noobStage}">Noob required · ${noob[r.noobStage].rarity}${r.noobStage<noob.length-1?' or higher':''}</div>`:''}
      <p>${esc(r.effect)}</p>
      ${r.extra?`<small class="id-require">${esc(r.extra)}</small>`:''}
      ${r.source?`<div class="id-origin"><span>${esc(r.changes.join(' · ')||r.type)}</span> <a href="#hive-synergies?recipe=${encodeURIComponent(r.source)}">Original recipe ↗</a></div>`:''}
    </div>`;
  }
  function memberships(b) {
    const newOnes=related(b), oldOnes=related(b,heritage);
    return `<h3>Hive synergies · ${newOnes.length+oldOnes.length}</h3>${newOnes.map(formation).join('')}
      ${oldOnes.length?`<details class="id-rules id-legacy"><summary>${oldOnes.length} from the wiki · ${oldOnes.filter(r=>r.changes.length).length} retooled</summary>
        <div>${oldOnes.map(r=>`<button data-open-recipe="${r.source}">${esc(r.title)}${r.noobStage==null?'':' · Noob ≥ '+noob[r.noobStage].rarity} ↗</button>`).join('')}</div>
      </details>`:''}`;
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
  let refreshRecipes;
  function renderHive() {
    const pane=find('[data-section="hive"]');
    const shapes=[...new Set(allRecipes.map(r=>r.shape))];
    pane.innerHTML=`
      <div class="id-intro"><h2>Hive synergies</h2>
      <p>${fresh.length} new formations and ${heritage.length} recipes from the wiki. Choose a bee to see every named slot, or search an old name to find its replacement.</p></div>
      <div class="id-kinds">${['New ideas','Retooled','Carried over','All'].map(type=>`<button data-kind="${type}">${type} <span>${type==='All'?allRecipes.length:allRecipes.filter(r=>r.type===type).length}</span></button>`).join('')}</div>
      <div class="id-filters">
        <label>${icon('search')}<input type="search" aria-label="Search hive synergies" placeholder="Recipe, old bee or bonus" maxlength="70"></label>
        <select aria-label="Required bee" id="id-member"><option value="">Any bee</option>${rosterOptions()}</select>
        <select aria-label="Hive shape" id="id-shape"><option value="">All shapes</option>${shapes.map(s=>`<option value="${s}">${shapeName(s)}</option>`).join('')}</select>
      </div>
      <label class="id-hive-rarity" hidden>Noob rarity
        <select id="id-hive-stage"><option value="">All unlocks</option>${noob.map((b,i)=>`<option value="${i}">${b.rarity}</option>`).join('')}</select>
        <small>Each stage includes all earlier recipes.</small>
      </label>
      <div class="id-count"><span role="status"></span><button data-tags>Tag bonuses ↓</button><button data-clear-recipes>Show all</button></div>
      <details class="id-rules"><summary>How do I place the bees?</summary>
        <p>Use adjacent cells in the pictured shape. Rotate it to fit. Each face takes one cell, including repeated faces. Order is free unless the recipe names a center. Use each bonus once unless it states a higher limit. Meet any Ascension or conversion requirement with the bees in that formation.</p>
        <p>A named Noob slot opens at the rarity on its card. All higher stages qualify. Choose Noob in the bee filter to try a rarity. Button and Whistle cover the extra Basic slots so one starter is enough. Flexible recipes appear under Any bee. Formation bonuses can affect other hive members too. For example, a mark bonus can help Terra even if she sits outside the formation.</p>
        <p>New ideas use the concept roster. Retooled recipes show each substitution. Carried over recipes keep their original species. Open the original recipe to check the current wiki rules.</p>
      </details>
      <details class="id-rules"><summary>When does Noob earn a late-game slot?</summary>
        <p>Put an Uncommon or higher Noob next to Poppy and Pepper. At eight Red Boost stacks, 1,000 base red nectar becomes 2,600 without Red Bed and 2,680 with it. If replacing Noob would add 50 net nectar over the same trip, keeping Noob wins by 30.</p>
        <p>At only two stacks, the formation adds 20 per 1,000 base red nectar. Now that replacement wins by 30. Both examples assume room in the bag and no changes to other bonuses.</p>
      </details>
      <details class="id-rules id-swaps"><summary>Where did the three Epic bees and Music go?</summary>
        <p>These four leave the proposed roster. Guiding Chain moves to Honeycomb. Ember, Candy and Tsunami keep their own slots.</p>
        ${Object.entries(replacements).map(([id,[name,why]])=>`<div><b>${name} →</b> ${beeButton(getBee(id))}<small>${why}</small></div>`).join('')}
      </details>
      <div class="id-pairs id-recipes"></div>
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
    `;
    const field=pane.querySelector('input[type=search]'), shape=find('#id-shape'), member=find('#id-member');
    const buttons=pane.querySelectorAll('[data-kind]');
    const gate=find('#id-hive-stage');
    let kind='New ideas',picked=false;
    function listRecipes(){
      const key=field.value.trim().toLowerCase().replace(/ bee$/, '');
      gate.parentElement.hidden=member.value!=='noob0';
      const matches=allRecipes.filter(r=>(gate.parentElement.hidden||gate.value===''||r.noobStage<=Number(gate.value)) && (kind==='All'||r.type===kind) &&
        (!shape.value||r.shape===shape.value) && (!member.value||r.members.some(n=>byName.get(n).id===member.value)) &&
        [r.title,r.original,r.source,r.effect,r.extra,...r.members.map(m=>m+' Bee'),...r.changes].join(' ').toLowerCase().includes(key));
      buttons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.kind===kind)));
      pane.querySelector('.id-count span').textContent=matches.length+' of '+allRecipes.length+' formations';
      find('.id-recipes').innerHTML=matches.map(formation).join('')||'<p>No matching formations. Try another bee or show all.</p>';
    }
    refreshRecipes=(recipe='')=>{
      kind='All';
      picked=false;
      gate.value=shape.value=member.value='';
      field.value=recipe;
      listRecipes();
    };
    buttons.forEach(button=>button.onclick=()=>{picked=true;kind=button.dataset.kind;listRecipes()});
    field.oninput=member.onchange=shape.onchange=gate.onchange=()=>{if(!picked)kind='All';listRecipes()};
    find('[data-tags]').onclick=()=>find('.id-demo').previousElementSibling.scrollIntoView({block:'start'});
    find('[data-clear-recipes]').onclick=()=>refreshRecipes();
    listRecipes();
    find('#id-mono').onchange = compare;
    renderHiveComparison();
  }
  let updateIndex;
  function renderIndex(){
    const pane=find('[data-section="index"]');
    pane.innerHTML=`
      <div class="id-intro"><h2>Bee Index preview</h2><p>Choose a bee and try an owned count. These sample values stay in the preview.</p></div>
      <div class="id-index-tools">
        <label>Bee<select data-sample>${rosterOptions()}</select></label>
        <label>Owned<input type="number" min="0" max="999" value="1" data-owned></label>
        <label><input data-sample-asc type="checkbox"> Ascended</label>
      </div>
      <div class="id-index-stage"><div class="id-index"></div></div>`;
    const select=find('[data-sample]'),owned=find('[data-owned]'),ascended=find('[data-sample-asc]');
    const sample=query.get('sample');
    select.value=sample==='noob0'?sample:getBee(sample)?.id||'bellkeeper';
    const count=()=>String(Math.min(999,Math.max(0,Math.trunc(Number(owned.value)||0))));
    const ownership=()=>count()==='0'?'Not owned':'Owned x'+count();
    function preview(){
      const b=getBee(select.value)||noob[stage];
      const row=(title,body,icon)=>`<div class="id-ability"><span>${icon}</span><div><b>${esc(title)}</b><p>${esc(body)}</p></div></div>`;
      const kit=b.drops.concat(ascended.checked?b.ascDrops||[]:[]);
      const signature=b.id.startsWith('noob')?(stage>=2?luckyMistake:null):b;
      find('.id-index').innerHTML=`
        <div class="id-index-head">
          <div class="id-index-face" data-tier="${b.rarity}">${ideaBeeArt(b.id,true,ascended.checked)}</div>
          <div><strong>${b.name}</strong>
            <div class="id-index-meta"><b data-ink="${b.color||'Colorless'}">${b.color||'Colorless'}</b> | <b data-ink="${b.rarity}">${b.rarity}</b></div>
            <div class="id-index-owned">${ownership()}</div>
          </div>
        </div>
        <p class="id-index-story">${esc(b.character)}</p>
        ${b.passive?row('Passive · '+b.passive[0],b.passive[1],'✧'):''}
        ${kit.map(id=>row(tokens[id].name,tokens[id].effect,ideaTokenIcon(id))).join('')}
        ${ascended.checked && signature && !b.ascDrops?.length && (!b.fixed||b.id==='charm')?row('Ascended · '+signature.ascName,signature.ascended,'✦'):''}`;
      updateAddress();
    }
    updateIndex=preview;
    select.onchange=ascended.onchange=preview;
    owned.oninput=()=>{find('.id-index-owned').textContent=ownership()};
    owned.onchange=()=>{owned.value=count()};
    preview();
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
    const proposal=proposalFor(b);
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
        ${replacements[b.id]?`<p class="id-source"><b>Replaces ${replacements[b.id][0]}.</b> ${replacements[b.id][1]}</p>`:''}
        ${b.odds?`<p class="id-source">${b.odds}</p>`:''}
        <h3>Level ${setup.level} stats</h3>
        ${statBlock(b)}
        <p class="id-rate">Ordinary gather · ${fmtRate(gatherRate(b))} nectar/s${setup.match?' with +'+statsAt(b).affinity+'% matching':''} before travel and rest.</p>
        ${rankLine(b)}
        ${exampleFor(b)}
        ${guide()}
        ${b.passive?`<div class="id-passive"><h3>Passive · ${b.passive[0]}</h3><p>${b.passive[1]}</p>
          ${b.phases?`<div class="id-phases"><b>Phase</b><b>Courier</b><b>Shared</b>${b.phases.map(row=>row.map(x=>`<span>${x}</span>`).join('')).join('')}</div>
            <small>Shared values need Ascension. Proposed cycle of 9–12 minutes of daylight and 3–6 minutes of night. Morning, midday and evening divide the daylight.</small>`:''}</div>`:''}
        ${b.id==='blizzard'?'<details class="id-rules"><summary>Optional passive idea · Snow Globe</summary><p>Keep Below Zero and the four winter tokens. Once per Snowstorm, a crystal you reach while your bag is full can travel in a snow globe for 8 seconds. Your next tool cut sets it down and bursts it there. It keeps its original size, stays in the same field and cannot be carried twice.</p></details>':''}
        ${proposal?`<div class="id-proposal-link">${proposalButton(proposal)}<small>Proposed harvest token · ${harvestIdeas[proposal].slot}</small></div>`:''}
        <h3>${b.drops.length>1?'Base tokens · '+b.drops.length:'Base tokens'}</h3>
        ${b.drops.length?b.drops.map(id=>tokenBlock(id)).join(''):'<p>No base token drops. See the proposed Rank 1 requirement above.</p>'}
        ${memberships(b)}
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
    find('.id-levels').hidden=key==='index'||key==='noob';
    const section = find('[data-section="'+key+'"]');
    if(key==='index' && updateIndex) updateIndex();
    if(key==='harvest') renderHarvest();
    if (!section.children.length) {
      if (key==='gather') renderGathering();
      if (key==='tokens') renderTokens();
      if (key==='hive') renderHive();
      if (key==='noob') renderNoob();
      if (key==='index') renderIndex();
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
    if(view==='harvest') renderHarvest();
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
    if(data.harvest){
      const inLab=view==='harvest'&&!dialog.open;
      if(dialog.open) dialog.close();
      chosen=data.harvest;
      selectTab('harvest');
      if(!inLab)find('.id-tabs').scrollIntoView({block:'start'});
      find('.id-harvest-choices [aria-pressed=true]').focus({preventScroll:true});
    }
    if ('stage' in data) {
      if(dialog.open) dialog.close();
      stage=Number(data.stage);
      if (view!=='noob') {
        selectTab('noob');
        find('.id-tabs').scrollIntoView({block:'start'});
      }
      showStage();
      if(!btn.closest('.id-path')) find('.id-path').scrollIntoView({block:'start'});
      updateAddress();
    }
    if (data.openRecipe) {
      if(dialog.open) dialog.close();
      selectTab('hive');
      refreshRecipes(data.openRecipe);
      find('.id-tabs').scrollIntoView({block:'start'});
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
    if ('returning' in data) {
      returning=!returning;
      showGallery();
      updateAddress();
    }
    if ('reset' in data) {
      returning=false;
      updateAddress();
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
