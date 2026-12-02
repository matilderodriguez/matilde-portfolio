(()=>{
'use strict';

const labels={
  home:'Overview',case:'Case Study',workspace:'Review Workspace',
  bilingual:'Review Workspace / Bilingual Document QA',review:'Review Workspace / AI Glossary QA',
  documents:'Review Workspace / Full Document Review',evidence:'Evidence Library',report:'Quality Report'
};
const $=id=>document.getElementById(id);
const desktop=window.matchMedia('(min-width:721px)');
const menu=$('qa-menu');

function display(moveFocus=false){
  const name=location.hash.slice(1);
  const requested=$(name);
  const detail=requested?.matches('details[data-module]')?requested:null;
  const route=detail?.dataset.module||name;
  const active=Object.prototype.hasOwnProperty.call(labels,route)?route:'home';
  for(const key of Object.keys(labels))$(key).hidden=key!==active;
  $('module-location').textContent=labels[active];
  const current=active==='bilingual'||active==='review'||active==='documents'?'workspace':active;
  for(const link of $('module-nav').querySelectorAll('a')){
    if(link.getAttribute('href')==='#'+current)link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  menu.open=desktop.matches;
  if(detail){
    detail.open=true;
    detail.scrollIntoView();
    if(moveFocus)detail.querySelector('summary').focus({preventScroll:true});
  }else{
    window.scrollTo(0,0);
    const heading=$(active).querySelector('h2')||document.querySelector('h1');
    if(moveFocus&&heading){
      heading.tabIndex=-1;
      heading.focus({preventScroll:true});
    }
  }
}

desktop.addEventListener('change',()=>{menu.open=desktop.matches});
window.addEventListener('hashchange',()=>display(true));
$('module-nav').addEventListener('click',()=>{if(!desktop.matches)menu.open=false});

let printStates=[];
window.addEventListener('beforeprint',()=>{
  printStates=Array.from(document.querySelectorAll('#report details')).map(d=>[d,d.open]);
  for(const [d] of printStates)d.open=true;
});
window.addEventListener('afterprint',()=>{
  for(const [d,open] of printStates)d.open=open;
  printStates=[];
});

const session=$('bq-work'),status=$('bq-summary');
function syncReport(){
  const loaded=!session.hidden;
  $('bq-export').disabled=!loaded;
  $('bq-report-note').textContent=loaded?status.textContent:'No bilingual document session loaded.';
}
const observer=new MutationObserver(syncReport);
observer.observe(session,{attributes:true,attributeFilter:['hidden']});
observer.observe(status,{childList:true,subtree:true,characterData:true});
syncReport();
display();
})();
