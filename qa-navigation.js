(()=>{'use strict';
const labels={home:'Lab menu',case:'Case Study',workspace:'Review Workspace',bilingual:'Review Workspace / Bilingual Document QA',review:'Review Workspace / AI Glossary QA',evidence:'Evidence Library',report:'Quality Report'};
const $=id=>document.getElementById(id);
function route(hash){const name=hash.replace(/^#/,'');return Object.prototype.hasOwnProperty.call(labels,name)?name:'home'}
function display(){const active=route(location.hash);for(const key of Object.keys(labels))$(key).hidden=key!==active;$('module-nav').hidden=active==='home';$('module-location').textContent=labels[active];window.scrollTo(0,0)}
window.addEventListener('hashchange',display);
const session=$('bq-work'),status=$('bq-summary');
function syncReport(){const loaded=!session.hidden;$('bq-export').disabled=!loaded;$('bq-report-note').textContent=loaded?status.textContent:'No bilingual document session loaded.'}
const observer=new MutationObserver(syncReport);observer.observe(session,{attributes:true,attributeFilter:['hidden']});observer.observe(status,{childList:true,subtree:true,characterData:true});syncReport();display();
})();