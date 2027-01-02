(function(){if(window.__dc26)return;window.__dc26=1;var s=document.createElement('script');s.src='/document-centre-v26.js?v=26';document.head.appendChild(s);})();/* TAMKIN_VIEW_ONLY_V25: canvas-only viewer, no text layer, copy scramble */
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
  function render(){var box=document.querySelector('#tamkin-v25 .pages');if(!box)return;box.textContent='Loading view-only document...';var path=new URL(currentUrl,location.href).pathname;if(path.indexOf('declaration-of-neutrality')>-1)path='/docs/masters/tamkin-declaration-of-neutrality-draft.pdf';var headers={'X-Tamkin-Viewer':'canvas-v25'};fetch('/member/viewer-session',{credentials:'same-origin',headers:headers}).then(function(r){if(!r.ok)throw 0;return new Promise(function(res){setTimeout(res,4000);}).then(function(){return fetch('/docs/pages/manifest.json',{credentials:'same-origin',headers:headers});}).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(m){var info=m[path];if(!info)throw 0;box.innerHTML='';var chain=Promise.resolve();for(var n=1;n<=info.pages;n++){(function(num){chain=chain.then(function(){return fetch(info.prefix+'page-'+String(num).padStart(3,'0')+'.jpg',{credentials:'same-origin',headers:headers}).then(function(r){if(!r.ok)throw 0;return r.blob();}).then(function(blob){return new Promise(function(resolve){var img=new Image();var u=URL.createObjectURL(blob);img.onload=function(){var c=document.createElement('canvas');var scale=zoom/1.35;c.width=img.naturalWidth;c.height=img.naturalHeight;var fit=Math.max(280,Math.min(box.clientWidth-24,920));var disp=Math.min(img.naturalWidth,Math.round(fit*scale));c.style.width=disp+'px';c.style.maxWidth='none';c.style.height='auto';c.style.margin=disp>box.clientWidth-24?'0 0 16px 0':'0 auto 16px';c.setAttribute('aria-label','Page '+num+' of '+info.pages);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);box.appendChild(c);resolve();};img.onerror=function(){URL.revokeObjectURL(u);resolve();};img.src=u;});});});})(n);}return chain;}).catch(function(){box.textContent='This document could not be displayed in the view-only viewer.';});}
  window.addEventListener('click',function(e){var link=e.target.closest&&e.target.closest('a[href*=".pdf"],a[href*="docs.google.com"],a[href*="spreadsheets"],a[href*=".xlsx"]');var btn=e.target.closest&&e.target.closest('[data-doc-view]');var card=e.target.closest&&e.target.closest('.doc-card');var url=link?link.href:(card&&card.querySelector('a[href*=".pdf"]')?card.querySelector('a[href*=".pdf"]').href:'');if(!url||(!link&&!btn))return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();var title=(card&&card.querySelector('h3')?card.querySelector('h3').textContent.trim():'Document');if(url.indexOf('.pdf')<0){var t=(card?card.textContent:'')+title;url=t.indexOf('Legalities')>-1?'/docs/masters/tamkin-legalities-workbook.pdf':t.indexOf('Neuron')>-1?'/docs/masters/tamkin-neuron-map-workbook.pdf':'/docs/masters/tamkin-operational-structure-sheet.pdf';}openViewer(url,title);},true);
})();
/* TAMKIN v24: documents are view-only PDF inside the website. No download/transfer of Word/Excel/spreadsheet/bundle/resume files. */
(function () {
  var BAD = /\.(docx?|xlsx?|csv|zip|pptx?|odt|ods)(\?|#|$)/i;
  var BADTEXT = /download|spreadsheet|excel|word|bundle|\.zip|export/i;
  function viewer() {
    var m = document.getElementById('tamkin-pdf-viewer');
    if (m) return m;
    m = document.createElement('div');
    m.id = 'tamkin-pdf-viewer';
    m.setAttribute('role', 'dialog'); m.setAttribute('aria-label', 'Document viewer');
    m.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:rgba(43,8,18,.88);display:none;flex-direction:column';
    m.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;gap:16px;padding:12px 18px;background:#5b1220;color:#fff;font:600 16px system-ui"><span id="tamkin-pdf-title">Document</span><button type="button" id="tamkin-pdf-close" style="background:#c9a227;border:0;border-radius:999px;padding:8px 18px;font-weight:700;cursor:pointer">Close</button></div><iframe id="tamkin-pdf-frame" title="PDF document" style="flex:1;width:100%;border:0;background:#fff"></iframe>';
    document.body.appendChild(m);
    m.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    document.getElementById('tamkin-pdf-close').addEventListener('click', function () {
      m.style.display = 'none';
      document.getElementById('tamkin-pdf-frame').src = 'about:blank';
    });
    return m;
  }
  function openPdf(url, title) {
    var m = viewer();
    document.getElementById('tamkin-pdf-title').textContent = title || 'Document';
    document.getElementById('tamkin-pdf-frame').src = url.split('#')[0] + '#toolbar=0&navpanes=0&scrollbar=1';
    m.style.display = 'flex';
  }
  function pdfSibling(a) {
    var n = a;
    for (var i = 0; i < 2 && n; i++) {
      n = n.parentElement;
      if (!n) break;
      var p = n.querySelector('a[href$=".pdf"],a[href*=".pdf?"]');
      if (p && p !== a) return p;
    }
    return null;
  }
  var busy = false;
  function clean() {
    if (busy || !document.body) return; busy = true;
    try {
      document.querySelectorAll('a[href]').forEach(function (a) {
        var href = a.getAttribute('href') || '';
        var text = (a.textContent || '').trim();
        a.removeAttribute('download');
        if (BAD.test(href)) {
          if (pdfSibling(a)) { a.remove(); return; }
          href = href.replace(/\.(docx?|xlsx?|csv|zip|pptx?|odt|ods)(\?|#.*)?$/i, '.pdf');
          a.setAttribute('href', href);
          text = text.replace(/download/gi, 'View').replace(/word|excel|spreadsheet/gi, 'PDF');
          a.textContent = /view/i.test(text) ? text : 'View PDF';
        } else if (BADTEXT.test(text) && /docs|download|document|resume|cv/i.test(href)) {
          if (pdfSibling(a)) { a.remove(); return; }
        }
        if (/\.pdf(\?|#|$)/i.test(a.getAttribute('href') || '')) {
          a.removeAttribute('target'); a.removeAttribute('download'); var mh=(a.getAttribute('href')||'').match(/tamkin-(declaration-of-neutrality-draft|legal-claims-draft|structural-operation-plan-draft|risks-resolutions-draft|supporting-details-draft|operational-structure|legalities|neuron-map)\.pdf/); if(mh)a.setAttribute('href','/docs/masters/tamkin-'+mh[1]+'.pdf');
          if (/^(open|download|view|read)/i.test(text)) a.textContent = 'View PDF';
          if (!a.dataset.tamkinV24) {
            a.dataset.tamkinV24 = '1';
            a.addEventListener('click', function (e) {
              e.preventDefault(); e.stopPropagation();
              var card = a.closest('article,li,tr,section,div');
              var h = card ? card.querySelector('h1,h2,h3,h4') : null;
              openPdf(a.href, h ? h.textContent.trim() : 'Document');
            });
          }
        }
      });
      document.querySelectorAll('button').forEach(function (b) {
        if (b.id === 'tamkin-pdf-close') return;
        if (/download|bundle|\.zip|export|spreadsheet/i.test(b.textContent || '')) b.remove();
      });
      document.querySelectorAll('h1,h2,h3,p,li,span').forEach(function (el) {
        if (el.children.length) return;
        var t = el.textContent || '';
        var n = t.replace(/ready to view and download/gi, 'ready to view')
          .replace(/view and download/gi, 'view')
          .replace(/download a copy/gi, 'view it here')
          .replace(/download the bundle/gi, 'view the documents');
        if (n !== t) el.textContent = n;
      });
    } finally { busy = false; }
  }
  window.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (a && BAD.test(a.getAttribute('href') || '')) { e.preventDefault(); e.stopPropagation(); clean(); return; }
    var b = e.target.closest ? e.target.closest('button') : null;
    if (b && b.id !== 'tamkin-pdf-close' && /download|bundle|\.zip|export|spreadsheet/i.test(b.textContent || '')) {
      e.preventDefault(); e.stopPropagation(); b.remove();
    }
  }, true);
  var origOpen = window.open;
  window.open = function (url) {
    if (typeof url === 'string' && BAD.test(url)) return null;
    if (typeof url === 'string' && /\.pdf(\?|#|$)/i.test(url)) { openPdf(url, 'Document'); return null; }
    return origOpen.apply(window, arguments);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', clean); else clean();
  setTimeout(clean, 700); setTimeout(clean, 1800); setTimeout(clean, 3500);
  var timer = null;
  new MutationObserver(function () { clearTimeout(timer); timer = setTimeout(clean, 250); })
    .observe(document.documentElement, { childList: true, subtree: true });
})();

;(function(){var K='tamkin-furthest-v1',F={y:0,p:0},touched=false;try{F=JSON.parse(localStorage.getItem(K))||F;}catch(e){}
function save(){try{localStorage.setItem(K,JSON.stringify(F));}catch(e){}}
function pct(){var m=document.documentElement.scrollHeight-innerHeight;return m>0?Math.min(100,Math.round(scrollY/m*100)):0;}
function show(){var s=document.querySelector('[aria-label="Reading progress"]');if(!s)return;s.value=F.p;var n=s.parentElement;if(n)n.querySelectorAll('*').forEach(function(e){if(!e.children.length&&/^\d+%$/.test(e.textContent.trim()))e.textContent=F.p+'%';});}
function fix(){document.querySelectorAll('a[href]').forEach(function(a){var h=a.getAttribute('href')||'';h=h.replace(/.*tamkin-structural-operation-plan(?:-draft)?\.pdf.*/,'/docs/masters/tamkin-structural-operation-plan-draft.pdf').replace(/.*tamkin-declaration-of-neutrality(?:-draft)?\.pdf.*/,'/docs/masters/tamkin-declaration-of-neutrality-draft.pdf');if(/\.pdf($|\?|#)/.test(h)){a.setAttribute('href',h);a.removeAttribute('download');a.style.setProperty('background','#6d122b','important');a.style.setProperty('color','#ffffff','important');if(/view pdf/i.test(a.textContent)&&a.textContent.indexOf('👁')<0)a.textContent='👁 View PDF';}});if(!document.body)return;var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;while((n=w.nextNode())){var t=n.nodeValue;if(/WORD|EXCEL|EDITABLE|editable|Download|download|Spreadsheet|spreadsheet|WORKING SHEET/.test(t))n.nodeValue=t.replace(/WORD/g,'PDF').replace(/EXCEL/g,'PDF').replace(/EDITABLE/g,'VIEW ONLY').replace(/editable files/g,'PDF files').replace(/editable file/g,'PDF').replace(/Download to save the PDF\.?/g,'View-only PDF.').replace(/Download/g,'View').replace(/download/g,'view').replace(/Spreadsheet copy is available[^.]*/g,'PDF copy is available to view').replace(/WORKING SHEET/g,'VIEW ONLY');}}
addEventListener('wheel',function(){touched=true;},{passive:true});addEventListener('touchstart',function(){touched=true;},{passive:true});
addEventListener('scroll',function(){if(Date.now()-(window.__tamkinReset||0)<3000){show();return;}var p=pct();if(p>F.p){F={y:Math.round(scrollY),p:p};save();}show();},{passive:true});
window.addEventListener('click',function(e){var b=e.target.closest?e.target.closest('button'):null;if(!b)return;var l=b.getAttribute('aria-label')||b.title||'';if(/reset to top/i.test(l)){window.__tamkinReset=Date.now();F={y:0,p:0};try{localStorage.removeItem(K);}catch(x){}setTimeout(show,50);}if(/complete reading/i.test(l)){F={y:Math.round(scrollY),p:100};save();setTimeout(show,50);}},true);
function restore(){if(F.y>0&&!location.hash&&!touched)scrollTo(0,F.y);show();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){fix();restore();});else{fix();restore();}
[600,1600,3000].forEach(function(d){setTimeout(function(){fix();restore();},d);});setInterval(function(){fix();show();},1000);})();

;(function(){function b(){document.querySelectorAll('span,li,p,div').forEach(function(e){if(e.children.length)return;var t=e.textContent.trim();if(/^(word|excel)\b/i.test(t))e.textContent=t.replace(/^(word|excel)/i,'PDF');else if(/^editable$/i.test(t)||/^working sheet$/i.test(t))e.textContent='VIEW ONLY';});}setInterval(b,700);b();})();

;(function(){setInterval(function(){var s=document.querySelector('[aria-label="Reading progress"]');if(!s)return;document.querySelectorAll('div,span,output').forEach(function(e){if(!e.children.length&&/^\d+%$/.test(e.textContent.trim()))e.textContent=s.value+'%';});},500);})();

;(function(){var touched=false;['wheel','touchstart','keydown'].forEach(function(ev){addEventListener(ev,function(){touched=true;},{passive:true});});function clearOld(){try{Object.keys(localStorage).forEach(function(k){if(/progress|reading|scroll|position/i.test(k))localStorage.removeItem(k);});}catch(e){}}window.addEventListener('click',function(e){var b=e.target.closest?e.target.closest('button'):null;if(b&&/reset to top/i.test(b.getAttribute('aria-label')||b.title||'')){clearOld();[500,1500,3000].forEach(function(d){setTimeout(clearOld,d);});}},true);var had=false;try{had=!!localStorage.getItem('tamkin-furthest-v1');}catch(e){}if(!had&&!location.hash)[300,1000,2000,3500].forEach(function(d){setTimeout(function(){if(!touched){clearOld();scrollTo(0,0);}},d);});})();

/* Declaration viewer direct fix: manifest prefix, session retry, cached crisp zoom, duplicate View removal */
(function(){
  if(window.__tamkinDeclarationFix)return;window.__tamkinDeclarationFix=true;
  var origFetch=window.fetch.bind(window);
  var cache={};
  function isPage(u){return typeof u==='string'&&u.indexOf('/docs/pages/')>-1;}
  window.fetch=function(input,init){
    var url=typeof input==='string'?input:(input&&input.url)||'';
    if(url.indexOf('/docs/pages/manifest.json')>-1){
      if(cache.manifest)return Promise.resolve(new Response(JSON.stringify(cache.manifest),{status:200,headers:{'Content-Type':'application/json'}}));
      return origFetch(input,init).then(function(r){
        if(r.ok)return r;
        return origFetch('/member/viewer-session',{credentials:'same-origin',headers:{'X-Tamkin-Viewer':'canvas-v25'}}).then(function(){return origFetch(input,init);});
      }).then(function(r){
        if(!r.ok)return r;
        return r.clone().json().then(function(m){
          Object.keys(m).forEach(function(k){if(m[k]&&m[k].prefix&&m[k].prefix.slice(-1)!=='/')m[k].prefix+='/';});
          cache.manifest=m;
          return new Response(JSON.stringify(m),{status:200,headers:{'Content-Type':'application/json'}});
        }).catch(function(){return r;});
      });
    }
    if(isPage(url)&&/page-\d+\.jpg/.test(url)){
      var fixed=url.replace(/([^/])page-(\d+\.jpg)/,'$1/page-$2');
      if(cache[fixed])return Promise.resolve(new Response(cache[fixed].slice(0),{status:200,headers:{'Content-Type':'image/jpeg'}}));
      return origFetch(fixed,init).then(function(r){
        if(!r.ok)return r;
        return r.clone().arrayBuffer().then(function(buf){cache[fixed]=buf;return new Response(buf.slice(0),{status:200,headers:{'Content-Type':'image/jpeg'}});});
      });
    }
    return origFetch(input,init);
  };
  function dedupeDeclaration(){
    var seen=[];
    document.querySelectorAll('a[href*="declaration-of-neutrality"]').forEach(function(a){
      var box=a;
      while(box.parentElement&&box.parentElement.querySelectorAll('a[href*="declaration-of-neutrality"]').length<2)box=box.parentElement;
      box=box.parentElement||box;
      if(seen.indexOf(box)>-1){a.remove();}else{seen.push(box);}
    });
  }
  dedupeDeclaration();
  setInterval(dedupeDeclaration,500);
})();

(function(){var o=window.setTimeout;window.setTimeout=function(fn,d){var a=[].slice.call(arguments,2);return o.apply(window,[fn,d===4000?0:d].concat(a));};})();
