#!/usr/bin/env python3
"""Rasterize PDFs (no text layer), encrypt with owner-password permissions,
and patch the member viewer to a canvas-only view-only viewer."""
import json, os, subprocess, sys, tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OWNER = os.environ.get("PDF_OWNER_PASSWORD", "")
if not OWNER:
    sys.exit("PDF_OWNER_PASSWORD secret is required")

def run(cmd):
    print("+", " ".join(cmd[:6]), "...", flush=True)
    subprocess.run(cmd, check=True)

def out(cmd):
    return subprocess.run(cmd, check=True, capture_output=True, text=True).stdout

manifest = []
pdfs = sorted(p for p in (ROOT / "docs").rglob("*.pdf") if ".git" not in p.parts)
print(f"Found {len(pdfs)} PDFs")
for pdf in pdfs:
    rel = str(pdf.relative_to(ROOT))
    with tempfile.TemporaryDirectory() as td:
        raster = Path(td) / "raster.pdf"
        protected = Path(td) / "protected.pdf"
        run(["gs", "-dSAFER", "-dBATCH", "-dNOPAUSE", "-sDEVICE=pdfimage24",
             "-r150", "-dJPEGQ=82", f"-sOutputFile={raster}", str(pdf)])
        run(["qpdf", "--encrypt", "", OWNER, "256", "--print=none",
             "--modify=none", "--extract=n", "--annotate=n", "--form=n",
             "--assemble=n", "--modify-other=n", "--cleartext-metadata",
             "--", str(raster), str(protected)])
        text = out(["pdftotext", str(protected), "-"])
        chars = len("".join(text.split()))
        info = out(["pdfinfo", str(protected)])
        pages = [l for l in info.splitlines() if l.startswith("Pages:")][0].split()[1]
        enc = out(["qpdf", "--show-encryption", str(protected)])
        print(rel, "pages=" + pages, "extractable_text_chars=" + str(chars))
        print("\n".join(l for l in enc.splitlines() if "print" in l or "extract" in l or "modify" in l))
        if chars:
            sys.exit(f"Text layer remains in {rel}: {chars} chars")
        protected.replace(pdf)
        manifest.append({"file": rel, "pages": int(pages), "extractable_text_chars": chars,
                         "rasterized": True, "encrypted": True,
                         "permissions": "print=none modify=none extract=n annotate=n form=n assemble=n"})
(ROOT / "docs" / "protected-manifest.json").write_text(json.dumps(manifest, indent=2) + "\n")

JS = r'''
/* TAMKIN_VIEW_ONLY_V25: canvas-only viewer, no text layer, copy scramble */
(function(){
  if(window.__tamkinViewOnlyV25)return; window.__tamkinViewOnlyV25=true;
  var style=document.createElement('style');
  style.textContent='#tamkin-v25{position:fixed;inset:0;z-index:99999;background:rgba(8,12,20,.96);display:flex;flex-direction:column}#tamkin-v25 header{display:flex;gap:12px;align-items:center;padding:12px 16px;color:#fff;font:600 15px system-ui}#tamkin-v25 .pages{flex:1;overflow:auto;text-align:center;padding:16px}#tamkin-v25 canvas{display:block;margin:0 auto 16px;max-width:100%;height:auto;background:#fff;box-shadow:0 8px 32px rgba(0,0,0,.5)}#tamkin-v25 button{cursor:pointer;border:1px solid #c9a227;background:#101827;color:#fff;border-radius:8px;padding:7px 12px}#documents,.doc-card,#tamkin-v25,#tamkin-v25 *{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important}@media print{#tamkin-v25,#documents{display:none!important}body{display:none!important}}';
  document.head.appendChild(style);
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
  function render(){var box=document.querySelector('#tamkin-v25 .pages');if(!box)return;box.textContent='Loading view-only document...';loadPdfJs().then(function(pdfjs){return pdfjs.getDocument({url:currentUrl,httpHeaders:{'X-Tamkin-Viewer':'canvas-v25'}}).promise;}).then(function(pdf){box.innerHTML='';var chain=Promise.resolve();for(var n=1;n<=pdf.numPages;n++){(function(num){chain=chain.then(function(){return pdf.getPage(num).then(function(page){var vp=page.getViewport({scale:zoom});var c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;c.setAttribute('aria-label','Page '+num+' of '+pdf.numPages);box.appendChild(c);return page.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;});});})(n);}return chain;}).catch(function(){box.textContent='This document could not be displayed in the view-only viewer.';});}
  window.addEventListener('click',function(e){var link=e.target.closest&&e.target.closest('a[href*=".pdf"],a[href*="docs.google.com"],a[href*="spreadsheets"],a[href*=".xlsx"]');var btn=e.target.closest&&e.target.closest('[data-doc-view]');var card=e.target.closest&&e.target.closest('.doc-card');var url=link?link.href:(card&&card.querySelector('a[href*=".pdf"]')?card.querySelector('a[href*=".pdf"]').href:'');if(!url||(!link&&!btn))return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();var title=(card&&card.querySelector('h3')?card.querySelector('h3').textContent.trim():'Document');if(url.indexOf('.pdf')<0){var t=(card?card.textContent:'')+title;url=t.indexOf('Legalities')>-1?'/docs/masters/tamkin-legalities-workbook.pdf':t.indexOf('Neuron')>-1?'/docs/masters/tamkin-neuron-map-workbook.pdf':'/docs/masters/tamkin-operational-structure-sheet.pdf';}openViewer(url,title);},true);
})();
'''
for name in ["enhancements-v24.js", "enhancements-v23.js", "enhancements-v22.js"]:
    p = ROOT / name
    if p.exists():
        s = p.read_text()
        if "TAMKIN_VIEW_ONLY_V25" not in s:
            p.write_text(s.rstrip() + "\n" + JS)
            print("Patched", name)
print("Protected", len(manifest), "PDFs; viewer patched")
