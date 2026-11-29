/* Interactive Code Lab — independent teaching demonstrations, no network. */
(function(){
"use strict";
function structural(input){
 const rows=input.split(/\r?\n/).filter(x=>x.trim()).map(x=>x.split("|").map(y=>y.trim()));
 const counts=rows.map(x=>x.length);
 const uniform=rows.length>0&&rows.every(row=>row.length===3&&row.every(Boolean));
 return (uniform?"ALL RECORDS COMPLETE":"CHECK THE RECORDS / Each line needs three non-empty fields.")+"\nRecords: "+rows.length+"\nFields per record: "+(counts.join(", ")||"—")+"\nThis checks format, not accuracy.";
}
function evidence(source,quote){
 const norm=x=>x.replace(/\s+/g," ").trim();
 const q=norm(quote);
 if(!q)return "STATUS: ENTER A PASSAGE\nNo evidence comparison performed.";
 const found=norm(source).includes(q);
 return "TEXT MATCH: "+(found?"FOUND":"NOT FOUND")+"\n"+(found?"The passage occurs in the source.":"No matching passage was found.")+"\nMEANING / CLAIM SUPPORT: NOT VALIDATED";
}
function boot(){
 const root=document.getElementById("code-lab");
 if(!root)return;
 const q=id=>root.querySelector("#"+id);
 const data=q("lab-rows"),src=q("lab-source"),quote=q("lab-quote");
 const defaults={rows:data.value,source:src.value,quote:quote.value};
 let missing=false;const simulate=q("lab-simulate-missing");if(simulate)simulate.addEventListener("click",()=>{missing=!missing;q("lab-status-b").textContent=missing?"MISSING":"ACTIVE";q("lab-status-b").style.color=missing?"#ff9292":"";simulate.textContent=missing?"RESTORE MISSING INFORMATION":"SIMULATE A MISSING VALUE";q("lab-table-feedback").textContent=missing?"INCOMPLETE RECORD / Equipment B is missing its operating status.":"ALL RECORDS COMPLETE / Each equipment record contains the three expected fields.";});
 function runStructure(){q("lab-structure-output").textContent=structural(data.value)}
 function runEvidence(){q("lab-evidence-output").textContent=evidence(src.value,quote.value)}
 data.addEventListener("input",runStructure);
 src.addEventListener("input",runEvidence);
 quote.addEventListener("input",runEvidence);
 q("lab-reset-structure").addEventListener("click",()=>{data.value=defaults.rows;runStructure();data.focus()});
 q("lab-reset-evidence").addEventListener("click",()=>{src.value=defaults.source;quote.value=defaults.quote;runEvidence();quote.focus()});
 q("lab-change-pattern").addEventListener("click",()=>{data.value="A | 10 | ACTIVE\nB | 20\nC | 30 | INACTIVE";runStructure()});
 q("lab-change-claim").addEventListener("click",()=>{quote.value="Replace the seal before every startup.";runEvidence()});
 function bindChoices(attribute, output, messages){
  const buttons=[...root.querySelectorAll("["+attribute+"]")];
  buttons.forEach(button=>{
   button.setAttribute("aria-pressed","false");
   button.addEventListener("click",()=>{
    buttons.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
    const choice=button.getAttribute(attribute);
    q(output).textContent=messages[choice];
   });
  });
 }
 bindChoices("data-evidence-choice","lab-evidence-feedback",{
  a:"CORRECT / The extract explicitly instructs the reader to inspect the seal before startup.",
  b:"INCORRECT / Inspecting a seal and replacing it are different actions. The source does not require replacement.",
  c:"INCORRECT / Recording pressure is an instruction, not a guarantee of safe operation."
 });
 bindChoices("data-limit-choice","lab-limit-feedback",{
  yes:"INCORRECT / The extract gives an inspection instruction, but no replacement interval.",
  no:"CORRECT / No replacement interval is given. Do not invent one."
 });
 const mapState={first:null,second:null};
 function renderMap(){
  const step=q("lab-map-step-two"),complete=q("lab-map-completed");if(step)step.hidden=mapState.first!=="correct";if(complete)complete.hidden=!(mapState.first==="correct"&&mapState.second==="correct");
  q("lab-map-edge-one").textContent=mapState.first==="correct"?"↓ sends readings to":"? / relationship pending";
  q("lab-map-edge-two").textContent=mapState.second==="correct"?"↓ sends readings to":"? / relationship pending";
  q("lab-map-status").textContent=mapState.first==="correct"&&mapState.second==="correct"?"You have turned the written description into a diagram. Both connections are supported by the source.":"Select both source-supported relationships to complete the map.";
 }
 for(const [key,attr,output] of [["first","data-map-first","lab-map-first-feedback"],["second","data-map-second","lab-map-second-feedback"]]){
  const buttons=[...root.querySelectorAll("["+attr+"]")];
  buttons.forEach(button=>{
   button.setAttribute("aria-pressed","false");
   button.addEventListener("click",()=>{
    buttons.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
    mapState[key]=button.getAttribute(attr);
    if(key==="first"){mapState.second=null;root.querySelectorAll("[data-map-second],[data-map-limit]").forEach(b=>b.setAttribute("aria-pressed","false"));q("lab-map-second-feedback").textContent="Select an answer.";q("lab-map-limit-feedback").textContent="Select Yes or No."; }
    q(output).textContent=mapState[key]==="correct"?"CORRECT / This follows the source.":"INCORRECT / Read the description again.";
    renderMap();
   });
  });
 }
 bindChoices("data-map-limit","lab-map-limit-feedback",{
  yes:"INCORRECT / Receiving readings does not establish that the controller changes temperature.",
  no:"CORRECT / Leave that relationship out unless further evidence supports it."
 });
 q("lab-map-reset").addEventListener("click",()=>{
  mapState.first=null;mapState.second=null;
  root.querySelectorAll("[data-map-first],[data-map-second],[data-map-limit]").forEach(b=>b.setAttribute("aria-pressed","false"));
  q("lab-map-first-feedback").textContent="Choose the direction supported by the brief.";
  q("lab-map-second-feedback").textContent="Select an answer.";
  q("lab-map-limit-feedback").textContent="Select Yes or No.";
  renderMap();
 });
 renderMap();
 runStructure();runEvidence();
}
if(typeof document!=="undefined"){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot()}
if(typeof module!=="undefined"&&module.exports)module.exports={structural,evidence};
})();