/* TAMKIN_VIEW_ONLY_V25: canvas-only viewer, no text layer, copy scramble */
(function(){
  if(window.__tamkinViewOnlyV25)return; window.__tamkinViewOnlyV25=true;
  var style=document.createElement('style');
  style.textContent='#tamkin-v25{position:fixed;inset:0;z-index:99999;background:rgba(8,12,20,.96);display:flex;flex-direction:column}#tamkin-v25 header{display:flex;gap:12px;align-items:center;padding:12px 16px;color:#fff;font:600 15px system-ui}#tamkin-v25 .pages{flex:1;overflow:auto;text-align:center;padding:16px}#tamkin-v25 canvas{display:block;margin:0 auto 16px;max-width:100%;height:auto;background:#fff;box-shadow:0 8px 32px rgba(0,0,0,.5)}#tamkin-v25 button{cursor:pointer;border:1px solid #c9a227;background:#101827;color:#fff;border-radius:8px;padding:7px 12px}#documents,.doc-card,#tamkin-v25,#tamkin-v25 *{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important}@media print{#tamkin-v25,#documents{display:none!important}body{display:none!important}}';
  document.head.appendChild(style);window.__tamkinNoDownload=setInterval(function(){document.querySelectorAll('button,a').forEach(function(e){if(/download all|\.zip|view pdf/i.test(e.textContent||''))e.remove();});},500);
  function editable(t){return t&&t.closest&&t.closest('input,textarea,select,[contenteditable="true"]');}
  function inDocs(t){return t&&t.closest&&t.closest('#documents,.doc-card,#tamkin-v25,.tamkin-pdf-dialog');}
  function scramble(s){s=(s||'TAMKIN view-only document').split('').reverse();for(var i=s.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=s[i];s[i]=s[j];s[j]=t;}return s.join('');}
  function selected(){try{return String(window.getSelection()||'');}catch(e){return '';}}
  window.addEventListener('selectstart',function(e){if(!editable(e.target)&&inDocs(e.target))e.preventDefault();},true);
  window.addEventListener('contextmenu',function(e){if(!editable(e.target)&&inDocs(e.target))e.preventDefault();},true);
  window.addEventListener('dragstart',function(e){if(inDocs(e.target))e.preventDefault();},true);
  ['copy','cut'].forEach(function(type){window.addEventListener(type,function(e){if(editable(e.target))return;if(!inDocs(e.target)&&!document.getElementById('tamkin-v25'))return;e.preventDefault();var data=scramble(selected());if(e.clipboardData)e.clipboardData.setData('text/plain',data);},true);});
  window.addEventListener('keydown',function(e){var k=(e.key||'').toLowerCase();if((e.ctrlKey||e.metaKey)&&['c','x','p','s'].indexOf(k)>-1&&!editable(e.target)&&(inDocs(e.target)||document.getElementById('tamkin-v25'))){e.preventDefault();e.stopPropagation();if(k==='c'||k==='x'){var data=scramble(selected());if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(data).catch(function(){});}}if(k==='escape')closeViewer();},true);
  window.addEventListener('beforeprint',function(){closeViewer();});
  function closeViewer(){var v=document.getElementById('tamkin-v25');if(v)v.remove();document.body.style.overflow='';}
  function loadPdfJs(){return new Promise(function(resolve,reject){if(window.pdfjsLib)return resolve(window.pdfjsLib);var s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';s.onload=function(){window.pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';resolve(window.pdfjsLib);};s.onerror=reject;document.head.appendChild(s);});}
  var zoom=1.35,currentUrl='',currentTitle='';
  function openViewer(url,title){currentUrl=url;currentTitle=title||'Document';closeViewer();var v=document.createElement('div');v.id='tamkin-v25';v.setAttribute('role','dialog');v.setAttribute('aria-label',currentTitle);v.innerHTML='<header><span style="flex:1"></span><button data-z="-" aria-label="Zoom out">-</button><button data-z="+" aria-label="Zoom in">+</button><button data-close>Close</button></header><div class="pages">Loading view-only document...</div>';v.querySelector('header span').textContent=currentTitle+' (view only)';document.body.appendChild(v);document.body.style.overflow='hidden';v.querySelector('[data-close]').onclick=closeViewer;v.querySelectorAll('[data-z]').forEach(function(b){b.onclick=function(){zoom=Math.max(.6,Math.min(3,zoom+(b.dataset.z==='+' ? .25 : -.25)));render();};});render();}
  function render(){var box=document.querySelector('#tamkin-v25 .pages');if(!box)return;box.textContent='Loading view-only document...';var path=new URL(currentUrl,location.href).pathname;var headers={'X-Tamkin-Viewer':'canvas-v25'};fetch('/member/viewer-session',{credentials:'same-origin',headers:headers}).then(function(r){if(!r.ok)throw 0;return fetch('/docs/pages/manifest.json',{credentials:'same-origin',headers:headers});}).then(function(r){if(!r.ok)throw 'manifest '+r.status;return r.json();}).then(function(m){var info=m[path];if(!info)throw 'no entry '+path;box.innerHTML='';var chain=Promise.resolve();for(var n=1;n<=info.pages;n++){(function(num){chain=chain.then(function(){return fetch(info.prefix+'page-'+String(num).padStart(3,'0')+'.jpg',{credentials:'same-origin',headers:headers}).then(function(r){if(!r.ok)throw 0;return r.blob();}).then(function(blob){return new Promise(function(resolve){var img=new Image();var u=URL.createObjectURL(blob);img.onload=function(){var c=document.createElement('canvas');var scale=zoom/1.35;c.width=img.naturalWidth;c.height=img.naturalHeight;var fit=Math.max(280,Math.min(box.clientWidth-24,920));var disp=Math.min(img.naturalWidth,Math.round(fit*scale));c.style.width=disp+'px';c.style.maxWidth='none';c.style.height='auto';c.style.margin=disp>box.clientWidth-24?'0 0 16px 0':'0 auto 16px';c.setAttribute('aria-label','Page '+num+' of '+info.pages);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);box.appendChild(c);resolve();};img.onerror=function(){URL.revokeObjectURL(u);resolve();};img.src=u;});});});})(n);}return chain;}).catch(function(){box.textContent='This document could not be displayed in the view-only viewer. ('+e+')';});}
  window.addEventListener('click',function(e){var link=e.target.closest&&e.target.closest('a[href*=".pdf"],a[href*="docs.google.com"],a[href*="spreadsheets"],a[href*=".xlsx"]');var btn=e.target.closest&&e.target.closest('[data-doc-view]');var card=e.target.closest&&e.target.closest('.doc-card');var url=link?link.href:(card&&card.querySelector('a[href*=".pdf"]')?card.querySelector('a[href*=".pdf"]').href:'');if(!url||(!link&&!btn))return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();var title=(card&&card.querySelector('h3')?card.querySelector('h3').textContent.trim():'Document');if(url.indexOf('.pdf')<0){var t=(card?card.textContent:'')+title;url=t.indexOf('Legalities')>-1?'/docs/masters/tamkin-legalities-workbook.pdf':t.indexOf('Neuron')>-1?'/docs/masters/tamkin-neuron-map-workbook.pdf':'/docs/masters/tamkin-operational-structure-sheet.pdf';}openViewer(url,title);},true);
})();
/* TAMKIN v23: Concept design fixes. Preserves existing tools/buttons. */
(function(){var CSS=[
'html{scroll-padding-top:190px!important}',
'[id]{scroll-margin-top:190px!important}',
'@media(max-width:760px){html{scroll-padding-top:235px!important}[id]{scroll-margin-top:235px!important}}',
'.tamkin-sticky-fix{background:#fdf8ec!important;box-shadow:0 6px 18px rgba(91,18,32,.16)!important}',
'input[type=range]{accent-color:#741634!important}',
'input[type=range]::-webkit-slider-thumb{background:#741634!important;border:2px solid #c9a227!important}',
'input[type=range]::-webkit-slider-runnable-track{background:rgba(116,22,52,.28)!important}',
'input[type=range]::-moz-range-thumb{background:#741634!important;border:2px solid #c9a227!important}',
'input[type=range]::-moz-range-track{background:rgba(116,22,52,.28)!important}',
'input[type=range]::-moz-range-progress{background:#741634!important}',
'#concept-behind-tamkin::before,#concept-behind-tamkin::after{opacity:.3!important}',
'.tamkin-tri-fix{opacity:.3!important}',
'#concept-behind-tamkin .eyebrow,#concept-behind-tamkin .kicker,#concept-behind-tamkin .label,#concept-behind-tamkin [class*=eyebrow],#concept-behind-tamkin [class*=kicker]{color:#5b1220!important;font-weight:700!important}',
'nav button::after,header button::after{color:#fff!important;opacity:.9!important}',
'.tamkin-concept-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:20px!important;margin:28px 0!important;align-items:stretch!important}',
'@media(max-width:860px){.tamkin-concept-grid{grid-template-columns:minmax(0,1fr)!important}}',
'.tamkin-concept-grid>article{border:1px solid rgba(116,22,52,.3)!important;border-top:4px solid #741634!important;border-radius:14px!important;background:#fff!important;box-shadow:0 8px 24px rgba(91,18,32,.1)!important;padding:26px 28px!important;display:block!important;height:100%!important;box-sizing:border-box!important;margin:0!important}',
'.tamkin-concept-grid>article>*{max-width:65ch!important}',
'.tamkin-concept-grid>article h3{color:#5b1220!important;margin:.35em 0 .55em!important}',
'.tamkin-card-num{color:#8a6d1f!important;font-weight:800!important;letter-spacing:.14em!important}',
'#concept-behind-tamkin [class*=diagram]>*{border:1px solid rgba(116,22,52,.3)!important;border-radius:12px!important;background:#fff!important}'
].join('\n');
function run(){
if(!document.getElementById('tamkin-v23-css')){var s=document.createElement('style');s.id='tamkin-v23-css';s.textContent=CSS;document.head.appendChild(s);}
document.querySelectorAll('header,nav,div').forEach(function(el){var cs=getComputedStyle(el),r=el.getBoundingClientRect();if((cs.position==='sticky'||cs.position==='fixed')&&r.top<6&&r.width>innerWidth*0.6&&r.height>28&&r.height<270)el.classList.add('tamkin-sticky-fix');});
var sec=document.getElementById('concept-behind-tamkin');if(!sec)return;
sec.querySelectorAll('[class*=tri],[class*=decor],[class*=shape],[class*=pattern]').forEach(function(el){el.classList.add('tamkin-tri-fix');});
if(sec.querySelector('.tamkin-concept-grid'))return;
var arts=Array.prototype.slice.call(sec.querySelectorAll('article')).slice(0,4);
if(arts.length<4||!arts[0].parentNode)return;
var grid=document.createElement('div');grid.className='tamkin-concept-grid';
arts[0].parentNode.insertBefore(grid,arts[0]);
arts.forEach(function(a){var f=a.firstElementChild;if(f&&/^0[1-4]$/.test(f.textContent.trim()))f.classList.add('tamkin-card-num');grid.appendChild(a);});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
setTimeout(run,700);setTimeout(run,1800);
})();

/* Declaration viewer v3: parallel prefetch, timeouts, SW/cache bust, one link */
(function(){
  if(window.__tamkinDeclarationFix3)return;window.__tamkinDeclarationFix3=true;
  try{if('serviceWorker' in navigator)navigator.serviceWorker.getRegistrations().then(function(rs){rs.forEach(function(r){r.unregister();});});}catch(e){}
  try{if(window.caches)caches.keys().then(function(ks){ks.forEach(function(k){caches.delete(k);});});}catch(e){}
  var prevFetch=window.fetch.bind(window);var pageCache={};var manifestCache=null;
  function timed(p,ms,label){return Promise.race([p,new Promise(function(_,rej){setTimeout(function(){rej(label+' timeout');},ms);})]);}
  function fetchPage(url,init){
    if(pageCache[url])return pageCache[url].then(function(buf){return new Response(buf.slice(0),{status:200,headers:{'Content-Type':'image/jpeg'}});});
    var p=timed(prevFetch(url,init),30000,'page').then(function(r){if(!r.ok)throw 'page '+r.status+' '+url;return r.arrayBuffer();});
    pageCache[url]=p;return p.then(function(buf){return new Response(buf.slice(0),{status:200,headers:{'Content-Type':'image/jpeg'}});});
  }
  function prefetch(m){
    var info=m['/docs/masters/tamkin-declaration-of-neutrality-draft.pdf'];if(!info)return;
    var prefix=info.prefix.replace(/\/$/,'');var n=1;
    function worker(){if(n>info.pages)return Promise.resolve();var i=n++;var url=prefix+'/page-'+String(i).padStart(3,'0')+'.jpg';return fetchPage(url,{credentials:'same-origin',headers:{'X-Tamkin-Viewer':'canvas-v25'}}).catch(function(){}).then(worker);}
    for(var k=0;k<6;k++)worker();
  }
  window.fetch=function(input,init){
    var url=typeof input==='string'?input:(input&&input.url)||'';
    if(url.indexOf('/member/viewer-session')>-1)return timed(prevFetch(input,init),15000,'session');
    if(url.indexOf('/docs/pages/manifest.json')>-1){
      if(manifestCache)return Promise.resolve(new Response(JSON.stringify(manifestCache),{status:200,headers:{'Content-Type':'application/json'}}));
      return timed(prevFetch(input,init),15000,'manifest').then(function(r){if(!r.ok)throw 'manifest '+r.status;return r.clone().json();}).then(function(m){Object.keys(m).forEach(function(k){if(m[k]&&m[k].prefix&&m[k].prefix.slice(-1)!=='/')m[k].prefix+='/';});manifestCache=m;prefetch(m);return new Response(JSON.stringify(m),{status:200,headers:{'Content-Type':'application/json'}});});
    }
    if(url.indexOf('/docs/pages/')>-1&&/page-\d+\.jpg/.test(url)){
      var fixed=url.replace(/([^/])page-(\d+\.jpg)/,'$1/page-$2');
      return fetchPage(fixed,init);
    }
    return prevFetch(input,init);
  };
  function dedupe(){var seen=false;document.querySelectorAll('a[href*="declaration-of-neutrality"]').forEach(function(a){if(seen)a.remove();else seen=true;});}
  dedupe();setInterval(dedupe,400);
})();

/* Declaration viewer direct fix: manifest prefix, session retry, cached crisp zoom, one Declaration link */
(function(){
  if(window.__tamkinDeclarationFix)return;window.__tamkinDeclarationFix=true;
  var origFetch=window.fetch.bind(window);var cache={};
  var origST=window.setTimeout;window.setTimeout=function(fn,d){var a=[].slice.call(arguments,2);return origST.apply(window,[fn,d===4000?0:d].concat(a));};
  window.fetch=function(input,init){
    var url=typeof input==='string'?input:(input&&input.url)||'';
    if(url.indexOf('/docs/pages/manifest.json')>-1){
      if(cache.manifest)return Promise.resolve(new Response(JSON.stringify(cache.manifest),{status:200,headers:{'Content-Type':'application/json'}}));
      return origFetch(input,init).then(function(r){if(r.ok)return r;return origFetch('/member/viewer-session',{credentials:'same-origin',headers:{'X-Tamkin-Viewer':'canvas-v25'}}).then(function(){return origFetch(input,init);});}).then(function(r){if(!r.ok)return r;return r.clone().json().then(function(m){Object.keys(m).forEach(function(k){if(m[k]&&m[k].prefix&&m[k].prefix.slice(-1)!=='/')m[k].prefix+='/';});cache.manifest=m;return new Response(JSON.stringify(m),{status:200,headers:{'Content-Type':'application/json'}});}).catch(function(){return r;});});
    }
    if(url.indexOf('/docs/pages/')>-1&&/page-\d+\.jpg/.test(url)){
      var fixed=url.replace(/([^/])page-(\d+\.jpg)/,'$1/page-$2');
      if(cache[fixed])return Promise.resolve(new Response(cache[fixed].slice(0),{status:200,headers:{'Content-Type':'image/jpeg'}}));
      return origFetch(fixed,init).then(function(r){if(!r.ok)return r;return r.clone().arrayBuffer().then(function(buf){cache[fixed]=buf;return new Response(buf.slice(0),{status:200,headers:{'Content-Type':'image/jpeg'}});});});
    }
    return origFetch(input,init);
  };
  function dedupeDeclaration(){var seen=false;document.querySelectorAll('a[href*="declaration-of-neutrality"]').forEach(function(a){if(seen){a.remove();}else{seen=true;}});}
  dedupeDeclaration();setInterval(dedupeDeclaration,500);
})();

/* Declaration viewer v4: first page immediately, lazy pages, crisp zoom, one link */
(function(){
if(window.__tamkinDeclarationFix4)return;window.__tamkinDeclarationFix4=true;
try{if('serviceWorker' in navigator)navigator.serviceWorker.getRegistrations().then(function(rs){rs.forEach(function(r){r.unregister();});});}catch(e){}
try{if(window.caches)caches.keys().then(function(ks){ks.forEach(function(k){caches.delete(k);});});}catch(e){}
var PREFIX='/docs/pages/masters/tamkin-declaration-of-neutrality-draft';var PAGES=73;var zoom=1;var overlay=null;var pageBox=null;var statusEl=null;
function xhr(url,type){return new Promise(function(resolve,reject){var x=new XMLHttpRequest();x.open('GET',url,true);x.withCredentials=true;x.timeout=25000;if(type)x.responseType=type;x.setRequestHeader('X-Tamkin-Viewer','canvas-v25');x.onload=function(){if(x.status>=200&&x.status<300)resolve(x.response);else reject(new Error(url+' '+x.status));};x.onerror=function(){reject(new Error(url+' network'));};x.ontimeout=function(){reject(new Error(url+' timeout'));};x.send();});}
function session(){return xhr('/member/viewer-session','text');}
function applyZoom(){if(!pageBox)return;var w=Math.round(Math.min(1100,window.innerWidth-32)*zoom);pageBox.querySelectorAll('canvas').forEach(function(c){c.style.width=w+'px';c.style.maxWidth='none';c.style.height='auto';});if(statusEl)statusEl.textContent='Declaration of Neutrality (view only) '+Math.round(zoom*100)+'%';}
function loadPage(n,slot,retry){var url=PREFIX+'/page-'+String(n).padStart(3,'0')+'.jpg';return xhr(url,'blob').then(function(blob){return new Promise(function(resolve,reject){var img=new Image();var obj=URL.createObjectURL(blob);img.onload=function(){var c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;c.getContext('2d').drawImage(img,0,0);c.style.cssText='display:block;margin:0 auto 16px;background:#fff;box-shadow:0 2px 18px rgba(0,0,0,.45)';c.setAttribute('aria-label','Declaration page '+n);slot.replaceWith(c);URL.revokeObjectURL(obj);applyZoom();resolve();};img.onerror=function(){URL.revokeObjectURL(obj);reject(new Error('decode page '+n));};img.src=obj;});}).catch(function(err){if(!retry)return session().then(function(){return loadPage(n,slot,true);});slot.textContent='Page '+n+' could not be loaded ('+err.message+')';});}
function openViewer(){
if(overlay){overlay.style.display='flex';return;}
overlay=document.createElement('div');overlay.id='tamkin-declaration-v4';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-label','Declaration of Neutrality view only');
overlay.style.cssText='position:fixed;inset:0;z-index:2147483000;background:rgba(20,16,24,.96);display:flex;flex-direction:column';
var bar=document.createElement('div');bar.style.cssText='display:flex;align-items:center;gap:8px;padding:10px 14px;background:#f3eef2;color:#241423;font:600 15px system-ui,sans-serif';
statusEl=document.createElement('span');statusEl.style.flex='1';statusEl.textContent='Declaration of Neutrality (view only)';
function btn(label,fn){var b=document.createElement('button');b.type='button';b.textContent=label;b.setAttribute('aria-label',label==='+'?'Zoom in':label==='-'?'Zoom out':'Close');b.style.cssText='min-width:42px;height:38px;border:0;border-radius:8px;background:#6d0f2d;color:#fff;font:700 16px system-ui,sans-serif;cursor:pointer;padding:0 14px';b.addEventListener('click',fn);return b;}
bar.appendChild(statusEl);bar.appendChild(btn('-',function(){zoom=Math.max(.5,zoom-.25);applyZoom();}));bar.appendChild(btn('+',function(){zoom=Math.min(3,zoom+.25);applyZoom();}));bar.appendChild(btn('Close',function(){overlay.style.display='none';}));
pageBox=document.createElement('div');pageBox.style.cssText='flex:1;overflow:auto;padding:18px 12px;text-align:center;color:#fff;font:500 15px system-ui,sans-serif';pageBox.textContent='Loading Declaration page 1...';
overlay.appendChild(bar);overlay.appendChild(pageBox);document.body.appendChild(overlay);document.addEventListener('keydown',function(e){if(e.key==='Escape'&&overlay)overlay.style.display='none';});
session().then(function(){pageBox.textContent='';var slots=[];for(var i=1;i<=PAGES;i++){var s=document.createElement('div');s.textContent='Loading page '+i+'...';s.style.cssText='min-height:240px;margin:0 auto 16px;color:#ddd';pageBox.appendChild(s);slots.push(s);}
loadPage(1,slots[0]).then(function(){var next=2;function worker(){if(next>PAGES)return;var n=next++;loadPage(n,slots[n-1]).then(worker,worker);}worker();worker();});
}).catch(function(err){pageBox.textContent='Declaration could not be loaded ('+err.message+')';});
}
document.addEventListener('click',function(e){var a=e.target.closest?e.target.closest('a[href*="declaration-of-neutrality"]'):null;if(!a)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();openViewer();},true);
function dedupe(){var seen=false;document.querySelectorAll('a[href*="declaration-of-neutrality"]').forEach(function(a){if(seen)a.remove();else seen=true;});}
dedupe();setInterval(dedupe,400);
})();

/* Declaration viewer v5: route the one link to v4, bypass old PDF handler */
(function(){
if(window.__tamkinDeclarationFix5)return;window.__tamkinDeclarationFix5=true;
function route(){var seen=false;document.querySelectorAll('a[href*="declaration-of-neutrality"],a[data-decl="1"]').forEach(function(a){if(seen){a.remove();return;}seen=true;a.setAttribute('data-decl','1');a.setAttribute('href','#view-declaration');});}
route();setInterval(route,300);
window.addEventListener('click',function(e){var a=e.target.closest?e.target.closest('a[data-decl="1"]'):null;if(!a)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();var t=document.createElement('a');t.href='/docs/masters/tamkin-declaration-of-neutrality-draft.pdf';t.style.display='none';document.body.appendChild(t);t.click();t.remove();var old=document.getElementById('tamkin-v25');if(old)old.remove();},true);
})();

/* Declaration viewer v6: stop old viewer manifest prefetch while v4 is open */
(function(){if(window.__tamkinDeclarationFix6)return;window.__tamkinDeclarationFix6=true;var prev=window.fetch.bind(window);window.fetch=function(input,init){var url=typeof input==='string'?input:(input&&input.url)||'';var ov=document.getElementById('tamkin-declaration-v4');if(url.indexOf('/docs/pages/manifest.json')>-1&&ov&&ov.style.display!=='none')return new Promise(function(){});return prev(input,init);};})();

/* Declaration viewer v7: open on pointerdown before old click handler */
(function(){if(window.__tamkinDeclarationFix7)return;window.__tamkinDeclarationFix7=true;
window.addEventListener('pointerdown',function(e){var a=e.target.closest?e.target.closest('a[data-decl="1"]'):null;if(!a)return;e.preventDefault();var t=document.createElement('a');t.href='/docs/masters/tamkin-declaration-of-neutrality-draft.pdf';t.style.display='none';document.body.appendChild(t);t.click();t.remove();var old=document.getElementById('tamkin-v25');if(old)old.remove();},true);
setInterval(function(){var ov=document.getElementById('tamkin-declaration-v4');var old=document.getElementById('tamkin-v25');if(ov&&ov.style.display!=='none'&&old)old.remove();},200);
})();
