const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const code=name=>fs.readFileSync('strona/'+name,'utf8');
const {catalog,chapters,tracks,references,comicNotes,inMarathon}=vm.runInNewContext(code('catalog.js')+code('sources.js')+';({catalog,chapters,tracks,references,comicNotes,inMarathon})');
new vm.Script(code('app.js'));
const find=id=>catalog.find(r=>r.id===id);
const ids=new Set();
let last=-1;
for(const r of catalog){
 assert(!ids.has(r.id),r.id);
 ids.add(r.id);
 assert(chapters[r.era]&&r.era>=last,r.id);
 last=r.era;
 assert(r.title&&r.year&&r.period&&tracks[r.track]&&r.note&&references[r.ref],r.id);
 assert(r.season?r.start>=1&&r.end>=r.start:r.minutes>0,r.id);
 assert.ok(fs.statSync('strona/img/'+r.pic+'.svg').size>1000);
}
for(const [list,,,,,key] of comicNotes){
 assert(references[key]);
 for(const id of list.split(' '))assert(find(id));
}
const eps=list=>list.reduce((total,x)=>total+(x.season?x.count:0),0);
const nf=catalog.filter(x=>x.track==='n');
assert.equal(nf.length,13);
assert.equal(eps(nf),161);
assert.equal(nf.map(x=>x.id).join(' '),'dd jj dd2 lc if def pun jj2 lc2 if2 dd3 pun2 jj3');
function checkSeasons(title,counts){
 const rows=catalog.filter(x=>x.title===title);
 counts.forEach((n,i)=>{
  const episodes=rows.filter(x=>x.season===i+1).flatMap(x=>Array.from({length:x.count},(_,j)=>j+x.start));
  assert.equal(episodes.join(','),Array.from({length:n},(_,j)=>j+1).join(','));
 });
}
checkSeasons('Agents of S.H.I.E.L.D.',[22,22,22,22,22,13,13]);
checkSeasons('I Am Groot',[5,5]);
checkSeasons('What If…?',[9,9,8]);
checkSeasons('Daredevil: Born Again',[9,8]);
checkSeasons('Agent Carter',[8,10]);
checkSeasons('スパイダーマン',[41]);
for(const sequence of ['shield thor2 shield-b cap2 shield-c','groot guardians2 groot-b','shield2-b ultron shield2-c ant dd2','shield3 civil shield3-b','shield4 sling shield4-b','shield5 inf shield5-b','spider spider2 spider3 amazing amazing2 no','end loki wanda agatha vision doom','born cap4 thunder born2 day doom']){
 let n=0;
 for(const id of sequence.split(' ')){assert(find(id).num>n);n=find(id).num}
}
for(const [,,url] of Object.values(references))assert.equal(new URL(url).protocol,'https:');
const main=catalog.filter(r=>r.track!=='a');
assert.equal(main.filter(r=>r.type==='Film'&&r.track==='m').length,39);
console.log({marathon:main.length,episodes:eps(main),archive:catalog.length-main.length,referenceURLs:new Set(Object.values(references).map(v=>v[2])).size,comics:comicNotes.length});

const modeList=(mode,poland=false)=>main.filter(r=>inMarathon(r,{mode,poland}));
assert.equal(modeList('include').length,157);
assert.equal(modeList('skip').length,122);
assert.equal(modeList('only').length,35);
assert.equal(modeList('include',true).length,144);
for(const row of catalog){
 assert.notEqual(inMarathon(row,{mode:'skip'}),inMarathon(row,{mode:'only'}));
 if(!row.season||row.track==='n'||row.track==='d')assert(!row.optional);
 if(row.streaming?.url)assert.equal(new URL(row.streaming.url).protocol,'https:');
}
for(const id of ['shield','shield-b','shield7','sling','run','run2','run3','hel','cloak','cloak2','noir','whih','bugle']){
 assert(find(id).optional,id);
}
assert(modeList('only',true).includes(find('shield')));
assert(!modeList('only',true).includes(find('noir')));
assert(find('nineties1').streaming.pl&&!find('nineties2').streaming.pl);
assert(!find('jpfilm').optional);

