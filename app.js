const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths={home:'M3 10 12 3l9 7M5 9v12h5v-7h4v7h5V9',bees:'M12 3 20 7.5v9L12 21 4 16.5v-9Z M8 9h8M8 15h8',fields:'M4 20 19 5M5 15C1 6 11 3 21 3c0 10-3 20-12 16',npcs:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2a8 8 0 0 1 16 0v2',shops:'M3 9h18l-2-6H5ZM5 9v12h14V9M9 21v-7h6v7',items:'m12 3 9 5-9 5-9-5 9-5ZM3 8v9l9 5 9-5V8M12 13v9',mechanics:'M4 4h6v6H4ZM14 14h6v6h-6ZM14 4h6v6h-6ZM4 14h6v6H4Z',search:'M16 16 22 22M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z'};
const icon=(name)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]||paths.items}"/></svg>`;
const categoryName=id=>({tools:'Tools',bags:'Bags'}[id]||CATEGORIES.find(c=>c[0]===id)?.[1]||'Wiki');
const link=id=>{const a=ARTICLES.find(x=>x.id===id)||CATEGORIES.filter(c=>c[0]===id).map(c=>({id:c[0],title:c[1]}))[0];return a?`<a href="#${a.id}">${esc(a.title)}<span aria-hidden="true">↗</span></a>`:''};
const getId=()=>{try{return decodeURIComponent(location.hash.slice(1).split('?')[0]||'home')}catch{return 'not-found'}};
const status=a=>a.verified?'Configuration checked':'Article in progress';
const imageFor=a=>a.image||CATEGORY_ART[a.category];
const number=n=>Number.isFinite(Number(n))?Number(n).toLocaleString('en-US'):'Not specified';
const assetPath=name=>'assets/'+(ASSET_FILES[name]||name);
const SEARCH_INDEX=ARTICLES.map(a=>({article:a,text:[a.title,a.type,a.summary,a.body,...a.sections.flat(),...(a.quests||[]).map(q=>q.title)].join(' ').toLowerCase()}));
$('#brand-name').textContent=WIKI_NAME.toUpperCase();
$('.sidebar-note small').textContent='THE '+WIKI_NAME.toUpperCase()+' WIKI';


$('#navigation').innerHTML=CATEGORIES.map(([id,title])=>`<a href="#${id}" data-category="${id}">${icon(id)}<span>${title}</span></a>`).join('');
const ideasLink = '<a href="#ideas" class="ideas-link" data-category="ideas"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9ZM9 20h6m-4 3h2M9.5 9l2.5 2.5L14.5 9M12 12v5"/></svg><span>IDEAS</span></a>';
$('#navigation [data-category="bees"]').insertAdjacentHTML('afterend', ideasLink);

