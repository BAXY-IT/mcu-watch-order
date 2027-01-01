// Run after build-pages.cjs and kontrola.cjs. No dependencies or network requests.
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const raw=process.env.PAGES_BASE_URL;
assert(raw,'Set PAGES_BASE_URL to the full GitHub Pages base URL, including any project path.');
const base=new URL(raw);
assert(base.protocol==='https:'||base.protocol==='http:','Expected an HTTP(S) URL.');
assert(!base.username&&!base.password&&!base.search&&!base.hash&&!/[<>"\s]/.test(raw),'Invalid base URL.');
base.pathname=base.pathname.replace(/\/+$/,'')+'/';
const source=path.join(__dirname,'strona');
const site=path.join(__dirname,'_site');
const languages=['pl','en','de','es'];
const folder=lang=>lang==='pl'?'':lang+'/';
const address=lang=>new URL(folder(lang),base).href;
const safe=v=>v.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const alts=[...languages,'x-default'].map(lang=>{
 const url=address(lang==='x-default'?'pl':lang);
 return '<link rel="alternate" hreflang="'+lang+'" href="'+safe(url)+'">';
});
const write=(name,body)=>fs.writeFileSync(path.join(site,name),body);
fs.mkdirSync(site,{recursive:true});
fs.cpSync(source,site,{recursive:true,filter:f=>{
 assert(!fs.lstatSync(f).isSymbolicLink(),'Unexpected symlink in website');
 return !path.basename(f).startsWith('.');
}});
for(const lang of languages){
 const file=folder(lang)+'index.html';
 const url=address(lang);
 const image=new URL('share/'+lang+'.png',base).href;
 const png=fs.readFileSync(path.join(site,'share',lang+'.png'));
 assert(png.readUInt32BE(16)===1200&&png.readUInt32BE(20)===630);
 let html=fs.readFileSync(path.join(source,file),'utf8');
 const schema=/<script type="application\/ld\+json">(.+?)<\/script>/;
 const info=JSON.parse(html.match(schema)[1]);
 assert.equal(info.inLanguage,lang);
 info.url=url;
 info.isPartOf.url=base.href;
 info.image=image;
 const tags=[
  '<meta name="hosting-provider" content="GitHub Pages">',
  '<link rel="canonical" href="'+safe(url)+'">',
  ...alts,
  '<meta property="og:url" content="'+safe(url)+'">',
  '<meta property="og:image" content="'+safe(image)+'">',
  '<meta property="og:image:type" content="image/png">',
  '<meta property="og:image:width" content="1200">',
  '<meta property="og:image:height" content="630">',
  '<meta property="og:image:alt" content="'+safe(info.name)+'">',
  '<meta name="twitter:image" content="'+safe(image)+'">',
  '<meta name="twitter:image:alt" content="'+safe(info.name)+'">'
 ];
 html=html.replace('<!-- PAGE-URLS -->',()=>tags.join('\n'))
   .replace(schema,()=>'<script type="application/ld+json">'+JSON.stringify(info).replaceAll('<','\\u003c')+'</script>');
 assert(!html.includes('noindex')&&!html.includes('PAGE-URLS'));
 assert(html.includes('rel="canonical" href="'+safe(url)+'"')&&alts.every(tag=>html.includes(tag)));
 assert.equal((html.match(/<link rel="alternate"/g)||[]).length,5);
 assert.equal(JSON.parse(html.match(schema)[1]).url,url);
 write(file,html);
}
// Terms and privacy pages exist in Polish and English. Other languages fall back to English.
const legal=require('./locales/legal.cjs');
const legalUrl=page=>new URL(page.path,base).href;
for(const page of legal.pages){
 const file=page.path+'index.html',url=legalUrl(page);
 const pair=legal.pages.filter(other=>other.kind===page.kind);
 const tags=[
  '<link rel="canonical" href="'+safe(url)+'">',
  ...pair.map(other=>'<link rel="alternate" hreflang="'+other.lang+'" href="'+safe(legalUrl(other))+'">'),
  '<link rel="alternate" hreflang="x-default" href="'+safe(legalUrl(pair.find(other=>other.lang==='en')))+'">',
  '<meta property="og:url" content="'+safe(url)+'">'
 ];
 const html=fs.readFileSync(path.join(source,file),'utf8').replace('<!-- PAGE-URLS -->',()=>tags.join('\n'));
 assert(!html.includes('PAGE-URLS')&&html.includes('rel="canonical" href="'+safe(url)+'"'));
 assert.equal((html.match(/<link rel="alternate"/g)||[]).length,3);
 write(file,html);
}
// GitHub Pages serves this file for unknown addresses at any depth, so its links start from the site root.
write('404.html',['<!doctype html>','<html lang="pl">','<head>','<meta charset="UTF-8">',
 '<meta name="viewport" content="width=device-width, initial-scale=1">','<meta name="robots" content="noindex">',
 '<meta name="color-scheme" content="dark">','<base href="'+safe(base.pathname)+'">',
 '<title>Nie znaleziono strony – Plan seansów</title>','<link rel="icon" href="icon.svg" type="image/svg+xml">',
 '<link rel="stylesheet" href="style.css">','</head>','<body>',
 '<header><div class="wrap top"><a class="brand" href="./"><img alt="" src="icon.svg" width="36" height="36">Plan seansów</a></div></header>',
 '<main class="wrap legal">','<h1>404</h1>','<p>Nie ma takiej strony. <a href="./">Wróć do osi czasu</a>.</p>',
 '<p lang="en">This page does not exist. <a href="en/">Back to the timeline</a>.</p>','</main>','</body></html>',''].join('\n'));
const sitemap=['<?xml version="1.0" encoding="UTF-8"?>',
 '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
 ...[...languages.map(address),...legal.pages.map(legalUrl)].map(url=>'  <url><loc>'+safe(url)+'</loc></url>'),'</urlset>',''].join('\n');
write('sitemap.xml',sitemap);
write('robots.txt','User-agent: *\nAllow: /\n\nSitemap: '+new URL('sitemap.xml',base).href+'\n');
write('.nojekyll','');
console.log('Prepared',languages.length+legal.pages.length,'pages for',base.href,'in _site');
