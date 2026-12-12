/* Interactive Code Lab — independent teaching demonstrations, no network. */
(function(){
"use strict";
function structural(input){
 const rows=input.split(/\r?\n/).map((text,index)=>({line:index+1,text})).filter(x=>x.text.trim()).map(x=>({line:x.line,fields:x.text.split("|").map(y=>y.trim())}));
 if(!rows.length)return "NO RECORDS / Enter a line to test its structure.";
 const counts=rows.map(x=>x.fields.length);
 const bad=rows.filter(row=>row.fields.length!==3||row.fields.some(x=>!x)).map(row=>row.line);
 return "Fields per record: "+counts.join(" | ")+"\n"+(bad.length?"PATTERN INTERRUPTED / Check input line"+(bad.length===1?" ":"s ")+bad.join(", ")+". Expected three non-empty fields.":"PATTERN RECOGNISED / Every record has three non-empty fields.");
}
function evidence(source,quote){
 const norm=x=>x.replace(/\s+/g," ").trim();
 const q=norm(quote);
 if(!q)return "Enter words to find.";
 return norm(source).includes(q)?"TEXT MATCH / These words occur in the source. Meaning not verified.":"NO TEXT MATCH / These exact words do not occur. Meaning not verified.";
}
function boot(){
 const root=document.getElementById("code-lab");if(!root)return;
 const q=id=>root.querySelector("#"+id);
 const data=q("lab-rows"),src=q("lab-source"),quote=q("lab-quote"),toggle=q("lab-change-pattern");
 const defaults={rows:data.value,source:src.value,quote:quote.value};
 let exampleBroken=false;
 function runStructure(){q("lab-structure-output").textContent=structural(data.value)}
 function runEvidence(){q("lab-evidence-output").textContent=evidence(src.value,quote.value)}
 data.addEventListener("input",()=>{exampleBroken=false;toggle.textContent="RESTORE EXAMPLE";runStructure()});
 toggle.addEventListener("click",()=>{
  if(exampleBroken||data.value!==defaults.rows){data.value=defaults.rows;exampleBroken=false;}
  else{data.value="A | 10 | ACTIVE\nB | 20\nC | 30 | INACTIVE";exampleBroken=true;}
  toggle.textContent=exampleBroken?"RESTORE EXAMPLE":"BREAK THE PATTERN";runStructure();
 });
 src.addEventListener("input",runEvidence);quote.addEventListener("input",runEvidence);
 q("lab-reset-evidence").addEventListener("click",()=>{src.value=defaults.source;quote.value=defaults.quote;runEvidence()});
 function bindChoices(attribute,handler){
  const buttons=[...root.querySelectorAll("["+attribute+"]")];
  buttons.forEach(button=>{button.setAttribute("aria-pressed","false");button.addEventListener("click",()=>{
   buttons.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
   handler(button.getAttribute(attribute));
  })});
 }
 function feedback(id,message){const el=q(id);el.textContent=message;el.hidden=!message;el.dataset.result=message.startsWith("CORRECT /")?"correct":message.startsWith("INCORRECT /")?"incorrect":"";}
 bindChoices("data-evidence-choice",choice=>feedback("lab-evidence-feedback",({
  a:"INCORRECT / Compare the action in the proposed instruction with the action in the source. Try again.",
  b:"INCORRECT / Look for an explicit statement that rules out the proposed instruction. Try again.",
  c:"CORRECT / Inspection is required; the source gives no replacement interval."
 })[choice]));
 let first=false,second=false;
 function clearChoices(attr){root.querySelectorAll("["+attr+"]").forEach(b=>b.setAttribute("aria-pressed","false"))}
 function renderMap(){
  q("lab-map-step-two").hidden=!first;
  q("lab-map-completed").hidden=!(first&&second);
  q("lab-map-status").textContent=first&&second?"MAP COMPLETE / Readings travel from sensor to controller to display.":first?"First connection established. Now choose the second arrow.":"Choose the first arrow to start connecting the components.";
 }
 bindChoices("data-map-first",choice=>{
  first=choice==="correct";second=false;clearChoices("data-map-second");feedback("lab-map-second-feedback","");clearChoices("data-map-limit");feedback("lab-map-limit-feedback","");
  feedback("lab-map-first-feedback",first?"CORRECT / The sensor sends readings to the controller.":"INCORRECT / Check which component receives the readings. Try the other direction.");renderMap();
 });
 bindChoices("data-map-second",choice=>{
  if(!first)return;second=choice==="correct";clearChoices("data-map-limit");feedback("lab-map-limit-feedback","");
  feedback("lab-map-second-feedback",second?"CORRECT / The controller sends readings to the display.":"INCORRECT / Identify the component that presents the readings. Try the other direction.");renderMap();
 });
 bindChoices("data-map-limit",choice=>feedback("lab-map-limit-feedback",choice==="no"?"CORRECT / No temperature-changing relationship is established.":"INCORRECT / Look for an explicit statement about changing temperature."));
 q("lab-map-reset").addEventListener("click",()=>{first=false;second=false;for(const attr of ["data-map-first","data-map-second","data-map-limit"])clearChoices(attr);for(const id of ["lab-map-first-feedback","lab-map-second-feedback","lab-map-limit-feedback"])feedback(id,"");renderMap()});
 renderMap();runStructure();runEvidence();
}
if(typeof document!=="undefined"){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot()}
if(typeof module!=="undefined"&&module.exports)module.exports={structural,evidence};
})();