// Load the concept gallery separately. It must never enter the playable catalog.
// The concept stays separate from the playable Rare article and its stats.
const noobIdeas = 'ideas?tab=noob';
document.addEventListener('DOMContentLoaded',()=>{
  const article = ARTICLES.find(a=>a.category==='bees' && beeDefinition(a)?.Id==='NoobBee');
  if (article) RICH_SEARCH.push({
    id:noobIdeas, article, group:'IDEAS', title:'Noob Bee · Regular to Special',
    summary:'Design proposal · One partner, six stages and Lucky Mistake',
    text:'Help Noob Bee grow through six rarities, from Regular to Special. See how Lucky Mistake changes a spilled honey pot. Explore the Ascended Noob Bee design and its first six lessons. NoobBee'
  });
},{once:true});
let ideasReady;
function openIdeas() {
  document.title = 'Bee ideas · ' + WIKI_NAME + ' Wiki';
  $('#main').innerHTML = '<p role="status">Opening bee ideas…</p>';
  if (!ideasReady) {
    ideasReady = Promise.all(['ideas.css','idea-tokens.js','idea-art.js','idea-data.js','ideas.js'].map(file =>
      new Promise((resolve, reject) => {
        const css = file.endsWith('.css');
        const el = document.createElement(css ? 'link' : 'script');
        const url = file+'?v=scale7';
        if (css) { el.rel = 'stylesheet'; el.href = url; }
        else el.src = url;
        el.onload = resolve;
        el.onerror = reject;
        document.head.append(el);
      })
    ));
  }
  ideasReady.then(() => {
    if (getId() === 'ideas') mountIdeas($('#main'));
  }).catch(error => {
    console.error(error);
    if (getId() === 'ideas') $('#main').innerHTML = '<p role="alert">Bee ideas could not load. Refresh to retry.</p>';
  });
}
$('.search-wrap>span').innerHTML=icon('search');
function cards(articles){return `<div class="cards article-cards">${articles.map(a=>`<a class="card" href="#${a.id}">${a.image?`<div class="card-art"><img src="${assetPath(a.image)}" alt="" loading="lazy" decoding="async">${a.imageNote?`<small class="art-note">${esc(a.imageNote)}</small>`:''}</div>`:`<div class="card-icon">${icon(a.category)}</div>`}<div class="card-copy"><small>${esc(a.type)}</small><h3>${esc(a.title)}</h3><p>${esc(a.summary)}</p><span class="card-end">Read article <span aria-hidden="true">↗</span></span></div></a>`).join('')}</div>`}
function questDialogue(q){const phases=[['Claim','On accepting'],['Progress','While in progress'],['Complete','On completion']];for(const phase of Object.keys(q.dialogue||{}))if(!phases.some(([id])=>id===phase))phases.push([phase,readable(phase)]);return '<section class="quest-dialogue"><h3>Dialogue</h3>'+phases.filter(([id])=>q.dialogue?.[id]?.length).map(([id,label])=>'<details class="dialogue-phase"><summary>'+esc(label)+'</summary><div>'+q.dialogue[id].map(line=>'<p>'+esc(line)+'</p>').join('')+'</div></details>').join('')+'</section>'}
function quests(a){return '<h2>'+a.quests.length+' quests</h2><p class="prose">Open a quest to see its requirements, rewards, and dialogue.</p><div class="quest-list">'+a.quests.map((q,i)=>'<details class="quest" '+(i===0?'open':'')+'><summary><span class="quest-number">#'+(i+1)+'</span><span class="quest-title">'+esc(q.title)+(q.season?'<small class="season-label">'+esc(q.season)+'</small>':'')+'</span><span class="quest-toggle" aria-hidden="true">▾</span></summary><div class="quest-body">'+(q.type==='repeatable'?'<p class="quest-kind">Repeatable quest</p>':'')+'<section><h3>Requirements</h3><ul class="requirement-list">'+questObjectiveMarkup(q)+'</ul></section><section><h3>Rewards</h3><ul class="reward-list">'+q.rewards.map(r=>{const id=itemIds.get(r.item);const name=r.item.toLowerCase()==='honey'?'Honey':itemName(r.item);return '<li><strong class="reward-amount">×'+number(r.amount)+'</strong> '+(id?illustratedLink(id,name):esc(name))+'</li>'}).join('')+(q.auraStacks?'<li><strong class="reward-amount">×'+number(q.auraStacks)+'</strong> Trailkeeper Aura stacks</li>':'')+'</ul></section>'+questDialogue(q)+'</div></details>').join('')+'</div>'}

