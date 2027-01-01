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
