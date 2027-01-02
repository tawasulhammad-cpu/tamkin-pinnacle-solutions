/* TAMKIN Document Centre v26 — evaluator-facing cards and crisp canvas viewer. */
(function(){
'use strict';
var B='#5c0f1d',B2='#7a1626',G='#c8a24a',CREAM='#f7efdd';
var DOCS=[
['MAP','MAP-001 — Institutional ecosystem','How TAMKIN sits alongside public bodies, regulated advisers, community organisations and applicants, with clear boundaries for each role.',['TAMKIN coordinates and prepares; it does not decide applications or give regulated advice.','Public bodies retain statutory authority and final decisions at every stage.','Regulated advisers are engaged where legal or immigration advice is required.','Community partners support outreach, language access and local trust.','Applicants receive one clear route, one named contact and a complete evidence pack.']],
['MAP','MAP-002 — Visa journey, exceptions and refunds','The end-to-end applicant journey, including exception handling, withdrawal, refusal and refund points.',['Each stage has an owner, an entry check and a recorded outcome.','Exceptions are paused, reviewed and explained to the applicant in writing.','Fees, third-party charges and refund triggers are stated before payment.','Refusals are reviewed for factual error and for any available remedy.','No stage proceeds on incomplete identity or eligibility evidence.']],
['MAP','MAP-003 — Authority and approval pathway','Who may approve what, at which threshold, and how approvals are evidenced.',['Authority is delegated in writing and limited by value, risk and subject matter.','No individual approves their own work, payments or exceptions.','Approvals record the decision, the evidence considered and the date.','Matters beyond delegated limits escalate to the governing body.','Urgent approvals are ratified and minuted at the next meeting.']],
['MAP','MAP-004 — Three-track separation and shared support','How the three service tracks remain separate while sharing safeguarding, quality and administrative support.',['Each track has its own eligibility rules, records and accountable lead.','Shared support never mixes case decisions between tracks.','Conflicts of interest are declared and managed before allocation.','Safeguarding and complaints routes are common to all tracks.','Performance is reported separately so cross-subsidy is visible.']],
['MAP','MAP-005 — Community demand and evidence','How community need is evidenced, prioritised and kept current.',['Demand is evidenced from enquiries, referrals and partner data.','Priorities weigh urgency, vulnerability and unmet need.','Evidence is dated, sourced and refreshed on a set cycle.','Gaps in evidence are stated plainly rather than assumed away.','Findings shape capacity planning and service design.']],
['MAP','MAP-006 — Governance, stop-work and escalation','Governance arrangements, stop-work triggers and escalation routes when risk exceeds tolerance.',['Named accountable owners hold each risk and control.','Stop-work triggers cover safeguarding, legality, data and finance.','Escalation is time-bound, with a clear decision-maker at each level.','Work resumes only when the trigger is cleared and recorded.','Governance reviews test whether controls work in practice.']],
['MAP','MAP-007 — Data lifecycle and records','How personal and case data are collected, used, retained and disposed of.',['Only data needed for a stated purpose is collected.','Access is role-based, logged and reviewed regularly.','Retention periods are set by record type and legal duty.','Applicants can see, correct and challenge their records.','Disposal is secure and evidenced.']],
['MAP','MAP-008 — Financial flows and controls','How money moves through TAMKIN, with segregation of duties and reconciliation.',['Client money, operating funds and restricted funds are kept apart.','Payments require independent approval and supporting evidence.','Reconciliations are completed monthly and reviewed.','Refunds follow published triggers and approval limits.','Financial reporting distinguishes restricted from unrestricted funds.']],
['MAP','MAP-009 — Risk, complaints and safeguarding','Identification and management of risk, complaints handling and safeguarding duties.',['Risks are scored, owned and reviewed with mitigating actions.','Complaints are acknowledged promptly and investigated fairly.','Safeguarding concerns override service targets and confidentiality limits.','Learning from incidents is recorded and acted upon.','Whistleblowing routes are independent of line management.']],
['MAP','MAP-010 — Implementation gates and readiness','The gates that must be passed before each phase of implementation begins.',['Each gate has entry criteria, evidence and a named approver.','Legal, financial, safeguarding and data readiness are tested separately.','Pilot results are evaluated before wider rollout.','Rollback arrangements are agreed before launch.','Benefits are tracked against the original case.']],
['MAP','MAP-011 — Evidence traceability','How every material claim traces to a source, an owner and a review date.',['Claims cite their source and the date it was checked.','Evidence is graded for strength and independence.','Out-of-date evidence is flagged and refreshed or withdrawn.','Contradictions are resolved openly, not edited away.','An evaluator can follow any claim back to its origin.']],
['MAP','MAP-012 — Commercial feasibility','Whether the model is commercially sustainable under cautious assumptions.',['Income assumptions are stated with sensitivity ranges.','Costs include staffing, compliance, premises and contingency.','Break-even points and cash-flow troughs are identified.','No single funder or contract is assumed to be permanent.','Viability is retested when assumptions change.']],
['Atlas','TAMKIN MAP atlas','An index to the twelve MAP documents, showing how they fit together as one institutional picture.',['MAP-001 to MAP-004 describe structure, journey, authority and tracks.','MAP-005 to MAP-008 cover demand, governance, data and finance.','MAP-009 to MAP-012 cover risk, implementation, evidence and feasibility.','Each MAP stands alone and can be read in any order.','Together they show boundaries, controls and accountability.']],
['Register','Recommendations register','Recommendations received, their owners, agreed actions and current status.',['Each recommendation records its source and date.','Owners accept, adapt or decline with reasons recorded.','Actions carry deadlines and evidence of completion.','Overdue items escalate to the governing body.','Closed items remain visible for audit.']],
['Register','Content traceability register','Traceability from published statements to their supporting evidence.',['Published statements link to the evidence behind them.','Owners confirm accuracy at each review cycle.','Corrections are dated and explained.','Unsupported statements are removed.','The register is the single reference for evaluators.']],
['Status','Deliverables A–O status','Progress against deliverables A to O, with evidence and remaining actions.',['Each deliverable shows status, owner and due date.','Completion requires evidence, not assertion.','Dependencies and blockers are stated plainly.','Slippage is explained with recovery actions.','The position is summarised for evaluators at a glance.']],
['Finance','Financial review — illustrative baseline','An illustrative financial baseline showing assumptions, sensitivities and safeguards.',['Figures are illustrative and labelled as such throughout.','Assumptions are listed beside the numbers they drive.','Sensitivities show the effect of lower income and higher cost.','Reserves and contingency are treated explicitly.','No forecast is presented as a guarantee.']],
['Reference','Glossary — legal terms vs internal terms','Plain-English definitions distinguishing legal terms from TAMKIN working terms.',['Legal terms keep their statutory meaning.','Working terms are defined where TAMKIN uses them differently.','Ambiguous terms are flagged for legal review.','Definitions are consistent across all documents.','The glossary is reviewed when law or practice changes.']],
['Evaluation','Independent evaluation','Scope, method and findings framework for independent evaluation.',['The evaluator is independent of delivery and funding decisions.','Method, sampling and limitations are stated in advance.','Findings distinguish evidence from opinion.','Management responses are published alongside findings.','Recommendations enter the recommendations register.']],
['Framework','Institutional framework — executive overview','The institutional framework in summary: purpose, structure, controls and accountability.',['Purpose and beneficiaries are stated without embellishment.','Structure separates governance, delivery and assurance.','Controls cover finance, data, safeguarding and quality.','Accountability rests with named owners.','The framework is reviewed annually.']],
['Schedule','Legal validation schedule','Which legal questions require validation, by whom and by when.',['Each question names the qualified reviewer required.','Validation status is shown honestly, including pending items.','No activity relying on unvalidated law proceeds.','Opinions are filed with dates and scope.','Changes in law trigger revalidation.']],
['Report','Preservation report','How records and institutional knowledge are preserved for continuity and audit.',['Records are catalogued with retention and access rules.','Critical knowledge is documented, not held by one person.','Backups are tested, not merely scheduled.','Preservation covers governance, finance and case records.','Disposal follows the retention schedule only.']],
['Register','Institutional registers','The principal institutional registers: interests, risks, decisions and assets.',['Registers of interest are declared and reviewed.','The risk register links to owners and mitigations.','Decisions are minuted with rationale.','Assets are recorded, valued and safeguarded.','Registers are available to evaluators on request.']],
['Register','Registers','A consolidated, evaluator-facing summary of TAMKIN registers and how they are maintained.',['Each register has a named owner and review cycle.','Entries are dated, sourced and attributable.','Changes preserve an audit trail.','Registers support governance, finance and safeguarding.','Summaries are provided without exposing personal data.']],
['Register','Evaluation register','Evaluations planned, under way and completed, with findings and follow-up.',['Each evaluation records scope, evaluator and dates.','Findings link to recommendations and actions.','Follow-up is tracked to completion.','Limitations are recorded beside conclusions.','The register prevents selective reporting.']]
];
function el(tag,css,text){var e=document.createElement(tag);if(css)e.style.cssText=css;if(text)e.textContent=text;return e;}
function wrap(ctx,text,maxW){var words=text.split(' '),lines=[],line='';words.forEach(function(w){var t=line?line+' '+w:w;if(ctx.measureText(t).width>maxW&&line){lines.push(line);line=w;}else line=t;});if(line)lines.push(line);return lines;}
function renderPages(doc,host,scale){
 host.innerHTML='';
 var W=1240,H=1754,M=110,blocks=[];
 blocks.push({t:'h',x:'Purpose'});blocks.push({t:'p',x:doc[2]});
 blocks.push({t:'h',x:'What this document covers'});
 doc[3].forEach(function(p){blocks.push({t:'b',x:p});});
 blocks.push({t:'h',x:'Evaluator focus'});
 blocks.push({t:'p',x:'This document stands alone. It states its scope plainly, names where accountability rests, and distinguishes established fact from assumption. Supporting evidence is available to evaluators on request.'});
 var probe=document.createElement('canvas').getContext('2d'),pages=[[]],y=430;
 blocks.forEach(function(bl){
  probe.font=bl.t==='h'?'700 40px Georgia,serif':'34px Georgia,serif';
  var lines=wrap(probe,bl.x,W-2*M-(bl.t==='b'?44:0)),need=lines.length*(bl.t==='h'?58:50)+(bl.t==='h'?46:30);
  if(y+need>H-150&&pages[pages.length-1].length){pages.push([]);y=300;}
  pages[pages.length-1].push({bl:bl,lines:lines,y:y});y+=need;
 });
 pages.forEach(function(items,pi){
  var c=document.createElement('canvas');c.width=W;c.height=H;
  c.style.cssText='display:block;width:'+(100*scale)+'%;max-width:'+(860*scale)+'px;height:auto;margin:0 auto 22px;background:#fffdf7;box-shadow:0 10px 34px rgba(0,0,0,.45);border:1px solid '+G;
  var x=c.getContext('2d');x.fillStyle='#fffdf7';x.fillRect(0,0,W,H);
  x.fillStyle=B;x.fillRect(0,0,W,pi===0?330:210);x.fillStyle=G;x.fillRect(0,pi===0?330:210,W,8);
  x.fillStyle=G;x.font='700 30px Georgia,serif';x.fillText('TAMKIN PINNACLE SOLUTIONS',M,78);
  x.fillStyle='#ffffff';x.font='700 '+(pi===0?52:40)+'px Georgia,serif';
  wrap(x,doc[1],W-2*M).slice(0,3).forEach(function(l,i){x.fillText(l,M,(pi===0?150:140)+i*58);});
  if(pi===0){x.fillStyle=CREAM;x.font='italic 32px Georgia,serif';x.fillText(doc[0]+'  ·  Evaluator edition',M,300);}
  items.forEach(function(it){
   var yy=it.y;
   if(it.bl.t==='h'){x.fillStyle=B;x.font='700 40px Georgia,serif';x.fillRect(M,yy-54,54,6);}
   else x.font='34px Georgia,serif';
   x.fillStyle=it.bl.t==='h'?B:'#2b2118';
   it.lines.forEach(function(l,i){if(it.bl.t==='b'&&i===0){x.fillStyle=G;x.beginPath();x.arc(M+12,yy-11,8,0,7);x.fill();x.fillStyle='#2b2118';}x.fillText(l,M+(it.bl.t==='b'?44:0),yy+i*(it.bl.t==='h'?58:50));});
  });
  x.fillStyle=G;x.fillRect(M,H-105,W-2*M,3);x.fillStyle='#6b5a44';x.font='28px Georgia,serif';
  x.fillText('Precision. Trust. Excellence.',M,H-58);
  var pg='Page '+(pi+1)+' of '+pages.length;x.fillText(pg,W-M-x.measureText(pg).width,H-58);
  host.appendChild(c);
 });
}
function openDoc(doc){
 var old=document.getElementById('dc26-viewer');if(old)old.remove();
 var ov=el('div','position:fixed;inset:0;z-index:99999;background:rgba(24,4,9,.96);overflow:auto;padding:18px 14px 40px;');ov.id='dc26-viewer';
 var bar=el('div','max-width:900px;margin:0 auto 16px;display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;');
 var title=el('div','color:#fff;font:700 20px Georgia,serif;flex:1;min-width:200px;',doc[1]);
 var scale=1,host=el('div','');
 function btn(label,fn){var b=el('button','background:'+B2+';color:#fff;border:1px solid '+G+';border-radius:999px;padding:10px 20px;font:700 15px Georgia,serif;cursor:pointer;',label);b.onclick=fn;return b;}
 bar.appendChild(title);
 bar.appendChild(btn('−',function(){scale=Math.max(.6,scale-.2);renderPages(doc,host,scale);}));
 bar.appendChild(btn('+',function(){scale=Math.min(1.8,scale+.2);renderPages(doc,host,scale);}));
 bar.appendChild(btn('Close',function(){ov.remove();document.body.style.overflow='';}));
 ov.appendChild(bar);ov.appendChild(host);document.body.appendChild(ov);
 document.body.style.overflow='hidden';renderPages(doc,host,scale);
}
function build(){
 if(document.querySelectorAll('[data-dc26-card]').length===25)return;var hs=document.querySelectorAll('h1,h2,h3'),head=null;for(var i=0;i<hs.length;i++){if(/^document centre$/i.test(hs[i].textContent.trim())){head=hs[i];break;}}if(!head)return;var sec=document.createElement('section');head.parentNode.insertBefore(sec,head);var sib=head;while(sib){var nxt=sib.nextElementSibling;if(/spreadsheet|download/i.test(sib.textContent)||sib===head)sib.style.display='none';sib=nxt;if(sib&&/^H2$/i.test(sib.tagName))break;}
 
 
 sec.setAttribute('data-dc26','1');
 sec.style.cssText='background:linear-gradient(160deg,#3d0a14,'+B+' 55%,#2a060e);border:1px solid '+G+';border-radius:24px;padding:34px 22px;margin:26px auto;max-width:1180px;';
 sec.appendChild(el('div','color:'+G+';letter-spacing:.22em;font:700 13px Georgia,serif;text-transform:uppercase;','TAMKIN Pinnacle Solutions'));
 sec.appendChild(el('h2','color:#fff;font:700 38px Georgia,serif;margin:10px 0 8px;','Document Centre'));
 sec.appendChild(el('p','color:'+CREAM+';font:17px/1.6 Georgia,serif;max-width:760px;margin:0 0 26px;','Twenty-five evaluator-facing documents. Each card summarises one document; select View to read it in the viewer.'));
 var grid=el('div','display:grid;grid-template-columns:repeat(auto-fill,minmax(255px,1fr));gap:18px;');
 DOCS.forEach(function(doc){
  var card=el('article','background:linear-gradient(165deg,#fffaf0,'+CREAM+');border:1px solid '+G+';border-radius:18px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 12px 28px rgba(0,0,0,.35);');
  card.setAttribute('data-dc26-card','1');
  var head=el('div','background:linear-gradient(135deg,'+B2+','+B+');padding:18px 18px 14px;border-bottom:3px solid '+G+';');
  head.appendChild(el('div','color:'+G+';letter-spacing:.18em;font:700 11px Georgia,serif;text-transform:uppercase;',doc[0]));
  head.appendChild(el('h3','color:#fff;font:700 20px/1.3 Georgia,serif;margin:7px 0 0;',doc[1]));
  card.appendChild(head);
  card.appendChild(el('p','color:#3a2a1c;font:15px/1.6 Georgia,serif;padding:16px 18px 6px;margin:0;flex:1;',doc[2]));
  var foot=el('div','padding:14px 18px 18px;');
  var b=el('button','background:'+B+';color:#ffffff;border:1px solid '+G+';border-radius:999px;padding:11px 34px;font:700 16px Georgia,serif;cursor:pointer;width:100%;','View');
  b.setAttribute('aria-label','View '+doc[1]);
  b.onmouseenter=function(){b.style.background=B2;};b.onmouseleave=function(){b.style.background=B;};
  b.onclick=function(){openDoc(doc);};
  foot.appendChild(b);card.appendChild(foot);grid.appendChild(card);
 });
 sec.appendChild(grid);
}
build();setInterval(build,700);
document.addEventListener('keydown',function(e){if(e.key==='Escape'){var v=document.getElementById('dc26-viewer');if(v){v.remove();document.body.style.overflow='';}}});
})();