function equipmentTables(){return `<h2>Tools</h2><p class="prose">Base values before player bonuses. Select a tool for its description and passive.</p><div class="table-wrap"><table><caption class="sr-only">Tool base statistics</caption><thead><tr><th scope="col">Tool</th><th scope="col">Rarity</th><th scope="col">Base price</th><th scope="col">Nectar / flower</th><th scope="col">Cooldown</th></tr></thead><tbody>${GAME_DATA.tools.map(t=>`<tr><th scope="row">${illustratedLink(slug(t.name),t.name)}</th><td>${t.rarity}</td><td>${number(t.price)}</td><td>${t.nectar}</td><td>${t.cooldown} s</td></tr>`).join('')}</tbody></table></div><h2>Bags</h2><div class="table-wrap"><table><caption class="sr-only">Bag base statistics</caption><thead><tr><th scope="col">Bag</th><th scope="col">Rarity</th><th scope="col">Base price</th><th scope="col">Capacity</th></tr></thead><tbody>${GAME_DATA.bags.map(b=>`<tr><th scope="row">${illustratedLink(slug(b.name),b.name)}</th><td>${b.rarity}</td><td>${number(b.price)}</td><td>${number(b.capacity)}</td></tr>`).join('')}</tbody></table></div>`}


function picture(a,cls='entry-thumb'){return a?.image?'<img class="'+cls+'" src="'+assetPath(a.image)+'" alt="" width="64" height="64" loading="lazy" decoding="async">':''}
function illustratedLink(id,text){const a=ARTICLES.find(a=>a.id===id);return '<a class="illustrated-link" href="#'+esc(id)+'">'+picture(a)+'<span>'+esc(text||a?.title||id)+'</span></a>'}
function shopInventory(a){return '<div class="shop-intro"><span>'+a.tables.reduce((n,t)=>n+t.rows.length,0)+' pieces of equipment</span><div class="stock-navigation" aria-label="Inventory sections">'+a.tables.map((t,i)=>'<button data-stock="stock-'+i+'">'+esc(t.title.charAt(0).toUpperCase()+t.title.slice(1))+' <small>'+t.rows.length+'</small></button>').join('')+'</div></div>'+a.tables.map((t,i)=>'<section class="stock-section" id="stock-'+i+'"><h2>'+esc(t.title.charAt(0).toUpperCase()+t.title.slice(1))+'</h2><div class="stock-grid">'+t.rows.map(row=>{const gear=ARTICLES.find(x=>x.id===row[0].id);const raw=Object.values(AD[t.title]||{}).find(x=>slug(x.DisplayName)===gear?.id);const costs=Object.entries(raw?.ItemCosts||{});const stat=raw?.Capacity?number(raw.Capacity)+' capacity':raw?.Nectar?raw.Nectar+' nectar / flower · '+raw.Cooldown+' s':raw?.EquipmentSlot?readable(raw.EquipmentSlot):gear?.type;return '<article class="stock-card"><a class="stock-art" href="#'+esc(gear.id)+'" aria-label="View '+esc(gear.title)+'">'+picture(gear,'stock-image')+(gear.imageNote?'<small class="art-note">'+esc(gear.imageNote)+'</small>':'')+'</a><div class="stock-copy"><span class="rarity rarity-'+slug(row[1])+'">'+esc(row[1])+'</span><h3><a href="#'+esc(gear.id)+'">'+esc(gear.title)+'</a></h3><p class="stock-stat">'+esc(stat)+'</p><div class="stock-price">'+(raw?.Price===0?(costs.length?'No honey cost':'Free'):number(raw?.Price)+' <span>honey</span>')+'</div><div class="material-costs">'+(costs.length?costs.map(([id,n])=>{const item=ARTICLES.find(x=>x.id===itemIds.get(id));return '<a href="#'+esc(itemIds.get(id))+'" class="material-chip">'+picture(item)+'<span>'+number(n)+' '+esc(itemName(id))+'</span></a>'}).join(''):'<span class="no-materials">No materials required</span>')+'</div></div></article>'}).join('')+'</div></section>').join('')}

