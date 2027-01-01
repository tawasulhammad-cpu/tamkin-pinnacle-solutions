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
