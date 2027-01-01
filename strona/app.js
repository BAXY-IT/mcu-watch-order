const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const shapes={
 timeline:'<path d="M5 7v2m0 6v2m7-12h9m-9 7h6m-6 7h9"/><rect x="3" y="3" width="4" height="4" rx="1"/><circle cx="5" cy="12" r="2"/><rect x="3" y="17" width="4" height="4" rx="1"/>',
 bookmark:'<path d="M7 3.5h10q1.6 0 1.6 1.7v15l-6.6-4-6.6 4v-15q0-1.7 1.6-1.7z"/>',
 book:'<path d="M12 6C8.5 3.8 5 4 2.6 4.5v14C5 18 9 18 12 20c3-2 7-2 9.4-1.5v-14C18 4 15 4 12 6v14M6 9h2m8 0h2"/>',
 library:'<path d="M3 4v16h5V4zM3 8h5m3-4v16m3.3-15 3.7-1 3.7 15-3.7 1z"/>',
 gear:'<path d="M4 5h16M4 12h16M4 19h16"/><path stroke-width="4" d="M15 4v2M8 11v2m8 5v2"/>',
 menu:'<path d="M3.5 5.5h17M3.5 12h12m-12 6.5h17"/>',
 layers:'<path d="M2.5 8 12 3l9.5 5-9.5 5zM2.5 12.5l9.5 5 9.5-5M4 17.5l8 4 8-4"/>',
 down:'<path d="M5.7 9.2 12 15l6.3-5.8"/>',up:'<path d="M5.7 14.8 12 9l6.3 5.8"/>',right:'<path d="m9.2 5.7 5.8 6.3-5.8 6.3"/>',
 play:'<path fill="currentColor" d="M5.8 4.3q0-2 1.8-1l12 7.6q1.9 1.1 0 2.2l-12 7.6q-1.8 1.1-1.8-1z"/>',
 search:'<circle cx="10.1" cy="10.1" r="7"/><path d="m15.4 15.4 5.4 5.4"/>',
 close:'<path d="m5.9 5.9 12.2 12.2m0-12.2L5.9 18.1"/>',
 sliders:'<path d="M3 5h18l-7 8v5l-4 2v-7z"/>',
 list:'<path d="M4 5h4v4H4zM4 15h4v4H4zm8-9h9m-9 3h6m-6 7h9m-9 3h6"/>',
 grid:'<path d="M3.4 3.4H10V10H3.4zM14 3.4h6.6V10H14zM3.4 14H10v6.6H3.4zM14 14h6.6v6.6H14z"/>',
 tv:'<rect x="2.5" y="4.3" width="19" height="13" rx="2.6"/><path d="M8 20.5h8m-4-3v2"/>',
 film:'<path d="M3 10h18v10H3zM3 10l-1-4 17-3 1 4zM7 5l3 3m3-4 3 3"/>',
 calendar:'<rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M7 3v4m10-4v4m-13 3h16M8 14h1m3 0h1m-5 3h1"/>',
 clock:'<circle cx="12" cy="12" r="9.3"/><path d="M12 6.8v5.5l3.8 2.1"/>',
 check:'<path d="M4.6 12.4 10 17.3 19.8 6.8"/>',minus:'<path d="M5.5 12h13"/>',
 save:'<path d="M12 3v12m-5-5 5 5 5-5M3 15v4q0 2 2 2h14q2 0 2-2v-4"/>'
};
const icon=name=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+shapes[name]+'</svg>';
$$('[data-i]').forEach(i=>i.outerHTML=icon(i.dataset.i));
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const simplify=s=>s.toLowerCase().replaceAll('ł','l').normalize('NFD').replace(/[^a-z0-9\u3000-\u9fff]/g,'');
const byId=Object.fromEntries(catalog.map(r=>[r.id,r]));
const spiderIds='civil home inf end todo far bugle no bugle2 bugle3 spidey day'.split(' ');
const collections={
 full:['Cała oś czasu',r=>r.track!=='a'],
 main:['MCU i Defenders',r=>'mdn'.includes(r.track)],
 netflix:['Netflix',r=>r.track==='n'],
 disney:['Disney+ Originals',r=>r.track==='d'||['xmen','xmen2','spidey'].includes(r.id)],
 legacy:['Marvel Television',r=>r.track==='t'],
 spider:['Spider-Man i Sony',r=>r.track==='s'||spiderIds.includes(r.id)],
 fox:['X-Men · Fox',r=>r.track==='f'],
 four:['Fantastic Four · Fox',r=>r.track==='q'],
 archive:['Archiwum Spider-Mana',r=>r.track==='a']
};
const types=['Wszystkie','Film','Serial','Krótki metraż','Specjalny'];
const fullName=r=>r.title+(r.title==='Fantastic Four'?' ('+r.year+')':'')+(r.season?tr(' · Sezon ')+r.season:'')+(r.part?tr(' · Odc. ')+r.start+(r.start===r.end?'':'–'+r.end):'');
const identifiers=new Set();
for(const r of catalog){
 r.units=Array.from({length:r.count},(_,i)=>r.id+':'+(r.start+i));
 r.units.forEach(k=>identifiers.add(k));
 r.search=simplify([fullName(r),r.pl,r.year,r.period,tr(r.period),tr(r.type),tracks[r.track],r.season?'S'+r.season:'',r.type].join(' '));
}
const key='maraton-mcu-v1';
const empty=()=>({seen:[],saved:[],region:'pl',layout:'list',collection:'full',kind:0,mode:'skip',selectedSeries:[],hiddenFox:[],poland:false});
function validate(v){
 if(!v||!Array.isArray(v.seen)||!Array.isArray(v.saved))throw Error('format');
 const seen=[...new Set(v.seen.filter(s=>identifiers.has(s)))],saved=[...new Set(v.saved.filter(s=>typeof s==='string'&&Object.hasOwn(byId,s)))];
 if(v.seen.length&&!seen.length||v.saved.length&&!saved.length)throw Error('version');
 const mode=Object.hasOwn(optionalModes,v.mode)?v.mode:(v.collection==='legacy'?'include':'skip');
 const selectedSeries=Array.isArray(v.selectedSeries)?[...new Set(v.selectedSeries.filter(id=>optionalSeries.has(id)))]:[];
 const hiddenFox=Object.keys(foxGroups).filter(k=>Array.isArray(v.hiddenFox)&&v.hiddenFox.includes(k));
 return {seen,saved,region:Object.hasOwn(markets,v.region)?v.region:'pl',mode,selectedSeries,hiddenFox,poland:v.poland===true,layout:v.layout==='grid'?'grid':'list',collection:Object.keys(collections).includes(v.collection)?v.collection:'full',kind:types[v.kind]&&Number.isInteger(v.kind)?v.kind:0};
}
// The portable backup keeps the original schema. The web edition uses its own storage key.
const storeKey='plan-seansow-local-v1';
let remembering=false;
function load(){
 try{
  const v=localStorage.getItem(storeKey);
  if(!v)return empty();
  const result=validate(JSON.parse(v));
  remembering=true;
  return result;
 }catch{$('#warn').hidden=false;return empty()}
}
let data=load(),savedOnly=false,statusTab='all',query='',closed=new Set(),draft,nextItem,pending,undo=null,timer;
const modal=$('#modal'),inside=$('#inside');
function syncMemory(){
 $$('[data-act=memory]').forEach(b=>b.setAttribute('aria-checked',String(remembering)));
}
function persist(){
 if(!remembering)return;
 try{localStorage.setItem(storeKey,JSON.stringify(data));$('#warn').hidden=true}
 catch{remembering=false;syncMemory();$('#warn').hidden=false}
}
function memoryChoice(){
 if(remembering){
  panel(tr('Wyłączyć zapisywanie?'), tr('<p>Usuń zapis z tej przeglądarki, aby wyłączyć zapamiętywanie. Obecna lista pozostanie widoczna do odświeżenia lub zamknięcia strony.</p><div class="formrow"><button data-act="export">')+icon('save')+tr('Pobierz kopię</button></div><div class="focusActions"><button class="outline" data-act="close">Anuluj</button><button class="danger" data-act="stopMemory">Usuń lokalny zapis</button></div>'));
  return;
 }
 remembering=true;persist();syncMemory();
 if(modal.open)settings();
 else toast(remembering?tr('Włączono zapis na tym urządzeniu'):tr('Nie udało się włączyć zapisu'));
}
// Android and desktop Chrome hand over an install prompt. iOS has no such API, so the button shows the manual steps.
let installPrompt;
const installed=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const appleTouch=/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;$('#install').hidden=installed()});
addEventListener('appinstalled',()=>{installPrompt=null;$('#install').hidden=true});
if(appleTouch&&!installed())$('#install').hidden=false;
function install(){
 // The prompt event works once. The browser sends a new one if the page can still be installed.
 if(installPrompt){const ask=installPrompt;installPrompt=null;$('#install').hidden=true;ask.prompt().catch(()=>{});return}
 panel(tr('Dodaj do ekranu głównego'),tr('<ol class="steps"><li>Otwórz tę stronę w Safari.</li><li>Stuknij Udostępnij, czyli kwadrat ze strzałką w górę. W nowszych wersjach Safari ten przycisk jest schowany pod „···”.</li><li>Wybierz „Do ekranu początkowego”.</li><li>Stuknij „Dodaj”.</li></ol><p>Plan seansów otworzy się potem z ikony, na pełnym ekranie, jak aplikacja. W przeglądarkach wbudowanych w inne aplikacje, na przykład w Messengerze lub Instagramie, tej opcji nie ma.</p><p>Wersja z ekranu głównego ma osobną pamięć. Postęp zapisany w przeglądarce przeniesiesz kopią z ustawień.</p>'));
}
const legalLinks=()=>lang==='pl'?['regulamin/','polityka-prywatnosci/']:['en/terms/','en/privacy/'];
function info(){
 panel(tr('Prywatność i licencje'),
 tr('<h3>O przewodniku</h3><p>Plan seansów to niezależny projekt fanowski. Nazwy filmów, seriali, komiksów i platform służą do identyfikacji produkcji i ich źródeł. Właściciele marek nie są twórcami ani sponsorami przewodnika.</p>')+
 tr('<h3>Ilustracje i teksty</h3><p>Panorama, miniatury i ikony powstały na potrzeby tej strony z figur geometrycznych. Ilustracje są umowne i nie przedstawiają kadrów z produkcji. Przy opracowaniu opisów, rysunków i kodu wykorzystano AI. Kolejność łącząca różne światy to propozycja autorów.</p>')+
 tr('<button class="link" data-act="sources">Zobacz źródła i metodologię</button>')+
 tr('<h3>Operator strony</h3><p>Stronę prowadzi BAXY IT Sp. z o.o. z Gdyni. Kontakt: contact@baxy.it. Kod źródłowy jest publiczny.</p>')+
 [tr('Regulamin'),tr('Polityka prywatności')].map((name,i)=>'<a hreflang="'+(lang==='pl'?'pl':'en')+'" href="'+legalLinks()[i]+'">'+name+'</a>').join('')+
 tr('<h3>Fonty</h3><p>Anton i Inter są udostępniane na licencji SIL Open Font License 1.1. Pliki wczytują się z tej samej strony.</p>')+
 tr('<a href="fonts/Anton-OFL.txt" target="_blank" rel="noopener noreferrer">Anton · The Anton Project Authors · licencja</a>')+
 tr('<a href="fonts/Inter-OFL.txt" target="_blank" rel="noopener noreferrer">Inter · The Inter Project Authors · licencja</a>')+
 tr('<h3>Twoje wybory</h3><p>Bez włączonego zapisu postęp znika po zamknięciu lub odświeżeniu strony. Włączając „Zapamiętuj postęp na urządzeniu”, prosisz o zapis obejrzanych odcinków, zakładek, wyboru seriali, filtrów i układu w pamięci tej przeglądarki (localStorage). Przy otwarciu lista odczytuje poprzedni zapis, jeśli istnieje.</p>')+
 tr('<p>Zapis zostaje do chwili wyłączenia tej opcji lub usunięcia danych strony z przeglądarki. Inne osoby używające tego profilu przeglądarki mogą widzieć postęp. W ustawieniach możesz zapisać kopię do pliku lub usunąć zapis.</p>')+
 tr('<button class="link" data-act="settings">Ustawienia i kopia postępu</button>')+
 tr('<h3>Połączenia z innymi serwisami</h3><p>Aplikacja nie wysyła listy do serwera i nie zawiera skryptów reklamowych ani analitycznych. Kopie JSON są przetwarzane na urządzeniu. Linki do serwisów zewnętrznych otwierają się po kliknięciu. Dostawca hostingu może przetwarzać dane połączenia, takie jak adres IP.</p>')+
 ($('meta[name="hosting-provider"][content="GitHub Pages"]')?'<p>'+tr('GitHub Pages rejestruje i przechowuje adres IP odwiedzającego w celach bezpieczeństwa, także bez logowania do GitHuba.')+'</p>':''),true);
}
const count=r=>r.units.reduce((n,k)=>n+Number(data.seen.includes(k)),0);
const done=r=>count(r)===r.count;
const marked=r=>data.saved.includes(r.id);
// The saved list retains all bookmarks, including those hidden from the timeline.
const population=(options=data)=>catalog.filter(r=>
 (savedOnly?marked(r):collections[options.collection][1](r)&&inMarathon(r,options))&&
 (!options.kind||r.type===types[options.kind]));