function articleTables(a){if(a.type==='Equipment shop')return shopInventory(a);return (a.tables||[]).map(t=>'<section class="data-section"><h2>'+esc(t.title)+'</h2>'+(t.note?'<p class="prose">'+esc(t.note)+'</p>':'')+'<div class="table-wrap acquisition-table"><table><caption class="sr-only">'+esc(a.title+' — '+t.title)+'</caption><thead><tr>'+t.headers.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+t.rows.map(row=>'<tr>'+row.map((v,i)=>{const text=typeof v==='object'?v.text:v;const id=typeof v==='object'?v.id:null;const cell=id&&ARTICLES.some(x=>x.id===id)?illustratedLink(id,text):esc(text);return i===0?'<th scope="row">'+cell+'</th>':'<td>'+cell+'</td>'}).join('')+'</tr>').join('')+'</tbody></table></div></section>').join('')}
function article(a){
 const tabNames=a.quests?[['overview','Overview'],['quests','Quests'],['dialogue','Dialogue'],['notes','Sources']]:[['overview','Overview'],['notes','Sources']];
 $('#main').innerHTML=`<div class="breadcrumb"><a href="#home">Home</a><span>/</span><a href="#${a.category}">${categoryName(a.category)}</a><span>/</span><span>${esc(a.title)}</span></div><div class="article-grid ${a.type==='Equipment shop'?'shop-mode':''}"><article><div class="eyebrow">${esc(a.type)} / ${esc(WIKI_NAME.toUpperCase())} FIELD GUIDE</div><h1>${esc(a.title)}</h1><div class="article-meta"><span class="badge ${a.verified?'checked':''}">${status(a)}</span>${a.verified?'<a class="snapshot-date" href="#wiki-updates">Snapshot · '+esc(snapshotDateLabel(a))+'</a>':''}</div><p class="lead">${esc(a.summary)}</p>${gameScene(a)}<div class="tabs" role="tablist" aria-label="Article sections">${tabNames.map(([id,label],i)=>`<button id="tab-${id}" role="tab" aria-selected="${i===0}" tabindex="${i===0?0:-1}" aria-controls="article-content" data-tab="${id}">${label}</button>`).join('')}</div><div id="article-content" role="tabpanel" aria-labelledby="tab-overview" tabindex="0"></div></article><aside class="article-aside" aria-label="Article facts">${a.image&&!a.scene?`<figure class="art"><img src="${assetPath(a.image)}" alt="${esc(a.imageLabel)}"><figcaption>${esc(a.imageLabel)}</figcaption></figure>`:''}<section class="panel"><h3>At a glance</h3><dl class="facts">${a.facts.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></section><section class="panel related"><h3>Connected pages</h3>${a.related.map(link).join('')}</section><p class="source">${a.verified?'Configuration checked in Studio. Values may change as Honeywild develops.':'This entry is being written. Undocumented details are not yet confirmed.'}</p></aside></div>`;
 if(a.category==='bees'){
  enhanceBeeArticle(a);
  if(beeDefinition(a)?.Id==='NoobBee') $('.article-grid .lead').insertAdjacentHTML('afterend',
    `<a class="button-link" href="#${noobIdeas}">IDEAS · Noob Bee from Regular to Special →</a>`);
 }
 const selectTab=key=>{
 document.querySelectorAll('[data-tab]').forEach(b=>{b.setAttribute('aria-selected',b.dataset.tab===key);b.tabIndex=b.dataset.tab===key?0:-1});$('#article-content').setAttribute('aria-labelledby',`tab-${key}`);
 $('.article-grid').classList.toggle('quest-mode',key==='quests'||key==='dialogue');
 let content='';
 if(key==='overview'){content=`${a.body!==a.summary?`<p class="prose">${esc(a.body).replace(/\n/g,'<br>')}</p>`:''}${a.quote?`<blockquote>“${esc(a.quote)}”<cite>— ${esc(a.title)}</cite></blockquote>`:''}${a.id==='equipment'?equipmentTables():a.sections.map(([h,p])=>`<h2>${esc(h)}</h2><p class="prose">${esc(p)}</p>`).join('')}${referenceWidgets(a)}${articleTables(a)}${a.quests?`<button class="button-link" id="open-quests">Explore ${a.quests.length} quests →</button>`:''}`;}
 if(key==='quests')content=quests(a);
 if(key==='dialogue')content=`<h2>${esc(a.title)}’s dialogue</h2><p class="prose">Open a quest to read its dialogue. Contains story spoilers.</p>${a.quests.map((q,i)=>`<details class="dialogue"><summary>${i+1}. ${esc(q.title)}</summary>${Object.entries(q.dialogue||{}).map(([phase,lines])=>`<h3>${esc(phase)}</h3>${lines.map(line=>`<p class="prose">“${esc(line)}”</p>`).join('')}`).join('')}</details>`).join('')}`;
 if(key==='notes')content=`<h2>Sources & accuracy</h2><p class="prose">${esc(a.source)}.</p>${a.verificationNote?`<p class="note">${esc(a.verificationNote)}</p>`:''}<div class="note">${a.verified?'The listed data was read from the open Studio project on '+esc(snapshotDateLabel(a))+'. This is a configuration check, not confirmation that the published Roblox version has the same values.':'This article is based on saved design notes and project artwork. Some details are still being checked.'}</div><p class="prose">Honeywild is in development. If an in-game value differs, follow the game’s current display.</p>`;
 if(key==='overview'&&a.category==='bees')content=beeOverview(a)+beeFormationsForArticle(a);
 if(key==='overview')content=planningActions(a)+(synergyView(a)??upgradePlannerView(a)??progressionView(a)??fieldDetailView(a)??updatesView(a)??knowledgeView(a)??planningView(a)??discoveryView(a)??content);
 $('#article-content').innerHTML=content;
 if(a.category==='bees'){
   bindBeeOverview(a);
   const section = $('#article-content .bee-formations');
   const back = section?.previousElementSibling;
   if(back?.querySelector('a.button-link[href="#bees"]'))section.after(back);
 }
 bindDiscovery(a,key);
 bindPlanning(a,key);
 bindKnowledge(a,key);
 bindCurrentGuide(a,key);
 bindProgression(a,key);
 bindUpgradePlanner(a,key);
 bindSynergies(a,key);
 bindFieldDetail(a,key);
 bindSectionLinks(a,key);
 bindReference(a,key);
 document.querySelectorAll('[data-stock]').forEach(b=>b.onclick=()=>{const target=document.getElementById(b.dataset.stock);target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({block:'start',behavior:'instant'})});
 document.querySelectorAll('.table-wrap').forEach(el=>{el.tabIndex=0;el.setAttribute('role','region');el.setAttribute('aria-label',el.classList.contains('quest-list')?'Scrollable quest list':(el.querySelector('caption')?.textContent||'Scrollable data table'))});
 document.querySelectorAll('.quest>summary,.dialogue-phase>summary').forEach(summary=>summary.addEventListener('click',()=>{const detail=summary.parentElement;requestAnimationFrame(()=>{if(detail.open&&detail.getBoundingClientRect().bottom>innerHeight-20)detail.scrollIntoView({block:'start',behavior:'instant'})})}));
 if($('#open-quests'))$('#open-quests').onclick=()=>{selectTab('quests');$('#tab-quests').focus();$('#tab-quests').scrollIntoView({block:'nearest'})};
 };
 document.querySelectorAll('[data-tab]').forEach(b=>{b.onclick=()=>selectTab(b.dataset.tab);b.onkeydown=e=>{const tabs=[...document.querySelectorAll('[data-tab]')];let n=tabs.indexOf(b);if(e.key==='ArrowRight')n=(n+1)%tabs.length;else if(e.key==='ArrowLeft')n=(n+tabs.length-1)%tabs.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=tabs.length-1;else return;e.preventDefault();tabs[n].focus();selectTab(tabs[n].dataset.tab)}});selectTab(requestedQuest(a)!==null?'quests':'overview');
}

