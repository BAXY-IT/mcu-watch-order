// Run with Node.js. The source template and the translation dictionary share the Polish base strings.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const dir=path.join(__dirname,fs.existsSync(path.join(__dirname,'strona'))?'strona':'dist');
const pub=dir.endsWith('strona');
const template=fs.readFileSync(path.join(__dirname,'locales','template.html'),'utf8');
const legal=require('./locales/legal.cjs');
const read=f=>fs.readFileSync(path.join(dir,f),'utf8');
const {catalog,chapters,inMarathon,pages,translate,languages}=vm.runInNewContext(read('catalog.js')+read('i18n.js')+';({catalog,chapters,inMarathon,pages,translate,languages})');
const names={pl:'Polski',en:'English',de:'Deutsch',es:'Español'};
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const root=code=>code==='pl'?'./':code+'/';
const main=catalog.filter(r=>r.track!=='a'&&inMarathon(r,{collection:'full',mode:'skip',hiddenFox:[],poland:false}));
const script=o=>JSON.stringify(o).replaceAll('<','\\u003c');
for(const code of languages){
 const t=s=>translate(s,code),d=pages[code],active=code.toUpperCase();
 const display=r=>r.title+(r.season?' · '+t('Sezon')+' '+r.season:'')+(r.part?' · '+t('Odc.')+' '+r.start+(r.end===r.start?'':'–'+r.end):'')+' ('+r.year+')';
 const list=main.map((r,i)=>({'@type':'ListItem',position:i+1,name:display(r)}));
 const structured={'@context':'https://schema.org','@type':'CollectionPage',name:d.title,description:d.description,inLanguage:code,isPartOf:{'@type':'WebSite',name:d.brand},publisher:{'@type':'Organization',name:legal.operator.name,url:legal.operator.url},mainEntity:{'@type':'ItemList',name:t('Kolejność oglądania'),numberOfItems:list.length,itemListOrder:'https://schema.org/ItemListOrderAscending',itemListElement:list}};
 const head=[
  '<base href="'+(code==='pl'?'./':'../')+'">',
  '<title>'+esc(d.title)+'</title>',
  '<meta name="description" content="'+esc(d.description)+'">',
  '<meta name="robots" content="'+(pub?'index,follow,max-image-preview:large,max-snippet:-1':'noindex,nofollow,noarchive')+'">',
  '<meta name="color-scheme" content="dark">',
  '<meta name="author" content="BAXY IT">',
  '<meta name="application-name" content="'+esc(d.brand)+'">',
  '<meta property="og:type" content="website">',
  '<meta property="og:site_name" content="'+esc(d.brand)+'">',
  '<meta property="og:title" content="'+esc(d.title)+'">',
  '<meta property="og:description" content="'+esc(d.description)+'">',
  '<meta property="og:locale" content="'+d.locale+'">',
  ...languages.filter(k=>k!==code).map(k=>'<meta property="og:locale:alternate" content="'+pages[k].locale+'">'),
  '<meta name="twitter:card" content="'+(pub?'summary_large_image':'summary')+'">',
  '<meta name="twitter:title" content="'+esc(d.title)+'">',
  '<meta name="twitter:description" content="'+esc(d.description)+'">',
  '<noscript><style>header nav,.tools button,.sticky,.stats,.hero .actions,footer button{display:none!important}.hero{min-height:0!important}.hero .intro{padding:76px 0 0!important}</style></noscript>',
  '<!-- PAGE-URLS -->',
  '<script type="application/ld+json">'+script(structured)+'</script>'
 ].join('\n');
 const picker='<details class="langMenu"><summary aria-label="'+esc(t('Wybierz język'))+'" title="'+esc(t('Język'))+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg><b>'+active+'</b><i data-i="down"></i></summary><div>'+
 languages.map(k=>'<a href="'+root(k)+'" data-lang="'+k+'" lang="'+k+'" hreflang="'+k+'"'+(code===k?' aria-current="page"':'')+'>'+names[k]+'</a>').join('')+'</div></details>';
 const order=chapters.map(([name,time],i)=>{
  const items=main.filter(r=>r.era===i);
  if(!items.length)return '';
  return '<section><h2>'+esc(t(name))+' <small>'+esc(t(time))+'</small></h2><ol start="'+(main.indexOf(items[0])+1)+'">'+items.map(r=>'<li>'+esc(display(r))+'</li>').join('')+'</ol></section>';
 }).join('\n');
 const guide='<section class="guide"><h2>'+esc(d.heading)+'</h2><p>'+esc(d.lead)+'</p><div>'+d.guide.map(([q,a])=>'<article><h3>'+esc(q)+'</h3><p>'+esc(a)+'</p></article>').join('')+'</div></section>';
 const sub=s=>s.trim()?s.replace(s.trim(),esc(t(s.trim()))):s;
 let html=template.replace('lang="pl"','lang="'+code+'"').replace(/<title>.*?<\/title>\n<meta name="description"[^>]+>/,head);
 let [before,body]=html.split('<body>');
 body=body.replace(/(aria-label|placeholder|title)="([^"]+)"/g,(_,a,v)=>a+'="'+esc(t(v))+'"')
  .replace(/>([^<>]+)</g,(_,s)=>'>'+sub(s)+'<')
  .replace(/<h1 id="heading">.*?<\/h1>/,'<h1 id="heading">'+t('Chronologia <span>MCU</span>')+'</h1>')
  .replace('<div class="tools">','<div class="tools">'+picker)
  .replace(/data-legal="(\d)" hreflang="pl" href="[^"]+"/g,(_,i)=>'data-legal="'+i+'" hreflang="'+(code==='pl'?'pl':'en')+'" href="'+legal.paths(code)[i]+'"')
  .replace('<div class="art"></div>','<div class="art" aria-hidden="true"></div>')
  .replace(/(<section id="rows"[^>]*>)<\/section>/,'$1<div class="staticOrder">'+order+'</div></section>\n  '+guide);
 before=before.replace('src="sources.js"></script>','src="sources.js"></script>\n<script defer src="regional.js"></script>\n<script defer src="i18n.js"></script>').replace('href="img/cover.','href="img/eyes.');
 html=before+'<body>'+body;
 const dest=path.join(dir,root(code));
 fs.mkdirSync(dest,{recursive:true});
 fs.writeFileSync(path.join(dest,'index.html'),html);
 console.log('Built',code,main.length,'titles',html.length,'characters');
}
// Terms and privacy pages are plain documents without scripts. Polish and English only.
const brand=pages.pl.brand;
for(const page of pub?legal.pages:[]){
 const t=s=>translate(s,page.lang),home=page.lang==='pl'?'./':page.lang+'/',[terms,privacy]=legal.paths(page.lang);
 const html=['<!doctype html>','<html lang="'+page.lang+'">','<head>','<meta charset="UTF-8">',
  '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">',
  '<meta name="referrer" content="no-referrer">','<meta name="theme-color" content="#08080a">',
  '<base href="'+'../'.repeat(page.path.split('/').length-1)+'">',
  '<title>'+esc(page.title)+'</title>','<meta name="description" content="'+esc(page.description)+'">',
  '<meta name="robots" content="index,follow">','<meta name="color-scheme" content="dark">','<meta name="author" content="BAXY IT">',
  '<meta property="og:type" content="article">','<meta property="og:site_name" content="'+esc(brand)+'">',
  '<meta property="og:title" content="'+esc(page.title)+'">','<meta property="og:description" content="'+esc(page.description)+'">',
  '<link rel="icon" href="icon.svg" type="image/svg+xml">','<link rel="apple-touch-icon" href="apple-touch-icon.png">',
  '<link rel="stylesheet" href="style.css">','<!-- PAGE-URLS -->','</head>','<body>',
  '<header><div class="wrap top"><a class="brand" href="'+home+'"><img alt="" src="icon.svg" width="36" height="36">'+esc(brand)+'</a></div></header>',
  '<main class="wrap legal">','<h1>'+esc(page.heading)+'</h1>','<p class="legalDate">'+esc(page.date)+'</p>'+page.body,
  '<p class="legalBack"><a href="'+home+'">← '+esc(t('Oś czasu'))+'</a></p>','</main>',
  '<div class="wrap"><footer>',
  ' <div class="footerNote"><strong>'+esc(brand)+'</strong><a class="by" href="https://baxy.it/" target="_blank" rel="noopener">'+esc(t('Projekt'))+' <img alt="BAXY IT" src="baxy.svg" width="48" height="14"></a></div>',
  ' <div><a href="'+terms+'"'+(page.kind==='terms'?' aria-current="page"':'')+'>'+esc(t('Regulamin'))+'</a><a href="'+privacy+'"'+(page.kind==='privacy'?' aria-current="page"':'')+'>'+esc(t('Polityka prywatności'))+'</a></div>',
  '</footer></div>','</body></html>',''].join('\n');
 const dest=path.join(dir,page.path);
 fs.mkdirSync(dest,{recursive:true});
 fs.writeFileSync(path.join(dest,'index.html'),html);
 console.log('Built',page.path,html.length,'characters');
}