const modeAvailable=options=>['full','spider','archive'].includes(options.collection);
const seriesFor=options=>[...optionalSeries.values()].filter(rows=>rows.some(collections[options.collection][1]));
const selectedFor=options=>seriesFor(options).filter(([r])=>options.selectedSeries.includes(r.series)&&(!options.poland||r.streaming.pl));
function changeMode(options,mode){
 options.mode=mode;
 if(mode==='only'){
  options.kind=0;
  if(options.collection!=='full')options.poland=false;
 }
 if(mode==='skip')options.poland=false;
}
const plLabel=r=>r.streaming?.pl?'Disney+ PL':['whih','bugle'].includes(r.series)?tr('Serial internetowy'):tr('Poza Disney+ PL');
const vodAccess={
 stream:'W abonamencie',ads:'Z reklamami',free:'Bezpłatnie',addon:'Dodatkowy pakiet',store:'Wypożycz lub kup',rent:'Wypożycz',buy:'Kup',
 card:'Karta tytułu',clip:'Fragment',guide:'Oferty lokalne',search:'Szukaj tytułu'
};
const vodGroups=[
 ['W abonamencie',['stream']],['Bezpłatnie',['free']],['Bezpłatnie z reklamami',['ads']],['Dodatkowy pakiet',['addon']],
 ['Sprawdź na platformie',['card']],['Wypożyczenie i zakup',['store','rent','buy']],['Wybrane materiały',['clip']]
];
function vodAnchor(r,offer,quick=false){
 const [kind,service,url,subtitle]=offer;
 const note=tr(subtitle||vodAccess[kind]);
 const label=service+' · '+note+' · '+fullName(r)+tr(' (nowa karta)');
 const subline=(['stream','addon','free'].includes(kind)&&!subtitle)?'':'<small>'+esc(note)+'</small>';
 const text=quick?(kind==='card'?'<span aria-hidden="true">↗</span>':icon('play'))+esc(tr(kind==='stream'||kind==='card'?service:subtitle||service)):
  '<span><strong>'+esc(service)+'</strong>'+subline+'</span><span class="vodOut" aria-hidden="true">↗</span>';
 return '<a class="'+(quick?'vodPlay':'vodLink')+'" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer" aria-label="'+esc(label)+'" title="'+esc(label)+'">'+text+'</a>';
}
function quickWatch(r,inDetail=false){
 const {links}=vodFor(r,data.region);
 const primary=links.find(([kind])=>kind==='stream'||kind==='free'||kind==='ads')||links.find(l=>l[0]==='card');
 const more=links.length-1;
 const title=tr('Gdzie obejrzeć · ')+fullName(r);
 const paidOnly=!primary&&links.some(([k])=>['rent','store','buy'].includes(k));
 const buttonText=primary&&!inDetail?(more>0?'+'+more:''):(paidOnly?tr('Płatne VOD'):tr('Gdzie obejrzeć'));
 return '<div class="vodQuick">'+(primary?vodAnchor(r,primary,true):'')+
  '<button class="vodMore" data-act="where" data-key="'+r.id+'" aria-haspopup="dialog" aria-label="'+esc(title)+'" title="'+esc(title)+'">'+buttonText+icon('down')+'</button></div>';
}
function streamingNote(r){
 return '<div class="stream">'+quickWatch(r,true)+(r.optional?tr('<span class="tag opt">Opcjonalne</span>'):'')+'</div>';
}
function whereToWatch(id){
 const r=byId[id],{links,search,guides}=vodFor(r,data.region);
 const group=(title,rows)=>rows.length?'<section><h3>'+title+'</h3><div class="vodLinks">'+rows.map(link=>vodAnchor(r,link)).join('')+'</div></section>':'';
 const available=links.some(([kind])=>kind!=='clip');
 const note=!available?'<p class="vodNotice">'+tr('Brak potwierdzonej oferty w tym kraju')+' '+(r.season?tr('na pełny sezon.'):tr('na całą produkcję.'))+'</p>':
  r.season&&links.some(([kind])=>kind==='stream'||kind==='card')?tr('<p class="vodHint">Na stronie serialu wybierz sezon ')+r.season+(r.part?tr(' i odcinek ')+r.start:'')+'.</p>':'';
 const subtitle=tr(r.type)+' · '+r.year;
 panel(tr('Gdzie obejrzeć?'), '<div class="vodPanel"><h3 class="vodTitle">'+esc(fullName(r))+'</h3><div class="subhead">'+subtitle+'</div>'+marketSelect(id)+note+
  vodGroups.map(([title,kinds])=>group(tr(title),links.filter(([k])=>kinds.includes(k)))).join('')+
  (links.some(l=>l[0]==='card')?'<p class="vodHint">'+tr('Karta tytułu może pozostać w serwisie po wygaśnięciu oferty. Sprawdź dostępność i ewentualną opłatę na platformie.')+'</p>':'')+
  group(tr('Wyszukaj w innych serwisach'),[...search,...guides])+
  tr('<p class="vodHint">Stan na 1 stycznia 2027. Dostęp zależy od regionu i pakietu. Po kliknięciu otworzy się nowa karta.</p>')+
  control('detail',id,tr('Szczegóły · ')+fullName(r),icon('film')+tr('Szczegóły produkcji'),'outline')+'</div>');
}
const numberOf=r=>String(r.displayNumber??r.num).padStart(2,'0');
const searchMatches=r=>!query||query.toLowerCase().split(/\s+/).every(v=>r.search.includes(simplify(v)));
const watched=rows=>rows.filter(done).length;
const period=r=>tr(r.period).replace('¹','');
const excludedFox=()=>!savedOnly&&data.collection==='full'&&data.mode!=='only'?data.hiddenFox:[];
const activeCount=()=>excludedFox().length+Number(data.kind>0)+(savedOnly?0:Number(data.collection!=='full')+Number(data.mode!=='skip'&&modeAvailable(data))+Number(data.poland));
function duration(r){return (r.minutes>=60?Math.floor(r.minutes/60)+tr(' godz. '):'')+(r.minutes%60?r.minutes%60+' min':'')}
function toast(text,backup){
 clearTimeout(timer);
 undo=backup;
 $('#toast').innerHTML='<span>'+esc(text)+'</span>'+(backup?tr('<button class="link" data-act="undo">Cofnij</button>'):'');
 $('#toast').hidden=false;
 timer=setTimeout(()=>{$('#toast').hidden=true;undo=null},5500);
}
function setDone(row,unit){
 const targets=unit?[unit]:row.units;
 const remove=unit?data.seen.includes(unit):done(row);
 const before={seen:data.seen};
 data.seen=remove?data.seen.filter(x=>!targets.includes(x)):[...new Set([...data.seen,...targets])];
 persist();render(row);
 if(modal.open)refreshDetail(row);
 else toast((remove?tr('Cofnięto oznaczenie'):tr('Obejrzane'))+' · '+fullName(row),before);
}
function bookmark(row){
 const before={saved:data.saved},remove=marked(row);
 data.saved=remove?data.saved.filter(s=>s!==row.id):[...data.saved,row.id];
 persist();render(row);
 if(modal.open)refreshDetail(row);
 else toast((remove?tr('Usunięto z zapisanych'):tr('Zapisano'))+' · '+fullName(row),before);
}
function control(action,id,title,body,cls='',pressed){
 return '<button class="'+cls+'" data-act="'+action+'" data-key="'+id+'" title="'+esc(title)+'" aria-label="'+esc(title)+'" '+(pressed===undefined?'':'aria-pressed="'+pressed+'"')+'>'+body+'</button>';
}
function meta(r,n){
 const episodeText=r.part?tr('Odc. ')+r.start+(r.start===r.end?'':'–'+r.end):r.count+tr(' odc.');
 return '<span class="meta"><span>'+icon(r.season?'tv':'film')+tr(r.type)+'</span><b class="released"></b><span class="released">'+r.year+'</span><b></b>'+
 (r.season?'<span class="episodes">'+(n?(r.part?episodeText+' · ':'')+n+'/'+r.count+tr(' odc.'):episodeText)+'</span>':'<span>'+icon('clock')+duration(r)+'</span>')+'</span>';
}
function saveBtn(r,cls=''){
 return control('save',r.id,(marked(r)?tr('Usuń z zapisanych'):tr('Zapisz'))+' · '+fullName(r),icon('bookmark'),cls+(marked(r)?' marked':''),marked(r));
}
function rowHTML(r){
 const n=count(r),seen=n===r.count;
 let tag=r.season?tr('Sezon ')+r.season:'';
 const extra=foxGroups[r.track]?(r.track==='f'?'X-Men · Fox':'Fox · '+r.year):r.track==='a'?'':r.track==='t'?'Marvel TV':r.track==='s'?'Sony':r.track==='x'?tr('Inny świat'):r.track==='b'?tr('Dodatek'):'';
 const tagHTML=[tag,r.optional?'':extra].filter(Boolean).map(t=>'<span class="tag">'+t+'</span>').join('')+
 (r.optional?'<span class="tag opt" title="'+plLabel(r)+tr('">Opcjonalne</span>'):'');
 const title=fullName(r);
 return '<article id="r-'+r.id+'" data-watched="'+n+'" class="entry '+(seen?'seen':n?'partial':'')+'"><span class="num">'+numberOf(r)+'</span><div class="card">'+
 control('detail',r.id,tr('Szczegóły · ')+title,'<img alt="" class="thumb" src="img/'+r.pic+'.svg" loading="'+(r.num<=5?'eager':'lazy')+'"><span class="copy"><span class="title">'+r.title+tagHTML+'</span>'+meta(r,n)+'<span class="smalltime">'+icon('calendar')+period(r)+'</span></span>','info')+
 tr('<div class="watchCol"><span class="time" title="Czas akcji">')+icon('calendar')+period(r)+'</span>'+quickWatch(r)+'</div><div class="rowbtns">'+saveBtn(r)+
 control('toggle',r.id,(seen?tr('Cofnij oznaczenie'):tr('Oznacz jako obejrzane'))+' · '+title,'<span>'+(n?icon(seen?'check':'minus'):'')+'</span>','check',seen)+
 control('detail',r.id,tr('Otwórz · ')+title,icon('right'))+'</div></div></article>';
}
// The same item drives the next button, banner and first unfinished episode.
function nextBanner(row){
 const banner=$('#upcoming'),art=$('.art');
 const src='img/'+(row?.pic||'cover')+'.svg';
 if(art.dataset.src!==src){
  art.dataset.src=src;
  const image=new Image();
  image.alt='';image.fetchPriority='high';
  image.onload=()=>{
   if(art.dataset.src!==src)return;
   art.style.setProperty('--backdrop','url("'+src+'")');
   if(motionOK()&&art.dataset.ready)art.animate([{opacity:.55},{opacity:1}],{duration:280,easing:'ease-out'});
   art.dataset.ready='true';
  };
  image.onerror=()=>{if(art.dataset.src===src)art.style.removeProperty('--backdrop')};
  image.src=src;
 }
 banner.hidden=!row;
 if(!row){banner.replaceChildren();return}
 const ep=row.season?row.units.find(u=>!data.seen.includes(u))?.split(':')[1]:null;
 const line=tr('Następny seans')+' · '+(ep?'S'+row.season+' E'+ep:row.year);
 const title=esc(row.title);
 banner.innerHTML='<small>'+line+'</small><span>'+title+icon('right')+'</span>';
 banner.title=row.title+' · '+line;
 banner.setAttribute('aria-label',banner.title);
}
function marketSelect(id=''){
 const active=tr(markets[data.region]);
 return '<label class="market"><span>VOD · '+esc(active)+'</span>'+icon('down')+
 '<select data-market="'+id+'" aria-label="'+tr('Region VOD')+'" title="'+tr('Region VOD')+'">'+
 Object.entries(markets).map(([key,text])=>'<option value="'+key+'"'+(key===data.region?' selected':'')+'>'+tr(text)+'</option>').join('')+'</select></label>';
}
document.addEventListener('change',ev=>{
 const select=ev.target;
 if(!select.matches('select[data-market]')||!Object.hasOwn(markets,select.value))return;
 const id=select.dataset.market;
 data.region=select.value;
 persist();render();
 if(id)whereToWatch(id);
 $(id?'dialog [data-market]':'#state [data-market]')?.focus({preventScroll:true});
});
function summary(list){
 const total=list.length,n=watched(list),fraction=list.reduce((s,r)=>s+count(r)/r.count,0);
 const percent=!total?0:n===total?100:Math.min(99,Math.round(fraction/total*1000)/10);
 const pretty=percent.toLocaleString(tr('pl-PL'),{maximumFractionDigits:1})+'%';
 $('#heading').innerHTML=savedOnly?tr('Zapisane <span>tytuły</span>'):data.collection==='archive'?tr('Archiwum <span>Spider-Mana</span>'):tr('Chronologia <span>MCU</span>');
 $('#heading').classList.toggle('long',!savedOnly&&data.collection==='archive');
 $('#progressLabel').textContent=savedOnly?tr('Postęp na liście'):activeCount()?tr('Postęp w wyborze'):tr('Twój postęp');
 $('#score').innerHTML='<b>'+n+'</b> / '+total+tr(' obejrzanych <strong>')+pretty+'</strong>';
 $('.bar span').style.width=percent+'%';
 $('.bar').setAttribute('aria-valuenow',percent);
 nextItem=list.find(r=>!done(r));
 nextBanner(nextItem);
 $('#next').innerHTML=icon(nextItem?'play':'check')+(nextItem?(fraction?tr('Kontynuuj'):tr('Zacznij maraton')):total?tr('Ukończono'):tr('Brak pozycji'));
 $('#next').disabled=!nextItem;
 $('#next').title=nextItem?fullName(nextItem):'';
 $('[data-act=chapters]').disabled=!total;
 $('#home').classList.toggle('selected',!savedOnly);
 $('#saved').classList.toggle('selected',savedOnly);
 $('#savedCount').textContent=data.saved.length||'';
}
function setActionState(button,label,on){
 if(button.title!==label){
  button.title=label;
  button.setAttribute('aria-label',label);
 }
 if(button.getAttribute('aria-pressed')!==String(on))button.setAttribute('aria-pressed',on);
}
function refreshSave(button,r){
 const on=marked(r);
 setActionState(button,(on?tr('Usuń z zapisanych'):tr('Zapisz'))+' · '+fullName(r),on);
 button.classList.toggle('marked',on);
}
function refreshEntry(el,r){
 const n=count(r),seen=n===r.count;
 const button=el.querySelector('.check'),circle=button.firstElementChild;
 if(el.classList.contains('seen')!==seen||el.classList.contains('partial')!==Boolean(n&&!seen)){
  el.classList.toggle('seen',seen);
  el.classList.toggle('partial',Boolean(n&&!seen));
  setActionState(button,(seen?tr('Cofnij oznaczenie'):tr('Oznacz jako obejrzane'))+' · '+fullName(r),seen);
  circle.innerHTML=n?icon(seen?'check':'minus'):'';
  if(!modal.open&&seen&&motionOK())circle.animate([{transform:'scale(.82)'},{transform:'scale(1.09)',offset:.6},{transform:'scale(1)'}],{duration:190,easing:'ease-out'});
 }
 if(r.season&&el.dataset.watched!==String(n)){
  el.querySelector('.meta').outerHTML=meta(r,n);
  el.dataset.watched=n;
 }
 refreshSave(el.querySelector('[data-act=save]'),r);
}
const motionOK=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches;
// Keep buttons and thumbnails attached to their own title when filters move other cards.
function renderRows(shown,list,changed){
 const root=$('#rows'),visible=new Set(shown.map(r=>'r-'+r.id));
 const old=changed&&document.getElementById('r-'+changed.id);
 const removing=old&&!visible.has(old.id)&&!modal.open;
 const focus=removing&&old.contains(document.activeElement)&&document.activeElement.matches(':focus-visible')?document.activeElement.dataset.act:null;
 const offsets=[];
 if(removing&&motionOK()){
  const top=old.getBoundingClientRect().top;
  for(const el of root.querySelectorAll('.entry,.chapter')){
   if(el===old||!el.getClientRects().length)continue;
   const box=el.getBoundingClientRect();
   if(box.top>innerHeight+250)break;
   if(box.top>=top&&box.bottom>0)offsets.push([el,box]);
  }
 }
 const neighbors=focus?[...root.querySelectorAll('.entry')]:[];
 root.classList.toggle('grid',data.layout==='grid');
 root.querySelector('.empty')?.remove();
 for(const node of root.querySelectorAll('.entry'))if(!visible.has(node.id))node.remove();
 chapters.forEach(([name,time],i)=>{
  const items=shown.filter(r=>r.era===i);
  let group=document.getElementById('g-'+i);
  if(!items.length){group?.remove();return}
  if(!group){
   group=document.createElement('section');
   group.id='g-'+i;group.className='group';
   group.innerHTML='<button class="chapter" data-act="fold" data-key="'+i+'"><span class="node"></span><h2>'+tr(name)+'</h2><span class="dates">'+tr(time)+'</span><span class="right"><span></span>'+icon('down')+'</span></button><div class="entries"></div>';
   const later=[...root.children].find(g=>Number(g.id.slice(2))>i);
   root.insertBefore(group,later||null);
  }
  const all=list.filter(r=>r.era===i),shut=closed.has(i),entries=group.lastElementChild;
  group.classList.toggle('closed',shut);
  group.firstElementChild.setAttribute('aria-expanded',!shut);
  entries.hidden=shut;
  group.querySelector('.right span').textContent=watched(all)+' / '+all.length;
  if(!entries.childElementCount){entries.innerHTML=items.map(rowHTML).join('');return}
  let next=entries.firstElementChild;
  for(const row of items){
   if(next?.id!=='r-'+row.id){
    if(next)next.insertAdjacentHTML('beforebegin',rowHTML(row));
    else entries.insertAdjacentHTML('beforeend',rowHTML(row));
    continue;
   }
   const number=numberOf(row);
   if(next.firstElementChild.textContent!==number)next.firstElementChild.textContent=number;
   if(!changed||changed===row)refreshEntry(next,row);
   next=next.nextElementSibling;
  }
 });
 if(focus){
  const i=neighbors.indexOf(old);
  const target=[...neighbors.slice(i+1),...neighbors.slice(0,i).reverse()].find(el=>el.isConnected&&el.getClientRects().length);
  (target?.querySelector('[data-act="'+focus+'"]')||$('.tabs .active')).focus({preventScroll:true});
 }
 for(const [el,before] of offsets){
  if(!el.isConnected)continue;
  const after=el.getBoundingClientRect(),dx=before.left-after.left,dy=before.top-after.top;
  if((dx||dy)&&after.bottom>0&&after.top<innerHeight)el.animate([{transform:'translate('+dx+'px,'+dy+'px)'},{transform:'translate(0,0)'}],{duration:160,easing:'ease-out'});
 }
}
function seriesButton(options,fromFilters=false){
 const chosen=options.mode==='custom'?selectedFor(options):[];
 const label=chosen.length?tr('Edytuj wybór (')+chosen.length+')':tr('Wybierz seriale');
 return '<button class="chooseSeries" data-act="'+(fromFilters?'filterSeries':'pickSeries')+'" aria-haspopup="dialog">'+icon('tv')+label+'</button>';
}
function render(changed){
 const variant=document.documentElement.lang+'-'+data.region;
 if($('#rows').dataset.variant!==variant){
  $('#rows').replaceChildren();$('#rows').dataset.variant=variant;
  $('#state')._controls=null;
 }
 const list=population();
 list.forEach((row,index)=>row.displayNumber=index+1);
 summary(list);
 const matches=list.filter(searchMatches);
 const shown=matches.filter(r=>statusTab==='all'||(statusTab==='seen'?done(r):!done(r)));
 $('#total').textContent=matches.length;
 $$('.tabs button,.views button').forEach(b=>{
  const active=b.dataset.key===(b.dataset.act==='view'?data.layout:statusTab);
  b.classList.toggle('active',active);b.setAttribute('aria-pressed',active);
 });
 if($('#query').value!==query)$('#query').value=query;
 $('[data-act=clear]').hidden=!query;
 $('#filter').classList.toggle('applied',!!activeCount());
 $('#filter span').hidden=!activeCount();
 $('#filter span').textContent=activeCount();
 const chips=[];
 if(savedOnly)chips.push(['home',tr('Zapisane')]);
 else if(data.collection!=='full')chips.push(['all',''+tr(collections[data.collection][0])]);
 for(const k of excludedFox())chips.push(['showFox'+k,tr('Bez ')+foxGroups[k]+' · Fox']);
 if(!savedOnly&&data.poland)chips.push(['plOff','Disney+ PL']);
 if(data.kind)chips.push(['kind',tr(types[data.kind])]);
 if((query||statusTab!=='all')&&shown.length)chips.push(['',shown.length+tr(' z ')+list.length+tr(' pozycji')]);
 const modeSwitch=!savedOnly&&modeAvailable(data)?tr('<label class="modeSwitch"><select id="optMode" aria-label="Seriale opcjonalne">')+
 Object.entries(optionalModes).map(([v,label])=>'<option value="'+v+'" '+(data.mode===v?'selected':'')+'>'+tr(label)+'</option>').join('')+'</select>'+icon('down')+'</label>':'';
 const hidden=query&&!savedOnly&&modeAvailable(data)&&['skip','custom'].includes(data.mode)?population({...data,mode:'include'}).filter(r=>r.optional&&!list.includes(r)&&searchMatches(r)&&(statusTab==='all'||(statusTab==='seen'?done(r):!done(r)))).length:0;
 const choose=modeSwitch?'<div class="seriesControls">'+modeSwitch+seriesButton(data)+'</div>':'';
 const hiddenLabel=tr('Wybierz seriale · ')+hidden+' '+(hidden===1?tr('ukryta pozycja'):hidden%10>=2&&hidden%10<=4&&Math.floor(hidden/10)!==1?tr('ukryte pozycje'):tr('ukrytych pozycji'));
 const controls=choose+(hidden&&shown.length?'<button class="link" data-act="pickSeries">'+hiddenLabel+'</button>':'')+chips.map(([act,t])=>act?'<button data-act="'+act+'" class="chip">'+t+icon('close')+'</button>':t).join('');
 if($('#state')._controls!==controls){
  $('#state').innerHTML=controls+marketSelect();
  $('#state')._controls=controls;
 }
 renderRows(shown,list,changed);
 if(!shown.length){
  if(hidden){
   $('#rows').innerHTML=tr('<div class="empty"><h2>Ukryte seriale opcjonalne</h2><p>Znalezione pozycje są poza wybranym maratonem.</p><button class="primary" data-act="pickSeries">')+hiddenLabel+'</button></div>';
   return;
  }
  const fresh=savedOnly&&!data.saved.length,finished=!query&&statusTab==='todo'&&list.length;
  $('#rows').innerHTML='<div class="empty"><h2>'+(fresh?tr('Jeszcze nic tu nie ma'):finished?tr('Maraton ukończony'):statusTab==='seen'&&!query?tr('Brak obejrzanych pozycji'):tr('Brak wyników'))+'</h2><p>'+(fresh?tr('Użyj zakładki przy tytule, aby zapisać go na później.'):finished?tr('Wszystkie pozycje w tym wyborze są już obejrzane.'):tr('Zmień wyszukiwanie lub pokaż całą oś czasu.'))+tr('</p><button class="outline" data-act="resetList">Pokaż oś czasu</button></div>');
 }
}
function panel(title,html,wide=false){
 modal.classList.toggle('wide',wide);
 inside.innerHTML='<div class="dialoghead"><h2 id="modalHeading">'+title+tr('</h2><button class="round" data-act="close" aria-label="Zamknij">')+icon('close')+'</button></div>'+html;
 if(!modal.open){$('#toast').hidden=true;modal.showModal()}
 modal.scrollTop=0;
 $('.dialoghead button').focus({preventScroll:true});
}
const refLink=k=>{
 const [author,title,url]=references[k];
 return '<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer"><strong>'+author+'</strong> · '+tr(title)+'</a>';
};
function comicHTML(c,all){
 const [ids,title,issue,when,note,ref]=c;
 return '<div class="comic"><h3>'+title+'</h3><small>'+tr(issue)+' · '+tr(when)+'</small><p>'+tr(note)+'</p>'+refLink(ref)+(all?'<button class="link" data-act="detail" data-key="'+ids.split(' ')[0]+tr('">Zobacz na osi czasu</button>'):'')+'</div>';
}
function detailLabel(r,complete){
 return complete?tr('Obejrzane'):r.season?(r.part?tr('Zaznacz cały blok'):tr('Zaznacz cały sezon')):tr('Oznacz jako obejrzane');
}
function refreshDetail(r){
 const n=count(r),complete=done(r);
 const next=r.units.find(u=>!data.seen.includes(u));
 if(r.season){
  $('.epbar span').textContent=n+' / '+r.count;
  for(const button of $$('.episodesList button')){
   const on=data.seen.includes(button.dataset.key);
   if(button.classList.contains('done')===on)continue;
   button.setAttribute('aria-pressed',on);
   button.classList.toggle('done',on);
   if(on)button.insertAdjacentHTML('afterbegin',icon('check'));
   else button.querySelector('svg')?.remove();
  }
  $('#nextEpisode').hidden=!next;
  $('#nextEpisode').textContent=next?tr('Następny do obejrzenia · Odcinek ')+next.split(':')[1]:'';
 }
 refreshSave($('#details [data-act=save]'),r);
 const toggle=$('#details [data-act=toggle]');
 const label=detailLabel(r,complete);
 setActionState(toggle,complete?tr('Cofnij oznaczenie'):label,complete);
 toggle.classList.toggle('checked',complete);
 toggle.lastElementChild.textContent=label;
 $('#details [data-act=next]').hidden=!nextItem||!complete;
}
function detail(id){
 const r=byId[id];
 const units=r.season?tr('<div class="epbar"><h3>Odcinki</h3><span></span></div><div class="episodesList">')+r.units.map((unit,i)=>
  control('episode',unit,tr('Odcinek ')+(r.start+i),String(i+r.start).padStart(2,'0'),'',false)
 ).join('')+'</div>':'';
 const linked=comicNotes.filter(c=>c[0].split(' ').includes(id));
 panel(tr('Pozycja ')+numberOf(r),'<div id="details"><img class="detailPic" alt="" src="img/'+r.pic+'.svg"><h3 class="detailTitle">'+fullName(r)+'</h3><div class="subhead"><strong>'+tr(tracks[r.track])+'</strong> · '+tr(r.type)+' · '+r.year+(r.season?'':' · '+duration(r))+'</div><div class="subhead">'+icon('calendar')+tr(' Czas akcji · ')+period(r)+'</div>'+streamingNote(r)+units+
 '<div class="focusActions">'+control('toggle',id,'',icon('check')+'<span></span>','primary',false)+saveBtn(r,'outline')+'</div>'+
 '<div class="subhead" id="nextEpisode" hidden></div>'+
 tr('<h3>Dlaczego tutaj?</h3><p>')+(localNote(r))+'</p>'+refLink(r.ref)+linked.map(c=>comicHTML(c,false)).join('')+
 '<div class="focusActions"><button class="outline" data-act="locate" data-key="'+id+'">'+icon('timeline')+tr('Pokaż na osi</button>')+'<button class="primary" data-act="next" hidden>'+icon('play')+tr('Kolejny seans</button></div></div>'));
 refreshDetail(r);
}
function chooseChapter(){
 const list=population();
 panel(tr('Wybierz etap'),chapters.map(([name],i)=>{
  const a=list.filter(r=>r.era===i);
  return a.length?'<button class="compact" data-act="jump" data-key="'+i+'">'+tr(name)+'<small>'+watched(a)+' / '+a.length+'</small>'+icon('right')+'</button>':'';
 }).join(''));
}
let picker;
function chooseSeries(fromFilters=false){
 const options=fromFilters?draft:data;
 picker={fromFilters,scroll:modal.scrollTop,options};
 // Keep search matches at the top without dropping choices outside the search.
 const groups=seriesFor(options).sort((a,b)=>Number(b.some(searchMatches))-Number(a.some(searchMatches))||a[0].title.localeCompare(b[0].title,document.documentElement.lang));
 const rows=groups.map(group=>{
  const r=group[0],seasons=[...new Set(group.map(row=>row.season))];
  const range=seasons.length>1?tr('Sezony ')+seasons[0]+'–'+seasons.at(-1):tr('Sezon ')+seasons[0];
  const episodes=group.reduce((sum,row)=>sum+row.count,0);
  return '<label class="seriesRow"><input type="checkbox" name="series" value="'+r.series+'" aria-label="'+esc(r.title)+'" '+(options.selectedSeries.includes(r.series)?'checked':'')+'>'+
   '<img src="img/'+r.pic+'.svg" alt=""><span><strong>'+esc(r.title)+'</strong><small>'+range+' · '+episodes+tr(' odc. · ')+plLabel(r)+'</small></span></label>';
 }).join('');
 const hint=options.collection==='archive'?tr('Do archiwum trafią wybrane sezony.'):tr('Do osi czasu dodamy wszystkie sezony wybranych seriali w kolejności wydarzeń.');
 const pl=options.poland?tr('<label class="pickerPL"><input type="checkbox" id="pickerPL" checked>Ukryj seriale spoza Disney+ PL</label>'):'';
 panel(tr('Seriale opcjonalne'),'<div id="seriesPicker"><p>'+hint+tr(' Postęp ukrytych tytułów zostanie zachowany.</p>')+pl+
 tr('<div class="bulk"><span id="pickedCount" aria-live="polite"></span><button class="link" data-act="pickAll">Zaznacz wszystkie</button><button class="link" data-act="pickNone">Wyczyść</button></div>')+
 '<div class="seriesList">'+rows+'</div><div class="focusActions pinned"><button class="outline" data-act="cancelSeries">'+(fromFilters?tr('Wróć'):tr('Anuluj'))+'</button><button class="primary" data-act="applySeries"></button></div></div>');
 syncPicker();
}
function syncPicker(){
 const {options,fromFilters}=picker;
 const poland=Boolean($('#pickerPL')?.checked);
 const inputs=$$('#seriesPicker input[name="series"]');
 for(const input of inputs)input.disabled=poland&&!optionalSeries.get(input.value)[0].streaming.pl;
 const enabled=inputs.filter(i=>!i.disabled),selected=enabled.filter(i=>i.checked);
 const keys=new Set(inputs.map(i=>i.value));
 const selectedSeries=options.selectedSeries.filter(id=>!keys.has(id)).concat(inputs.filter(i=>i.checked).map(i=>i.value));
 const mode=selectedSeries.length?'custom':'skip';
 const kind=selected.length&&types[options.kind]!=='Serial'?0:options.kind;
 const result={collection:options.collection,kind,mode,hiddenFox:options.hiddenFox,poland:mode==='custom'&&poland,selectedSeries};
 picker.result=result;
 $('#pickedCount').textContent=tr('Wybrano ')+selected.length+tr(' z ')+enabled.length;
 $('[data-act=pickAll]').disabled=selected.length===enabled.length;
 $('[data-act=pickNone]').disabled=!selected.length;
 const save=$('[data-act=applySeries]');
 const n=population(result).length;
 save.disabled=!n;
 save.textContent=fromFilters?tr('Pokaż wyniki (')+n+')':tr('Zapisz wybór');
}
function cancelSeries(){
 if(picker.fromFilters){
  filters(true);
  modal.scrollTop=picker.scroll;
  $('[data-act=filterSeries]')?.focus({preventScroll:true});
 }else modal.close();
 picker=null;
}
function applyOptions(options){
 if(!savedOnly)Object.assign(data,options);
 else data.kind=options.kind;
 closed.clear();
 update(false);toList();
}
inside.addEventListener('change',e=>{if(e.target.closest('#seriesPicker'))syncPicker()});
modal.addEventListener('cancel',e=>{
 if($('#seriesPicker')&&picker?.fromFilters){e.preventDefault();cancelSeries()}
});
function filters(keep=false){
 if(!keep)draft={collection:data.collection,kind:data.kind,mode:data.mode,poland:data.poland,hiddenFox:[...data.hiddenFox],selectedSeries:[...data.selectedSeries]};
 if(!keep||!$('#filterForm')){
  const choice=(act,k,name)=>control(act,k,tr(name),tr(name),'',false);
  const optional=tr('<div id="seriesFilters"><h3>Seriale opcjonalne</h3><div class="formrow modes">')+Object.entries(optionalModes).map(([k,t])=>choice('mode',k,t)).join('')+'</div><div class="seriesEdit"></div></div>'+
   control('poland','pl',tr('Ukryj seriale spoza Disney+ PL'),tr('<span></span>Ukryj seriale spoza Disney+ PL'),'plSwitch',false);
  const fox=tr('<div id="foxFilters"><h3>Filmy Foxa na osi czasu</h3><div class="foxChoices">')+Object.entries(foxGroups).map(([k,name])=>
   control('foxFilm',k,name,'<span></span>'+name+' ('+catalog.filter(r=>r.track===k).length+')','plSwitch',false)
  ).join('')+'</div></div>';
  const group=tr('<h3>Kolekcja</h3><div class="formrow">')+Object.entries(collections).map(([k,[t]])=>choice('collection',k,t)).join('')+'</div><p class="filterNote"></p>';
  panel(tr('Filtry'),'<div id="filterForm">'+(savedOnly?'':group+optional+fox)+
   tr('<h3>Format</h3><div class="formrow">')+types.map((t,i)=>choice('type',i,t)).join('')+tr('</div><div class="focusActions pinned"><button class="link" data-act="resetFilter">Wyczyść filtry</button><button class="primary" data-act="apply"></button></div></div>'));
 }
 // Leave the pressed control in place while the result count and options change.
 for(const button of $$('#filterForm button[data-key]')){
  const {act,key}=button.dataset;
  const on=act==='foxFilm'?!draft.hiddenFox.includes(key):act==='poland'?draft.poland:act==='type'?draft.kind===+key:draft[act]===key;
  if(button.getAttribute('aria-pressed')===String(on))continue;
  button.setAttribute('aria-pressed',on);
  if(button.classList.contains('plSwitch'))button.firstElementChild.innerHTML=on?icon('check'):'';
  else button.classList.toggle('active',on);
 }
 if(!savedOnly){
  const showModes=modeAvailable(draft);
  const note={
   fox:tr('13 filmów Foxa o mutantach, w tym solowe filmy o Wolverine’ie i dwie części Deadpoola.'),
   four:tr('Dwa filmy Tima Story’ego oraz niezależny reboot z 2015 roku.'),
   archive:tr('Archiwum ma osobny licznik postępu.'),
   main:tr('Filmy MCU, The Defenders Saga i produkcje Marvel Studios z osi Disney+.'),
   disney:tr('Oryginalne seriale i produkcje specjalne Marvel Studios dla Disney+, w tym animacje.'),
   legacy:tr('Starsze seriale Marvel Television są opcjonalne. Ta kolekcja pokazuje je oddzielnie.')
  }[draft.collection];
  $('.filterNote').hidden=!note;$('.filterNote').textContent=note||'';
  $('#seriesFilters').hidden=!showModes;
  $('.seriesEdit').innerHTML=seriesButton(draft,true)+(draft.mode==='custom'?'<span>'+selectedFor(draft).map(([row])=>esc(row.title)).join(', ')+'</span>':'');
  $('#foxFilters').hidden=draft.collection!=='full'||draft.mode==='only';
  $('[data-act=poland]').hidden=!(draft.collection==='legacy'||showModes&&draft.mode!=='skip'&&!(draft.mode==='only'&&draft.collection!=='full'));
 }
 const n=population(draft).length;
 $('[data-act=apply]').textContent=tr('Pokaż wyniki (')+n+')';
 $('[data-act=apply]').disabled=!n;
}
function sources(){
 const refGroup=(title,keys)=>'<h3>'+title+'</h3>'+keys.split(' ').map(refLink).join('');
 panel(tr('Źródła i metodologia'),tr('<div class="subhead">Stan na 1 stycznia 2027</div><p>Punktem wyjścia jest kolejność fabularna Disney+. Przy tytule widzisz rok premiery filmu lub pierwszego odcinka danego bloku. Ikona kalendarza oznacza czas akcji. Liczymy główną historię, pomijając krótkie retrospekcje.</p>')+
 tr('<h3>Gdzie kolejność jest umowna?</h3><p>Opcjonalne seriale Marvel Television są wplecione między filmy według powiązań fabularnych. Ze względu na ich fabułę Iron Man 3 trafia przed pilot Agentów, choć Disney+ i książka DK umieszczają go po Thor: The Dark World. Krótki Agent Carter zamyka oba sezony. I Am Groot dzielimy po pierwszym odcinku.</p>')+
 tr('<p>Osobne światy Sony i mutantów są pogrupowane tam, gdzie pomagają zrozumieć kolejne historie. Oznaczenia „ok.” wskazują przybliżony rok. Brand New Day oraz VisionQuest rozgrywają się mniej więcej równolegle. Ich kolejność odpowiada premierom.</p>')+
 tr('<h3>Jak oglądać filmy Foxa?</h3><p>Przed Deadpool & Wolverine znajdziesz trzy filmy Fantastic Four oraz trzynaście z cyklu X-Men. Oba cykle możesz wyłączyć osobno w filtrach. To proponowana kolejność oglądania osobnych światów. Zmiana roku w Days of Future Past rozpoczyna nową wersję historii mutantów. Logan trafia przed Deadpool 2, żeby uniknąć spoilera.</p>')+
 tr('<h3>Seriale opcjonalne i Disney+ PL</h3><p>Opcjonalne są starsze seriale Marvel Television spoza sagi Defenders, Legion, The Gifted, seriale internetowe oraz te bez potwierdzonej dostępności w polskim Disney+. Ich ukrycie zmienia licznik i kolejkę, ale zachowuje zaznaczenia. Kliknij „Wybierz seriale”, by dodać do osi tylko interesujące Cię tytuły. Jeden wybór obejmuje wszystkie opcjonalne sezony i bloki danego serialu. W filtrach możesz dodatkowo ukryć seriale spoza Disney+ PL. Ten filtr pozostawia wszystkie filmy i krótkie metraże.</p>')+
 tr('<h3>Gdzie obejrzeć?</h3><p>Kliknij nazwę serwisu przy tytule, aby otworzyć jego kartę. Strzałka obok pokazuje inne platformy i wyszukiwarki. Możesz zmienić kraj VOD niezależnie od języka. O dostępności i cenie decydują region konta, lokalizacja i pakiet. Serwis może wymagać osobnej opłaty.</p><p>Kolekcja „Netflix” grupuje dawne seriale tej marki. Niektóre znajdziesz dziś na Disney+.</p>')+
 tr('<h3>Co obejmuje maraton?</h3><p>W zestawie są filmy, fabularne seriale MCU, animacje, krótkie metraże i wybrane dodatki. Pomijamy dokumenty, streszczenia, programy dla przedszkolaków i powtórne montaże. W filtrach znajdziesz też oddzielne archiwum Spider-Mana. Czasy trwania są orientacyjne i zależą od wydania.</p>')+
 refGroup(tr('Chronologia i daty'),'official dk timeline order dates spy netflix eyes groot')+
 refGroup(tr('Seriale i powiązania'),'shield peggy advisor sling wrap hel whih animation xmen dead')+
 refGroup(tr('Spider-Man i Sony'),'spider sony peter bugle shorts within noir archive jp')+
 refGroup(tr('X-Men i Fantastic Four · Fox'),'fox foxOrder firstFox originsFox oneFox twoFox lastFox wolfFox daysFox apocFox darkFox newFox four surfer reboot legion gifted')+
 refGroup(tr('Najnowsze produkcje'),'born last vision visiondate encore doom')+
 refGroup(tr('Komiksy i adaptacje'),'fury laws hc prelude gauntlet verse invasion mutants altComic fourComic')+
 tr('<h3>Oprawa przewodnika</h3><button class="link" data-act="about">Grafiki, licencje i prywatność</button>'),true);
}
function settings(){
 const eps=catalog.filter(r=>r.season).reduce((s,r)=>s+count(r),0);
 panel(tr('Twój postęp'),'<h3>'+watched(catalog)+tr(' z ')+catalog.length+tr(' pozycji łącznie z archiwum</h3><p>Obejrzane odcinki: ')+eps+tr('. Zapisane pozycje: ')+data.saved.length+tr('. Każdy film, sezon lub wydzielony blok to jedna pozycja. Pasek uwzględnia też część obejrzanych odcinków.</p><div class="remember"><button role="switch" aria-checked="')+remembering+tr('" data-act="memory"><span></span>Zapamiętuj postęp na urządzeniu</button><button class="about" data-act="about" aria-label="Prywatność i licencje">i</button></div><h3>Kopia zapasowa</h3><p>')+(remembering?tr('Zmiany zapisują się w tej przeglądarce. '):tr('Trwały zapis jest wyłączony. Lista zniknie po odświeżeniu strony. '))+tr('Aby przenieść listę na inne urządzenie, zapisz kopię i wczytaj ją na drugim urządzeniu.</p><div class="formrow"><button data-act="export">')+icon('save')+tr('Pobierz kopię</button><button data-act="import">Wczytaj kopię</button></div><div class="focusActions"><button class="danger" data-act="reset">Wyzeruj postęp</button></div>'));
}
function menu(){
 panel('Plan seansów',[['home','timeline',tr('Oś czasu')],['saved','bookmark',tr('Zapisane')],['archive','film',tr('Archiwum Spider-Mana')],['comics','book',tr('Komiksy')],['sources','library',tr('Źródła i metodologia')],['about','book',tr('Prywatność i licencje')],['settings','gear',tr('Ustawienia i kopia postępu')]].map(([a,i,t])=>'<button class="compact" data-act="'+a+'">'+icon(i)+t+'</button>').join(''));
}
function resetView(){
 query='';statusTab='all';closed.clear();
}
function update(scrollToTop=true){
 modal.close();persist();render();if(scrollToTop)window.scrollTo(0,0);
}
function locate(id){
 const r=byId[id];
 if(!population().includes(r)){
  savedOnly=false;data.kind=0;data.collection=r.track==='a'?'archive':'full';
  data.hiddenFox=data.hiddenFox.filter(k=>r.track!==k);
  if(!inMarathon(r,data)){
   if(r.optional&&!r.streaming.pl)data.poland=false;
   if(data.mode==='only'&&!r.optional)data.mode=data.selectedSeries.length?'custom':'skip';
   if(!inMarathon(r,data)&&r.optional){
    data.mode='custom';
    if(!data.selectedSeries.includes(r.series))data.selectedSeries=[...data.selectedSeries,r.series];
   }
  }
 }
 resetView();update(false);
 $('#r-'+id)?.scrollIntoView({block:'center'});
 $('#r-'+id+' .info')?.focus({preventScroll:true});
}
function backup(){
 const blob=new Blob([JSON.stringify({app:key,...data},null,2)],{type:'application/json'});
 const url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download='plan-seansow-'+new Date().toISOString().slice(0,10)+'.json';
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);
}
$('#file').addEventListener('change',async e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return;
 try{
  if(f.size>1500000)throw Error();
  const raw=JSON.parse(await f.text());
  if(raw.app!==key)throw Error();
  pending=validate(raw);
  panel(tr('Wczytać kopię?'),tr('<p>Kopia zawiera ')+pending.seen.length+tr(' zaznaczeń i ')+pending.saved.length+tr(' zakładek. Zastąpi obecny postęp, zapisane tytuły i filtry.</p><div class="focusActions"><button class="outline" data-act="settings">Anuluj</button><button class="primary" data-act="restore">Wczytaj kopię</button></div>'));
 }catch{pending=null;panel(tr('Błąd odczytu'),tr('<p>Wybierz prawidłowy plik JSON z kopią postępu. Twój postęp pozostał bez zmian.</p><button class="outline" data-act="settings">Wróć</button>'))}
});
$('#state').addEventListener('change',e=>{
 if(e.target.id!=='optMode')return;
 if(e.target.value==='custom'){e.target.value=data.mode;chooseSeries();return}
 changeMode(data,e.target.value);closed.clear();persist();render();toList();
 $('#optMode')?.focus({preventScroll:true});
});
$('#query').addEventListener('input',e=>{query=e.target.value;closed.clear();render();toList()});
function scrollState(){
 $('#top').hidden=scrollY<550;
 $('#sticky').classList.toggle('floating',scrollY>0&&$('#sticky').getBoundingClientRect().top<=0);
}
window.addEventListener('scroll',scrollState,{passive:true});
window.addEventListener('storage',e=>{
 if(e.key!==storeKey&&e.key!==null)return;
 remembering=false;
 if(e.newValue)data=load();
 syncMemory();undo=null;$('#toast').hidden=true;modal.close();render();
});
let outsideDown=false;
modal.addEventListener('pointerdown',e=>{outsideDown=e.target===modal});
modal.addEventListener('click',e=>{
 if(e.target===modal&&outsideDown){
  if($('#seriesPicker'))cancelSeries();else modal.close();
 }
 outsideDown=false;
});
function toList(){const top=$('.hero').offsetTop+$('.hero').offsetHeight;if(scrollY>top)window.scrollTo(0,top)}
document.addEventListener('click',ev=>{
 const el=ev.target.closest('[data-act]');if(!el)return;
 ev.preventDefault();
 const {act,key:k}=el.dataset;
 switch(act){
  case 'top':window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});break;
  case 'close':if($('#seriesPicker'))cancelSeries();else modal.close();break;
  case 'menu':menu();break;
  case 'about':info();break;
  case 'install':install();break;
  case 'memory':memoryChoice();break;
  case 'stopMemory':{
   try{localStorage.removeItem(storeKey);remembering=false;syncMemory();modal.close();toast(tr('Usunięto zapis z tej przeglądarki'))}
   catch{modal.close();$('#warn').hidden=false}
   break;
  }
  case 'sources':sources();break;
  case 'comics':panel(tr('Komiksy a MCU'),tr('<p>Filmowe prequele uzupełniają wydarzenia na ekranie. Klasyczne serie Marvela pomagają rozpoznać inspiracje, ale mają własną chronologię.</p>')+comicNotes.map(c=>comicHTML(c,true)).join(''),true);break;
  case 'settings':settings();break;
  case 'chapters':chooseChapter();break;
  case 'saved':case 'home':case 'archive':case 'resetList':
   savedOnly=act==='saved';data.kind=0;
   if(act==='resetList'&&data.mode==='only'){data.mode=data.selectedSeries.length?'custom':'skip';data.poland=false}
   if(act==='archive'){data.collection='archive';if(data.mode==='only')data.poland=false}
   else if(!savedOnly)data.collection='full';
   resetView();update();break;
  case 'tab':statusTab=k;closed.clear();render();toList();break;
  case 'view':{
   if(data.layout===k)break;
   const top=$('#sticky').getBoundingClientRect().bottom;
   const anchor=$$('.entry').find(el=>el.getClientRects().length&&el.getBoundingClientRect().bottom>top);
   const reading=anchor&&anchor.getBoundingClientRect().top<=top;
   data.layout=k;persist();render();
   if(reading)anchor.scrollIntoView({block:'start'});
   break;
  }
  case 'clear':query='';closed.clear();render();toList();$('#query').focus({preventScroll:true});break;
  case 'next':if(nextItem){const id=nextItem.id;locate(id);detail(id)}break;
  case 'jump':resetView();update(false);$('#g-'+k)?.scrollIntoView();break;
  case 'fold':closed.has(+k)?closed.delete(+k):closed.add(+k);render();break;
  case 'where':whereToWatch(k);break;
  case 'detail':detail(k);break;
  case 'locate':savedOnly=false;locate(k);break;
  case 'episode':setDone(byId[k.split(':')[0]],k);break;
  case 'toggle':setDone(byId[k]);break;
  case 'save':bookmark(byId[k]);break;
  case 'filter':filters();break;
  case 'collection':
   draft.collection=k;
   if(['legacy','fox','four'].includes(k))draft.kind=0;
   if(draft.mode==='only'&&draft.poland&&k!=='full')draft.poland=false;
   filters(true);break;
  case 'mode':if(k==='custom'){chooseSeries(true);break}changeMode(draft,k);filters(true);break;
  case 'poland':draft.poland=!draft.poland;filters(true);break;
  case 'foxFilm':{
   const on=draft.hiddenFox.includes(k);
   draft.hiddenFox=on?draft.hiddenFox.filter(s=>s!==k):[...draft.hiddenFox,k];
   filters(true);break;
  }
  case 'showFoxf':case 'showFoxq':data.hiddenFox=data.hiddenFox.filter(t=>t!==act.slice(-1));update(false);toList();break;
  case 'pickSeries':chooseSeries();break;
  case 'filterSeries':chooseSeries(true);break;
  case 'pickAll':case 'pickNone':
   for(const input of $$('#seriesPicker input[name="series"]:enabled'))input.checked=act==='pickAll';
   syncPicker();break;
  case 'cancelSeries':cancelSeries();break;
  case 'applySeries':{
   const {result,fromFilters}=picker;
   picker=null;
   applyOptions(result);
   if(!fromFilters)$('#state .chooseSeries')?.focus({preventScroll:true});
   break;
  }
  case 'plOff':data.poland=false;update(false);toList();break;
  case 'type':draft.kind=+k;filters(true);break;
  case 'resetFilter':draft={collection:'full',kind:0,mode:'skip',poland:false,hiddenFox:[],selectedSeries:[...data.selectedSeries]};filters(true);break;
  case 'apply':applyOptions(draft);break;
  case 'kind':data.kind=0;closed.clear();update(false);toList();break;
  case 'all':data.collection='full';closed.clear();update(false);toList();break;
  case 'undo':if(undo){Object.assign(data,undo);undo=null;$('#toast').hidden=true;persist();render()}break;
  case 'export':backup();break;
  case 'import':$('#file').click();break;
  case 'restore':if(pending){const before=data;data=pending;pending=null;savedOnly=false;resetView();update();toast(tr('Wczytano kopię'),before)}break;
  case 'reset':panel(tr('Wyzerować postęp?'),tr('<p>Usuniesz wszystkie oznaczenia obejrzanych filmów i odcinków, również w archiwum. Zachowasz zakładki i ustawienia.</p><div class="focusActions"><button class="outline" data-act="settings">Anuluj</button><button class="danger" data-act="confirm">Wyzeruj postęp</button></div>'));break;
  case 'confirm':{const before={seen:data.seen};data={...data,seen:[]};resetView();update();toast(tr('Wyzerowano postęp'),before)}break;
 }
});
syncMemory();
render();
scrollState();
// Preserve in-memory progress during language changes, even with browser storage turned off.
function languageNavigation(){
 const menu=$('.langMenu'),summary=menu.querySelector('summary');
 const root=new URL('.',document.baseURI);
 const local=location.protocol==='file:';
 const initial=lang;
 $('base').href=root.href;
 const languageURL=code=>new URL(code==='pl'?'./':code+'/',root).href;
 const addressLang=()=>{
  if(local)return languages.find(c=>'#lang='+c===location.hash)||initial;
  return languages.find(c=>languageURL(c)===new URL('.',location.href).href)||initial;
 };
 const statics=[];
 const keys=new Map(Object.keys(ui).filter(k=>!k.includes('<')&&!k.includes('>')).map(k=>[tr(k).trim(),k.trim()]));
 // Resolve short labels shared with headings or transient notifications.
 for(const k of ['Oś czasu','Zapisane','Postęp oglądania'])keys.set(tr(k),k);
 // A static label can contain a counter or icon. Keep its child elements intact.
 function remember(node,field){
  const original=node[field],id=keys.get(original.trim());
  if(!id||!ui[id])return;
  statics.push(()=>{node[field]=original.replace(original.trim(),tr(id))});
 }
 for(const element of $$('header, .hero, .toolbar, #warn, #rows, footer, #top')){
  const walker=document.createTreeWalker(element,NodeFilter.SHOW_TEXT);
  if(element.id!=='rows')while(walker.nextNode()){
   if(!walker.currentNode.parentElement.closest('.langMenu,h1,#upcoming,#score'))remember(walker.currentNode,'nodeValue');
  }
  for(const node of [element,...element.querySelectorAll('[title],[placeholder],[aria-label]')]){
   if(node.closest('.langMenu'))continue;
   for(const name of ['title','placeholder','aria-label']){
    const attr=node.getAttributeNode(name);
    if(attr)remember(attr,'value');
   }
  }
 }
 const setMeta=(field,value)=>{
  const tag=document.querySelector('meta[name="'+field+'"],meta[property="'+field+'"]');
  if(tag)tag.content=value;
 };
 const structured=$('script[type="application/ld+json"]');
 const baseList=JSON.parse(structured.textContent);
 const isPublic=$('meta[name="robots"]').content.startsWith('index,');
 function metadata(){
  const page=pages[lang];
  document.title=page.title;
  for(const key of ['description','og:description','twitter:description'])setMeta(key,page.description);
  for(const key of ['og:title','twitter:title'])setMeta(key,page.title);
  setMeta('og:locale',page.locale);
  const others=languages.filter(c=>c!==lang);
  $$('meta[property="og:locale:alternate"]').forEach((tag,i)=>tag.content=pages[others[i]].locale);
  if(!local&&isPublic){
   let canonical=$('link[rel="canonical"]');
   if(!canonical){
    canonical=document.createElement('link');canonical.rel='canonical';document.head.append(canonical);
    for(const c of [...languages,'x-default']){
     const l=document.createElement('link');l.rel='alternate';l.hreflang=c;
     l.href=languageURL(c==='x-default'?'pl':c);document.head.append(l);
    }
   }
   canonical.href=languageURL(lang);
   setMeta('og:url',canonical.href);
   setMeta('og:image',new URL('share/'+lang+'.png',root).href);
   setMeta('twitter:image',new URL('share/'+lang+'.png',root).href);
   setMeta('og:image:alt',page.title);setMeta('twitter:image:alt',page.title);
   baseList.url=canonical.href;
   baseList.isPartOf.url=languageURL('pl');
   baseList.image=new URL('share/'+lang+'.png',root).href;
  }
  Object.assign(baseList,{name:page.title,description:page.description,inLanguage:lang});
  baseList.mainEntity.name=tr('Kolejność oglądania');
  const defaults=catalog.filter(r=>r.track!=='a'&&inMarathon(r,empty()));
  baseList.mainEntity.itemListElement.forEach((v,i)=>{
   const r=defaults[i];v.name=fullName(r)+(r.title==='Fantastic Four'?'':' ('+r.year+')');
  });
  structured.textContent=JSON.stringify(baseList);
 }
 const pickerLinks=$$('.langMenu a');
 function apply(code){
  menu.open=false;
  if(modal.open)modal.close();
  lang=code;document.documentElement.lang=lang;
  statics.forEach(draw=>draw());
  summary.setAttribute('aria-label',tr('Wybierz język'));
  summary.title=tr('Język');summary.querySelector('b').textContent=lang.toUpperCase();
  for(const link of pickerLinks){
   if(link.dataset.lang===lang)link.setAttribute('aria-current','page');
   else link.removeAttribute('aria-current');
  }
  const page=pages[lang];
  $('.guide h2').textContent=page.heading;
  $$('.guide p').forEach((el,i)=>el.textContent=page.guide[i]);
  $$('footer a[data-legal]').forEach(a=>{a.setAttribute('href',legalLinks()[a.dataset.legal]);a.hreflang=lang==='pl'?'pl':'en'});
  for(const r of catalog)r.search=simplify([fullName(r),r.pl,r.year,r.period,tr(r.period),tr(r.type),tracks[r.track],r.season?'S'+r.season:'',r.type].join(' '));
  $('#toast').hidden=true;
  metadata();render();scrollState();
 }
 for(const link of pickerLinks){
  const code=link.dataset.lang;
  if(local)link.href=new URL('index.html',languageURL(code)).href;
  link.addEventListener('click',ev=>{
   if(ev.button!==0||ev.metaKey||ev.ctrlKey||ev.altKey||ev.shiftKey)return;
   ev.preventDefault();menu.open=false;
   if(code!==lang){
    const target=local?'#lang='+code:languageURL(code);
    try{history.pushState(null,'',target)}catch{location.hash='lang='+code}
    apply(code);
   }
   summary.focus({preventScroll:true});
  });
 }
 window.addEventListener('popstate',()=>{if(addressLang()!==lang)apply(addressLang())});
 document.addEventListener('click',ev=>{if(!menu.contains(ev.target))menu.open=false});
 menu.addEventListener('keydown',ev=>{if(ev.key==='Escape'){menu.open=false;summary.focus()}});
 menu.addEventListener('focusout',ev=>{if(ev.relatedTarget&&!menu.contains(ev.relatedTarget))menu.open=false});
 if(addressLang()!==lang)apply(addressLang());else metadata();
}
languageNavigation();