function mountDirectory(list){const size=24;let shown=0,filtered=[];function append(){const batch=filtered.slice(shown,shown+size);const holder=document.createElement('div');holder.innerHTML=cards(batch);const grid=$('#directory-results .article-cards');if(grid)grid.append(...holder.firstElementChild.children);else $('#directory-results').append(holder.firstElementChild);shown+=batch.length;$('#directory-count').textContent='Showing '+shown+' of '+filtered.length+' articles';$('#load-more').hidden=shown>=filtered.length;$('#load-more').textContent='Load more';return batch.length;}function reset(){const q=$('#directory-filter').value.trim().toLowerCase();filtered=list.filter(a=>a.category==='bees'&&['red','blue','colorless'].includes(q)?a.color.toLowerCase()===q:[a.title,a.type,a.rarity,a.color,a.summary].join(' ').toLowerCase().includes(q));shown=0;$('#directory-results').innerHTML=filtered.length?'':'<p class="prose">No matching articles in this category.</p>';append();}$('#directory-filter').oninput=reset;$('#load-more').onclick=()=>{const old=shown;const top=window.scrollY;append();window.scrollTo({top,behavior:'instant'});const next=$('#directory-results').querySelectorAll('.card')[old];next?.focus({preventScroll:true})};reset();}

function render(){
 const id=getId(),a=ARTICLES.find(a=>a.id===id),category=a?.category||(['tools','bags'].includes(id)?'gear':id);
 document.querySelectorAll('nav a').forEach(el=>{const active=el.dataset.category===category;el.classList.toggle('active',active);if(active)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')});
 document.body.classList.remove('nav-open');$('#menu').setAttribute('aria-expanded','false');$('#results').hidden=true;$('#search').value='';
 if(id==='ideas')openIdeas();
 else if(a){document.title=`${a.title} · ${WIKI_NAME} Wiki`;article(a)}
 else if(id==='home'){
 document.title=`${WIKI_NAME} Wiki`;
 $('#main').innerHTML=`<section class="home-welcome"><h1>Welcome to the ${esc(WIKI_NAME)} Wiki!</h1><div class="home-wordmark" aria-hidden="true"><img src="${assetPath('gathering.png')}" alt=""><span>${esc(WIKI_NAME)}</span><small>A little hive. A world to explore.</small></div><p>A guide to ${esc(WIKI_NAME)}, a Roblox bee-collecting adventure. Find information about bees, quests, equipment, items, and the world around your hive.</p><p class="welcome-note">Browse playable content and items with documented acquisition sources.</p><a class="home-update-link" href="#wiki-updates">What’s new in the wiki <span>→</span></a></section><section class="wiki-directory"><h2>Wiki Articles</h2><div class="icon-grid">${[
 ['bees','Bees','bee-egg-icon.png'],['fields','Fields','field-icon.png'],['npcs','NPCs','rocky.png'],['quest-guide','Quests','quests.png'],['items','Items','rose-quartz.png'],
 ['shops','Shops','shop.png'],['tools','Tools',EQUIPMENT_ART['flower-brush']],['bags','Bags',EQUIPMENT_ART['bloom-satchel']],['mechanics','Mechanics','gear.png'],['gathering','Gathering','gathering.png'],['mobs','Mobs & Bosses',EQUIPMENT_ART['mob-berrymite']],['abilities','Tokens & Abilities','rose-quartz.png']
 ].map(([id,label,img])=>`<a class="icon-entry" href="#${id}"><img src="${assetPath(img)}" alt="" width="112" height="112"><span>${label}</span></a>`).join('')}</div></section>${discoveryHub()}${guideHub()}<section class="similar-pages" aria-label="Useful pages"><h2>Useful pages</h2><div><a href="#quest-guide">Quest guide</a><a href="#equipment">Equipment comparison</a><a href="#rocky">Rocky</a><a href="#gathering">Gathering</a></div></section>`;
 }else if(CATEGORIES.some(c=>c[0]===id)||['tools','bags'].includes(id)){
 document.title=`${categoryName(id)} · ${WIKI_NAME} Wiki`;
 const list=ARTICLES.filter(a=>id==='tools'?a.type==='Tool':id==='bags'?a.type==='Bag':a.category===id);
 $('#main').innerHTML=`<div class="breadcrumb"><a href="#home">Home</a><span>/</span><span>${categoryName(id)}</span></div><div class="directory-heading"><div><div class="eyebrow">EXPLORE / ${list.length} ARTICLES</div><h1>${categoryName(id)}</h1><p class="lead">${CATEGORY_COPY[id]||(id==='tools'?'Compare gathering patterns, base stats, and tool passives.':'Find the right capacity for your next field trip.')}</p></div>${icon(id)}</div><div class="directory-controls"><label for="directory-filter">Filter articles<input id="directory-filter" type="search" maxlength="100" placeholder="Name, rarity, or color…"></label><span id="directory-count" role="status"></span></div><div id="directory-results"></div><div class="pagination"><button id="load-more" aria-controls="directory-results">Load more</button></div>`;
 if(id==='bees'){document.querySelector('.directory-heading').insertAdjacentHTML('afterend','<nav class="bee-guide-nav" aria-label="Bee guide sections"><button data-bee-jump="bee-obtaining">Obtaining bees</button><button data-bee-jump="bee-levels">Bee levels</button><button data-bee-jump="bee-colors">Bee colors</button></nav>');$('#main').insertAdjacentHTML('beforeend',beeGuide());}
 document.querySelector('.directory-heading').insertAdjacentHTML('afterend',discoveryShortcuts(id));
 if(id==='bees')$('.discovery-shortcuts').insertAdjacentHTML('beforeend', ideasLink);
 mountDirectory(list);
 if(id==='bees')bindBeeGuide();
 }else{document.title=`Page not found · ${WIKI_NAME}`;$('#main').innerHTML='<div class="eyebrow">UNEXPLORED TERRITORY</div><h1>Page not found.</h1><p class="lead">This entry is not in the field guide yet.</p><a class="button-link" href="#home">Back to the field guide</a>'}
 window.scrollTo(0,0);
 if(a){revealRequestedQuest(a);revealRequestedSection(a);}
}
$('#search').addEventListener('input',e=>renderRichSearch(e.target.value));
$('#search').addEventListener('keydown',e=>{if(e.key==='Escape')$('#results').hidden=true;if(e.key==='Enter'&&!$('#results').hidden){const a=$('#results a');if(a){a.click();$('#search').blur()}}if(e.key==='ArrowDown'&&!$('#results').hidden){e.preventDefault();$('#results a')?.focus()}});
$('#results').addEventListener('keydown',e=>{const links=[...document.querySelectorAll('#results a,#results button')],n=links.indexOf(document.activeElement);if(e.key==='ArrowDown'){e.preventDefault();links[(n+1)%links.length]?.focus()}if(e.key==='ArrowUp'){e.preventDefault();if(n===0)$('#search').focus();else links[n-1]?.focus()}if(e.key==='Escape'){$('#results').hidden=true;$('#search').focus()}});
$('#results').addEventListener('click',e=>{if(e.target.closest('a')){$('#results').hidden=true;$('#search').value=''}});
$('#menu').onclick=()=>{const open=document.body.classList.toggle('nav-open');$('#menu').setAttribute('aria-expanded',open)};
document.addEventListener('keydown',e=>{if(e.key==='/'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){e.preventDefault();$('#search').focus()}if(e.key==='Escape'){$('#results').hidden=true;document.body.classList.remove('nav-open');$('#menu').setAttribute('aria-expanded','false')}});
document.addEventListener('click',e=>{if(!e.target.closest('.search-wrap'))$('#results').hidden=true});
window.addEventListener('hashchange',()=>{render();$('#main').focus({preventScroll:true})});render();



// Keep the mobile drawer out of keyboard navigation when closed.
const mobileSidebar=window.matchMedia('(max-width: 820px)');
function syncSidebar(){const open=document.body.classList.contains('nav-open');$('#sidebar').inert=mobileSidebar.matches&&!open;$('#sidebar').setAttribute('aria-hidden',String(mobileSidebar.matches&&!open));$('#drawer-backdrop').hidden=!mobileSidebar.matches||!open;}
new MutationObserver(syncSidebar).observe(document.body,{attributes:true,attributeFilter:['class']});
mobileSidebar.addEventListener('change',syncSidebar);
$('#drawer-backdrop').onclick=()=>{document.body.classList.remove('nav-open');$('#menu').setAttribute('aria-expanded','false');$('#menu').focus()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mobileSidebar.matches)$('#menu').focus();if(e.key==='Tab'&&mobileSidebar.matches&&document.body.classList.contains('nav-open')){const focusable=[$('#menu'),...[...$('#sidebar').querySelectorAll('a,button')].filter(el=>el.getClientRects().length)];const index=focusable.indexOf(document.activeElement);e.preventDefault();const next=(index+(e.shiftKey?-1:1)+focusable.length)%focusable.length;focusable[next].focus()}});
syncSidebar();

