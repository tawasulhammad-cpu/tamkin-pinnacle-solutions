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
  document.addEventListener('click', function (e) {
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
document.addEventListener('click',function(e){var b=e.target.closest?e.target.closest('button'):null;if(!b)return;var l=b.getAttribute('aria-label')||b.title||'';if(/reset to top/i.test(l)){window.__tamkinReset=Date.now();F={y:0,p:0};try{localStorage.removeItem(K);}catch(x){}setTimeout(show,50);}if(/complete reading/i.test(l)){F={y:Math.round(scrollY),p:100};save();setTimeout(show,50);}},true);
function restore(){if(F.y>0&&!location.hash&&!touched)scrollTo(0,F.y);show();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){fix();restore();});else{fix();restore();}
[600,1600,3000].forEach(function(d){setTimeout(function(){fix();restore();},d);});setInterval(function(){fix();show();},1000);})();

;(function(){function b(){document.querySelectorAll('span,li,p,div').forEach(function(e){if(e.children.length)return;var t=e.textContent.trim();if(/^(word|excel)\b/i.test(t))e.textContent=t.replace(/^(word|excel)/i,'PDF');else if(/^editable$/i.test(t)||/^working sheet$/i.test(t))e.textContent='VIEW ONLY';});}setInterval(b,700);b();})();

;(function(){setInterval(function(){var s=document.querySelector('[aria-label="Reading progress"]');if(!s)return;document.querySelectorAll('div,span,output').forEach(function(e){if(!e.children.length&&/^\d+%$/.test(e.textContent.trim()))e.textContent=s.value+'%';});},500);})();

;(function(){var touched=false;['wheel','touchstart','keydown'].forEach(function(ev){addEventListener(ev,function(){touched=true;},{passive:true});});function clearOld(){try{Object.keys(localStorage).forEach(function(k){if(/progress|reading|scroll|position/i.test(k))localStorage.removeItem(k);});}catch(e){}}document.addEventListener('click',function(e){var b=e.target.closest?e.target.closest('button'):null;if(b&&/reset to top/i.test(b.getAttribute('aria-label')||b.title||'')){clearOld();[500,1500,3000].forEach(function(d){setTimeout(clearOld,d);});}},true);var had=false;try{had=!!localStorage.getItem('tamkin-furthest-v1');}catch(e){}if(!had&&!location.hash)[300,1000,2000,3500].forEach(function(d){setTimeout(function(){if(!touched){clearOld();scrollTo(0,0);}},d);});})();