const custom=(selectedSeries,poland=false,hiddenFox=[])=>main.filter(r=>inMarathon(r,{collection:'full',mode:'custom',selectedSeries,poland,hiddenFox}));
assert.equal(custom([]).length,122);
const shield=custom(['shield']);
assert.equal(shield.length,136);
assert.equal(shield.filter(r=>r.optional).length,14);
assert.equal(eps(shield.filter(r=>r.optional)),136);
assert(shield.filter(r=>r.optional).every(r=>r.title==='Agents of S.H.I.E.L.D.'));
assert(!shield.includes(find('sling')));
assert.equal(shield.filter(r=>['shield','thor2','shield-b','cap2','shield-c'].includes(r.id)).map(r=>r.id).join(' '),'shield thor2 shield-b cap2 shield-c');
assert.equal(custom(['shield','run','noir'],true).map(r=>r.id).join(),shield.map(r=>r.id).join());
assert.equal(custom(['run','cloak','noir','hel']).filter(r=>r.optional).length,7);
assert.equal(custom(['legion','gifted'],true).length,127);
assert.equal(new Set(main.filter(r=>r.optional).map(r=>r.series)).size,12);
checkSeasons('Legion',[8,11,8]);
checkSeasons('The Gifted',[13,16]);
assert.equal(main.filter(r=>r.track==='f').map(r=>r.id).join(' '),'fxfirst fxorigins fxone fxtwo fxlast fxwolf fxdays fxapoc fxdark dead logan dead2 fxnew');
assert.equal(main.filter(r=>r.track==='q').map(r=>r.year).join(' '),'2005 2007 2015');
assert.equal(custom([],false,['f','q']).length,106);
assert.equal(custom(['shield'],false,['q']).length,133);
assert(custom([],false,['f','q']).includes(find('dead3')));
assert(custom([],false,['f','q']).includes(find('fantastic')));
assert(main.filter(r=>['f','q'].includes(r.track)).every(r=>r.num<find('dead3').num));
const app=code('app.js');
// Nagłówki etapów to oficjalne nazwy sag i faz, a ich układ nie zmienia kolejności oglądania.
for(const [name] of chapters)assert(/^The Infinity Saga: Phase (One|Two|Three)$|^The Multiverse Saga: Phase (Four|Five|Six)$|^Sony Pictures: |^20th Century Fox: |^Archiwum Spider-Mana$/.test(name),name);
for(const [id,phase] of [['cap','One'],['av','One'],['ultron','Two'],['civil','Three'],['end','Three'],['eternals','Four'],['no','Four'],['strange2','Four'],['marvels','Five'],['thunder','Five'],['fantastic','Six'],['doom','Six']])assert(chapters[find(id).era][0].endsWith('Phase '+phase),id);
// No Way Home jest filmem MCU, więc przerywa sekcję Sony bez zmiany kolejności oglądania.
assert.equal(['venom2','no','bugle2','venom3','noir','strange2'].map(id=>chapters[find(id).era][0].split(': ')[1]).join(),'Spider-Man,Phase Four,Phase Four,Spider-Man,Spider-Man,Phase Four');
assert(find('venom2').num+1===find('no').num&&find('no').num<find('venom3').num);
const vmData=vm.runInNewContext(code('catalog.js')+code('i18n.js')+app.slice(app.indexOf('const simplify='),app.indexOf('const storeKey='))+';({validate,empty,collections,deviceLang,deviceRegion})');
const old=vmData.validate({seen:['logan:1','shield:1'],saved:['fxdays','shield'],mode:'skip'});
assert.equal(old.seen.join(','),'logan:1,shield:1');
assert.equal(old.selectedSeries.length,0);
assert.equal(old.hiddenFox.length,0);
const restored=vmData.validate({...old,selectedSeries:['shield','bogus','shield','run'],hiddenFox:['z','f'],mode:'custom'});
assert.equal(restored.selectedSeries.join(' '),'shield run');
assert.equal(restored.hiddenFox.join(' '),'f');
assert.deepEqual(vmData.validate(JSON.parse(JSON.stringify(restored))),restored);
assert.equal(main.filter(vmData.collections.fox[1]).length,13);
assert.equal(main.filter(vmData.collections.four[1]).length,3);
console.log('Verified custom series, PL visibility, backups, X-Men and Fantastic Four.');
// Only official title links and user-initiated searches are bundled here.
const {vodFor}=vm.runInNewContext(code('catalog.js')+code('regional.js')+';({vodFor})');
const vodDomains=new Set([
 'www.netflix.com','www.primevideo.com','www.disneyplus.com','www.hbomax.com',
 'tv.apple.com','www.rakuten.tv','pilot.wp.pl','player.pl','www.youtube.com',
 'upflix.pl','www.google.com','www.hulu.com','tubitv.com','www.movistarplus.es',
 'www.itv.com','www.nowtv.com','www.joyn.de'
]);
for(const r of catalog){
 const {links,search,guides}=vodFor(r);
 assert.equal(guides.length,2,r.id);
 assert(guides.every(([k])=>k==='search')&&search.every(([k])=>k==='search'));
 for(const name of ['Netflix','Prime Video','Apple TV']){
  assert.equal([...links,...search].filter(l=>l[1]===name).length,1,r.id);
 }
 if(r.season)assert.equal(links.some(l=>l[1]==='Disney+'),r.streaming.pl,r.id);
}
assert.equal(vodFor(find('day')).links[0][1],'Netflix');
assert.equal(vodFor(find('noir')).links[0][1],'Prime Video');
assert.equal(vodFor(find('noir')).links[0][0],'stream');
assert(vodFor(find('iron')).links.some(l=>l[1]==='Prime Video'&&l[0]==='card'));
assert(vodFor(find('spider')).links.some(l=>l[1]==='HBO Max'&&l[0]==='card'));
assert.equal(vodFor(find('sling')).links.length,6);
assert.equal(vodFor(find('bugle3')).links.length,0);
assert(!vodFor(find('nineties2')).links.length);
assert.equal(vodFor(find('shield4-b')).links[0][2],vodFor(find('shield')).links[0][2]);
assert.notEqual(vodFor(find('four05')).links[0][2],vodFor(find('four15')).links[0][2]);
assert.notEqual(vodFor(find('cap')).links[0][2],vodFor(find('carter')).links[0][2]);
// Skrót przy tytule ma ▶ w każdym kraju, także gdy znamy tylko kartę tytułu (card).
assert(code('app.js').includes("quick?icon('play')+esc("),'ikona play przy każdym skrócie VOD');
assert(!/justwatch\.com|themoviedb|\.webp\b|amzn1\.dv\.gti/.test(code('catalog.js')+code('regional.js')+code('app.js')+code('i18n.js')));
// The same timeline is available in all four languages. The VOD region is independent.
const bundle=vm.runInNewContext(['catalog.js','regional.js','i18n.js'].map(code).join('\n')+';({catalog,markets,vodFor,localCards,languages,pages,ui,noteTranslations,translate})');
assert.equal(bundle.languages.join(','),'pl,en,de,es');
assert.equal(Object.keys(bundle.markets).join(','),'pl,us,uk,de,es');
for(const [key,words] of Object.entries(bundle.ui)){
 assert(words.length===3&&words.every(t=>typeof t==='string'&&t.trim()),key);
}
for(const r of catalog){
 const texts=bundle.noteTranslations[r.id];
 assert(texts?.length===3&&texts.every(t=>typeof t==='string'&&t.trim()),r.id);
}
const displayed=main.filter(r=>inMarathon(r,vmData.empty()));
assert.equal(displayed.length,122);
const titles=new Set(),descriptions=new Set();
for(const language of bundle.languages){
 const html=code((language==='pl'?'':language+'/')+'index.html');
 const page=bundle.pages[language];
 assert(html.includes('<html lang="'+language+'">'));
 assert(html.includes('<title>'+page.title+'</title>'));
 assert(html.includes('<meta name="description" content="'+page.description+'">'));
 // Opis pod listą jest w statycznym HTML-u, a tytuł i opis mieszczą się w wyniku Google.
 assert(page.title.length<=60&&page.description.length<=155,language);
 for(const text of [page.heading,page.lead,...page.guide.flat()])assert(html.includes('>'+text.replaceAll('&','&amp;')+'<'),text);
 assert(html.includes('property="og:locale" content="'+page.locale+'"'));
 assert(html.includes('name="twitter:title"')&&html.includes('property="og:description"'));
 assert(html.includes('name="robots" content="'+(true?'index,follow':'noindex,nofollow')));
 assert(html.includes('<base href="'+(language==='pl'?'./':'../')+'">'));
 assert.equal((html.match(/data-lang="/g)||[]).length,4);
 titles.add(page.title);
 descriptions.add(page.description);
 const schema=JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
 assert.equal(schema.inLanguage,language);
 assert.equal(schema.mainEntity.numberOfItems,displayed.length);
 assert.equal((html.match(/<li>/g)||[]).length,displayed.length);
 schema.mainEntity.itemListElement.forEach((v,i)=>{
  assert.equal(v.position,i+1);
  assert(v.name.startsWith(displayed[i].title),displayed[i].id);
 });
}
assert.equal(titles.size,4);
assert.equal(descriptions.size,4);
const hosts=vodDomains;
// Język i region VOD wynikają z ustawień urządzenia; bez dopasowania angielski i katalog USA.
for(const [tags,lang,region] of [[['pl-PL'],'pl','pl'],[['de-AT','en'],'de','de'],[['en-GB'],'en','uk'],[['en-US'],'en','us'],[['en'],'en','us'],[['es-419','en'],'es','es'],[['fr-FR','pl'],'pl','pl'],[['fr-FR'],'en','us'],[[],'en','us']]){
 assert.equal(vmData.deviceLang(tags),lang,tags.join());
 assert.equal(vmData.deviceRegion(tags),region,tags.join());
}
assert.equal(vmData.empty().region,'us');
assert.equal(vmData.validate({...vmData.empty(),region:'unknown'}).region,'us');
for(const part of ["const langKey='plan-seansow-lang-v1';","try{localStorage.setItem(langKey,code)}catch{}\n   if(code!==lang){","localStorage.getItem(langKey)"])assert(code('app.js').includes(part),part);
for(const region of Object.keys(bundle.markets)){
 let full=0,clips=0;
 const urls=new Map();
 assert.equal(vmData.validate({...vmData.empty(),region}).region,region);
 for(const r of bundle.catalog){
  const {links,search,guides}=bundle.vodFor(r,region);
  assert(guides.length>0&&guides.every(l=>['search','guide'].includes(l[0])),r.id);
  assert(guides.some(l=>new URL(l[2]).searchParams.get('gl')===(region==='uk'?'gb':region)),r.id);
  const all=[...links,...search,...guides];
  for(const name of ['Netflix','Prime Video'])assert(all.some(l=>l[1]===name),r.id);
  for(const [kind,name,url] of all){
   const u=new URL(url);
   assert(u.protocol==='https:'&&hosts.has(u.hostname)&&name&&!u.username&&!u.password&&!u.port,url);
   assert(!/utm_|affiliate|justwatch_tv|click\.justwatch|[<>"\s]/i.test(url),url);
   if(region!=='pl')assert(!/\/pl-pl\/|\/-\/pl\/|\.pl\//.test(url),url);
   if(kind==='search')assert(u.searchParams.get('q')||u.searchParams.get('phrase')||u.searchParams.get('term'),url);
  }
  for(const [k,n,url,,limit] of links){
   assert(['card','stream','free','ads','rent','buy','store','addon','clip'].includes(k),r.id);
   assert(!limit||r.season<=limit,r.id);
   assert(!url.includes('/search')&&!url.includes('justwatch.com'),url);
   const id=r.series||r.id;
   assert(!urls.has(url)||urls.get(url)===id,url);
   urls.set(url,id);
  }
  if(links.some(l=>l[0]!=='clip'))full++;
  else if(links.length)clips++;
 }
 assert.equal(full,({pl:151,us:168,uk:168,de:165,es:165})[region]);
 assert.equal(clips,3);
 console.log(region,{titlePages:full,clips,checkingOnly:catalog.length-full-clips,directUrls:urls.size});
}
assert(bundle.vodFor(find('spider'),'uk').links.some(l=>l[1]==='Netflix'));
assert(bundle.vodFor(find('iron'),'es').links.some(l=>l[1]==='Netflix'&&l[0]==='card'));
assert(bundle.vodFor(find('iron'),'es').links.some(l=>l[1]==='Movistar Plus+'));
assert(bundle.vodFor(find('run'),'uk').links.some(l=>l[1]==='ITVX'));
assert(bundle.vodFor(find('hel'),'us').links.some(l=>l[1]==='Hulu'));
assert(bundle.vodFor(find('iron'),'de').links.some(l=>l[1]==='Joyn'));
// Operator branding, legal pages, install metadata and web fonts.
const legal=require('./locales/legal.cjs');
assert.equal(legal.pages.length,4);
for(const language of bundle.languages){
 const html=code((language==='pl'?'':language+'/')+'index.html');
 const schema=JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
 assert.equal(schema.publisher.name,legal.operator.name);
 assert.equal(schema.publisher.url,'https://baxy.it/');
 assert(html.includes('<meta name="author" content="BAXY IT">'));
 assert(html.includes('<a class="by" href="https://baxy.it/"')&&html.includes('<img alt="BAXY IT" src="baxy.svg"'));
 assert(html.includes('<link rel="manifest" href="site.webmanifest">')&&html.includes('<link rel="apple-touch-icon" href="apple-touch-icon.png">'));
 legal.paths(language).forEach((href,i)=>assert(html.includes('<a data-legal="'+i+'" hreflang="'+(language==='pl'?'pl':'en')+'" href="'+href+'">'),language+' '+href));
 assert(!html.includes('.ttf'));
}
for(const page of legal.pages){
 const html=code(page.path+'index.html');
 assert(html.includes('<html lang="'+page.lang+'">')&&html.includes('<title>'+page.title+'</title>'),page.path);
 assert(html.includes('<base href="'+'../'.repeat(page.path.split('/').length-1)+'">'),page.path);
 assert.equal((html.match(/<!-- PAGE-URLS -->/g)||[]).length,1,page.path);
 assert.equal((html.match(/<h1>/g)||[]).length,1,page.path);
 for(const fact of [legal.operator.name,legal.operator.krs,legal.operator.nip,legal.operator.email,legal.operator.court,legal.operator.capital[page.lang]])assert(fact&&html.includes(fact),page.path+' '+fact);
 assert(!/<script|noindex/.test(html),page.path);
 assert(legal.pages.some(other=>other.kind===page.kind&&other.lang!==page.lang));
}
assert(code('polityka-prywatnosci/index.html').includes('plan-seansow-local-v1')&&code('app.js').includes("storeKey='plan-seansow-local-v1'"));
for(const key of ['Projekt','Regulamin','Polityka prywatności'])assert(bundle.ui[key],key);
assert(code('app.js').includes('legalLinks()')&&code('app.js').includes("$$('footer a[data-legal]')"));
for(const page of legal.pages.filter(p=>p.kind==='terms'))assert(/MIT/.test(code(page.path+'index.html'))&&!/Odpowiadamy|bez naszej wiedzy/.test(code(page.path+'index.html')));
for(const page of legal.pages.filter(p=>p.kind==='privacy'))assert(/odrębny administrator|separate controller/.test(code(page.path+'index.html')),page.path);
const manifest=JSON.parse(code('site.webmanifest'));
assert(manifest.name&&manifest.start_url==='./'&&manifest.icons.length===3);
for(const icon of manifest.icons){
 const png=fs.readFileSync('strona/'+icon.src);
 assert.equal(png.readUInt32BE(16)+'x'+png.readUInt32BE(20),icon.sizes,icon.src);
}
assert.equal(fs.readFileSync('strona/apple-touch-icon.png').readUInt32BE(16),180);
for(const font of ['Anton','Inter']){
 assert.equal(fs.readFileSync('strona/fonts/'+font+'.woff2').toString('latin1',0,4),'wOF2');
 assert(code('style.css').includes('url(fonts/'+font+'.woff2) format("woff2")')&&fs.existsSync('strona/fonts/'+font+'-OFL.txt'));
}
assert(!code('style.css').includes('.ttf')&&fs.statSync('strona/baxy.svg').size>500&&!code('baxy.svg').includes('<text'));
// Plik weryfikacji Google Search Console: usunięcie go odbiera dostęp do usługi.
assert.equal(code('google84854247fca0dc7f.html').trim(),'google-site-verification: google84854247fca0dc7f.html');
// Przycisk dodania do ekranu głównego: ukryty w HTML, odsłaniany przez app.js (iOS albo beforeinstallprompt).
for(const f of ['index.html','en/index.html','de/index.html','es/index.html'])assert(/<button data-act="install" id="install" hidden>/.test(code(f)),f);
for(const key of ['Dodaj do ekranu głównego',...code('app.js').match(/tr\('<ol class="steps">[^']+'\)/g).map(m=>m.slice(4,-2))])assert(bundle.ui[key],key);
for(const part of ["case 'install':install();break;",'beforeinstallprompt','appinstalled','navigator.standalone','(display-mode: standalone)','const ask=installPrompt;installPrompt=null;'])assert(code('app.js').includes(part),part);
// Zapis postępu jest zawsze włączony: nie ma przełącznika ani ścieżki, która go wyłącza.
for(const f of ['index.html','en/index.html','de/index.html','es/index.html','app.js'])for(const part of ['data-act="memory"','role="switch"','stopMemory','remembering','class="remember"'])assert(!code(f).includes(part),f+' '+part);
assert(code('app.js').includes("function persist(){\n try{localStorage.setItem(storeKey,JSON.stringify(data));$('#warn').hidden=true}\n catch{$('#warn').hidden=false}\n}"));
for(const key of ['Zapamiętuj postęp na urządzeniu','Wyłączyć zapisywanie?','Trwały zapis jest wyłączony. Lista zniknie po odświeżeniu strony. '])assert(!bundle.ui[key],key);
for(const page of legal.pages){
 const text=code(page.path+'index.html');
 assert(!/włączysz zapis|Po włączeniu przełącznika|na życzenie użytkownika, zapisywania|Usuń lokalny zapis|turn saving on|When you turn on|saving turned on/.test(text),page.path);
 if(page.kind==='privacy')assert(/art\. 399 ust\. 3|Article 399\(3\)/.test(text)&&/Wyzeruj postęp|Reset progress/.test(text)&&text.includes('plan-seansow-lang-v1'),page.path);
}
assert(!/only after the visitor turns saving on/.test(fs.readFileSync('README.md','utf8')));
console.log('Verified four languages, metadata, default order, all title/region combinations and saved region, branding and legal pages.');