// Playable bee pages use the same catalog, portraits and filters as Hive Synergies.
function beeFormationsForArticle(a) {
  if (a?.category !== 'bees') return '';
  const id = beeDefinition(a)?.Id;
  if (!id || id === 'CharmBee' || !HIVE_SYNERGIES.bees[id]) return '';

  const matches = SYNERGIES.filter(e => e.Shape !== 'Task' && synergyMatch(e, {bee: id}));
  if (!matches.length) return '';
  const named = matches.filter(e => e.Bees);
  const flexible = matches.filter(e => !e.Bees);
  const rows = named.concat(flexible);

  function recipe(e) {
    const shape = HIVE_SYNERGIES.groups.find(g => g.Id === e.Shape).Label;
    const meta = [shape, !e.Bees && 'Flexible', e.Requirement !== 'None' && e.Requirement];
    // A partial Ascended minimum never fixes which positions must be Ascended.
    const ascended = !!e.Bees && e.MinAscended === e.Bees.length;
    const lineup = (e.Bees || [id]).map((bee, i) => {
      const center = i === 1 && e.Members?.Center === bee;
      const name = HIVE_SYNERGIES.bees[bee].name;
      return `<span class="bf-member${bee === id ? ' bf-current' : ''}">${synergyFace(bee, ascended)}<span>${esc(name)}${center ? ' · Center' : ''}</span></span>`;
    }).join(' ');
    const wildcard = e.Bees ? '' : `<span class="bf-wild">${esc(e.Recipe)}</span>`;
    return `<div class="bf-row">
      <a class="bf-title" href="#hive-synergies?recipe=${encodeURIComponent(e.Id)}">${esc(e.Title)}</a>
      <small class="bf-meta">${esc(meta.filter(Boolean).join(' · '))}</small>
      <div class="bf-lineup">${lineup} ${wildcard}</div>
      <p class="bf-effect">${esc(e.Description)}</p>
    </div>`;
  }

  const first = 3;
  const more = rows.slice(first);
  return `<section class="bee-formations" aria-labelledby="bee-formations-heading">
    <div class="bf-heading"><h2 id="bee-formations-heading">Appears in hive synergies</h2>
      <a href="#hive-synergies?bee=${encodeURIComponent(id)}">View all ${rows.length} in Hive Synergies</a>
    </div>
    ${rows.slice(0, first).map(recipe).join('')}
    ${more.length ? `<details class="bf-more"><summary>Show ${more.length} more ${more.length === 1 ? 'recipe' : 'recipes'}</summary>${more.map(recipe).join('')}</details>` : ''}
  </section>`;
}


