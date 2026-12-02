(()=>{'use strict';
const $=id=>document.getElementById('bq-'+id),ns='http://schemas.openxmlformats.org/wordprocessingml/2006/main';
let left=[],right=[],reviews={},names=[],isDemo=false;
function node(tag,text){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n}
function xmlParagraphs(xml){const doc=new DOMParser().parseFromString(xml,'application/xml');if(doc.getElementsByTagName('parsererror').length)throw Error('Invalid Word XML');const body=doc.getElementsByTagNameNS(ns,'body')[0];if(!body)throw Error('Missing document body');return Array.from(body.children).filter(p=>p.namespaceURI===ns&&p.localName==='p').map(p=>Array.from(p.getElementsByTagNameNS(ns,'r')).map(r=>{const props=Array.from(r.children).find(e=>e.localName==='rPr'&&e.namespaceURI===ns);const hi=props&&props.getElementsByTagNameNS(ns,'highlight')[0];return {text:Array.from(r.children).map(e=>e.localName==='t'?e.textContent:e.localName==='tab'?'\t':e.localName==='br'?'\n':'').join(''),yellow:!!hi&&hi.getAttributeNS(ns,'val')==='yellow'}}).filter(r=>r.text)).filter(p=>p.some(r=>r.text.trim()))}
async function documentXML(file){if(!file||file.size>30*1024*1024)throw Error('Choose a DOCX smaller than 30 MB.');const buf=await file.arrayBuffer(),v=new DataView(buf),bytes=new Uint8Array(buf);let e=-1;for(let i=v.byteLength-22;i>=Math.max(0,v.byteLength-65557);i--)if(v.getUint32(i,true)===0x06054b50&&i+22+v.getUint16(i+20,true)===v.byteLength){e=i;break}if(e<0)throw Error('Not a supported DOCX ZIP archive.');let p=v.getUint32(e+16,true);const count=v.getUint16(e+10,true);for(let n=0;n<count;n++){if(v.getUint32(p,true)!==0x02014b50)throw Error('Invalid ZIP directory.');const method=v.getUint16(p+10,true),size=v.getUint32(p+20,true),uncompressed=v.getUint32(p+24,true),len=v.getUint16(p+28,true),extra=v.getUint16(p+30,true),comment=v.getUint16(p+32,true),offset=v.getUint32(p+42,true),name=new TextDecoder().decode(bytes.slice(p+46,p+46+len));if(name==='word/document.xml'){if(uncompressed>12*1024*1024)throw Error('Document XML too large.');if(v.getUint32(offset,true)!==0x04034b50)throw Error('Invalid ZIP entry.');const start=offset+30+v.getUint16(offset+26,true)+v.getUint16(offset+28,true);if(start+size>bytes.length)throw Error('Truncated ZIP entry.');let out;if(method===0)out=bytes.slice(start,start+size);else if(method===8){if(typeof DecompressionStream==='undefined')throw Error('This browser does not support local DOCX decompression.');const reader=new Blob([bytes.slice(start,start+size)]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();const chunks=[];let total=0;while(true){const {done,value}=await reader.read();if(done)break;total+=value.length;if(total>12*1024*1024){await reader.cancel();throw Error('Document XML too large.')}chunks.push(value)}out=new Uint8Array(total);let at=0;for(const chunk of chunks){out.set(chunk,at);at+=chunk.length}}else throw Error('Unsupported ZIP compression.');if(out.length!==uncompressed)throw Error('ZIP size mismatch.');return new TextDecoder().decode(out)}p+=46+len+extra+comment}throw Error('Missing word/document.xml.')}
const plain=p=>(p||[]).map(r=>r.text).join('');
function protection(paragraph=[]){
  const spans=[];
  let current='';
  for(const run of paragraph){
    if(run.yellow){current+=run.text;continue}
    if(current.trim())spans.push(current.trim());
    current='';
  }
  if(current.trim())spans.push(current.trim());
  return {spans,complete:spans.length>0&&paragraph.every(run=>run.yellow||!run.text.trim())};
}

function preserves(spans,target){
  let remaining=target;
  return [...spans].sort((a,b)=>b.length-a.length).every(span=>{
    const index=remaining.indexOf(span);
    if(index<0)return false;
    remaining=remaining.slice(0,index)+'\0'.repeat(span.length)+remaining.slice(index+span.length);
    return true;
  });
}

const specificationLabels=[
  ['length', /\b(?:length|longitud|largo)\b/i],
  ['width', /\b(?:width|anchura|ancho)\b/i],
  ['height', /\b(?:height|altura|alto)\b/i],
  ['depth', /\b(?:depth|profundidad)\b/i],
  ['minimum temperature', /(?:minimum.*temperature|temperatura.*m[ií]nima)/i],
  ['maximum temperature', /(?:maximum.*temperature|temperatura.*m[aá]xima)/i],
  ['temperature', /\b(?:temperature|temperatura)\b/i],
  ['power', /\b(?:power|potencia)\b/i],
  ['voltage', /\b(?:voltage|tensi[oó]n|voltaje)\b/i],
  ['weight', /\b(?:weight|peso)\b/i],
];
const quantity=/(?<![\p{L}\p{N}.,])([+\-−]?\d+(?:(?:[.,]|[ \u00a0\u202f](?=\d{3}(?!\d)))\d+)*)(?:\s*(°\s*[CF]|mm|cm|km|m|kg|mg|g|mW|kW|W|mV|kV|V|mA|A|kHz|Hz|mL|L|lm|Pa|kPa|bar|%)(?![\p{L}\p{N}]))?/gu;

function canonicalNumber(raw,locale){
  const number=raw.replace('−','-');
  const pattern=locale==='en'
    ? /^[+-]?(?:\d+|\d{1,3}(?:,\d{3})+|\d{1,3}(?:[ \u00a0\u202f]\d{3})+)(?:\.\d+)?$/
    : /^[+-]?(?:\d+|\d{1,3}(?:\.\d{3})+|\d{1,3}(?:[ \u00a0\u202f]\d{3})+)(?:,\d+)?$/;
  if(!pattern.test(number))return null;
  const normal=number.replace(locale==='en'?/[, \u00a0\u202f]/g:/[. \u00a0\u202f]/g,'').replace(',','.');
  const [whole,fraction='']=normal.replace(/^[+-]/,'').split('.');
  const magnitude=whole.replace(/^0+(?=\d)/,'')+(fraction.replace(/0+$/,'')?'.'+fraction.replace(/0+$/,''):'');
  return normal.startsWith('-')&&magnitude!=='0'?'-'+magnitude:magnitude;
}

function specifications(text,locale){
  let end=0;
  return Array.from(text.matchAll(quantity),match=>{
    const context=text.slice(end,match.index);
    const label=specificationLabels.find(([,pattern])=>pattern.test(context))?.[0]||'';
    end=match.index+match[0].length;
    return {label,value:canonicalNumber(match[1],locale),unit:(match[2]||'').replace(/\s/g,''),raw:match[0]};
  });
}

function compareSpecifications(source,target){
  const en=specifications(source,'en'),es=specifications(target,'es');
  if(en.concat(es).some(item=>item.value===null))return 'Check number formatting against the source and target locales.';
  const uniquelyLabelled=items=>items.every(item=>item.label)&&new Set(items.map(item=>item.label)).size===items.length;
  const key=(items,labelled)=>JSON.stringify((labelled?[...items].sort((a,b)=>a.label.localeCompare(b.label)):items)
    .map(({label,value,unit})=>[labelled?label:'',value,unit]));
  const labelled=uniquelyLabelled(en)&&uniquelyLabelled(es);
  if(key(en,labelled)!==key(es,labelled)){
    const list=items=>items.map(item=>item.raw).join(' · ')||'none';
    return 'Possible specification mismatch. Check values, units and labels. EN: '+list(en)+' / ES: '+list(es);
  }
  return '';
}
function options(select,arr,empty){select.replaceChildren();if(empty){const o=node('option','Unmatched');o.value='-1';select.append(o)}arr.forEach((p,i)=>{const o=node('option',(i+1)+' / '+plain(p).slice(0,100));o.value=String(i);select.append(o)})}
function paint(el,p){el.replaceChildren();if(!p){el.textContent='No target selected.';return}for(const r of p){const n=node(r.yellow?'mark':'span',r.text);el.append(n)}}
function render(){const i=Number($('left').value),v=reviews[i];$('right').value=String(v?v.targetIndex:-1);$('decision').value=v?v.decision:'Pending';$('revision').value=v?v.revision:'';$('rationale').value=v?v.rationale:'';compare()}
function compare(){
  const a=left[Number($('left').value)],b=right[Number($('right').value)];
  paint($('en'),a);paint($('es'),b);
  const {spans,complete}=protection(a),lines=[];
  if(spans.length){
    lines.push(!$('protect').checked?'Confirm whether yellow text is protected.':
      complete?'Whole source paragraph is protected.':'Only yellow spans are protected. Review the remaining text.');
  }
  if(b){
    const specification=compareSpecifications(plain(a),plain(b));
    if(specification)lines.push(specification);
    if(!preserves(spans,plain(b)))lines.push('Check highlighted spans against the target.');
  }else lines.push('Select the corresponding target paragraph.');
  $('checks').textContent=lines.join(' · ')||'No difference detected in supported specification checks.';
}
function initialise(a,b,n,demo){if(!a.length||!b.length)throw Error('No supported non-empty body paragraphs found.');left=a;right=b;names=n;isDemo=demo;reviews={};options($('left'),left,false);options($('right'),right,true);$('work').hidden=false;$('status').textContent=(demo?'Fictional example. ':'Documents opened locally. ')+a.length+' source / '+b.length+' target paragraphs. '+a.filter(p=>protection(p).spans.length).length+' source paragraphs with direct yellow highlighting.';render();summary()}
function safeReplace(){return !Object.keys(reviews).length||confirm('Replace the current review? Export it first if needed.')}
$('load').onclick=async()=>{if(!safeReplace())return;try{$('status').textContent='Reading documents…';const a=$('source').files[0],b=$('target').files[0];const [x,y]=await Promise.all([documentXML(a),documentXML(b)]);initialise(xmlParagraphs(x),xmlParagraphs(y),[a.name,b.name],false)}catch(e){$('status').textContent='Unable to open documents: '+e.message}};
$('example').onclick=()=>{if(!safeReplace())return;initialise([[{text:'Product title:',yellow:true}],[{text:'LED strip, 3 m',yellow:false}],[{text:'Remote control included.',yellow:true}],[{text:'Rated power: 8',yellow:false}]],[[{text:'Product title:',yellow:true}],[{text:'Tira LED, 3 m',yellow:false}],[{text:'Remote control included.',yellow:true}],[{text:'Potencia nominal: 8',yellow:false}]],['Fictional EN','Fictional ES'],true)};
$('left').onchange=render;$('right').onchange=compare;$('protect').onchange=compare;
$('next').onclick=()=>{const i=Number($('left').value);if(i+1<left.length){$('left').value=String(i+1);render()}};
$('save').onclick=()=>{const i=Number($('left').value),j=Number($('right').value),decision=$('decision').value,rationale=$('rationale').value.trim(),revision=$('revision').value;if(decision!=='Pending'&&!rationale){$('summary').textContent='Provide evidence and rationale.';return}if(['Accepted','Protected / no error','Translation issue'].includes(decision)&&j<0){$('summary').textContent='Select corresponding target paragraph first.';return}if(decision==='Protected / no error'){
  const {complete}=protection(left[i]);
  if(!$('protect').checked||!complete||plain(left[i]).trim()!==plain(right[j]).trim()){
    $('summary').textContent='This decision requires confirmed protection for the whole source paragraph and exact preservation in the target.';
    return;
  }
}reviews[i]={targetIndex:j,decision,rationale,revision,scopeConfirmed:$('protect').checked,date:new Date().toISOString()};summary()};
function summary(){$('summary').textContent=Object.values(reviews).filter(v=>v.decision!=='Pending').length+' of '+left.length+' source paragraphs reviewed. Decisions remain in memory.';$('findings').replaceChildren();for(const [i,v] of Object.entries(reviews)){const a=node('article');a.append(node('strong','Source '+(Number(i)+1)+' / '+v.decision),node('p',v.rationale));$('findings').append(a)}}
$('export').onclick=()=>{const data={format:'bilingual-qa-v1',names,fictional:isDemo,source:left,target:right,reviews};const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=node('a');a.href=url;a.download='bilingual-qa-review.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};

/* Private main-body reader. Independent of bilingual review state. */
let fullDocs={},fullNames={},fullRequest=0;
const fullPlain=p=>p.map(r=>r.text).join('');

const exampleRows=[
  ['[Aster L4] LED strip · SKU [AL4-03]','Tira LED [Aster L4] · SKU [AL4-03]','Tira LED [Aster L4] · SKU [AL4-03]'],
  ['Product description','Descripción del producto','Descripción del producto'],
  ['Adjust the lighting to suit your space.','Ajusta la iluminación a tu espacio.','Ajusta la iluminación a tu espacio.'],
  ['Use the included remote control to dim the strip.','Usa el control remoto incluido para regular la intensidad de la tira.','Usa el mando a distancia incluido para regular la intensidad de la tira.'],
  ['Technical specifications','Especificaciones técnicas','Especificaciones técnicas'],
  ['Length: 3 m. Width: 8 mm. Minimum operating temperature: −5 °C.','Longitud: 3 cm. Anchura: 8 mm. Temperatura mínima de funcionamiento: 5 °C.','Longitud: 3 m. Anchura: 8 mm. Temperatura mínima de funcionamiento: −5 °C.'],
  ['Rated power: 12.','Potencia nominal: 12.','Potencia nominal: 12.'],
  ['Included accessories','Accesorios incluidos','Accesorios incluidos'],
  ['Remote control included.','Incluye mando a distancia.','Incluye mando a distancia.']
];
const exampleRuns=s=>s.split(/(\[[^\]]+\])/).filter(Boolean).map(t=>({text:t.startsWith('[')?t.slice(1,-1):t,yellow:t.startsWith('[')}));
let fullIsExample=true;
function openFullExample(){
  fullIsExample=true;
  fullDocs=Object.fromEntries(['en','es','rev'].map((k,i)=>[k,exampleRows.map(row=>exampleRuns(row[i]))]));
  fullNames={en:'Fictional English source',es:'Fictional Spanish draft',rev:'Fictional revised Spanish'};
  $('full-view').hidden=false;
  $('full-upload').open=false;
  $('full-mode').value='en';
  $('full-status').textContent='Fictional example · three versions';
  $('full-case').hidden=false;
  showFull();
}

function showFull(){
  const mode=$('full-mode').value,container=$('full-content');container.replaceChildren();
  $('full-note').textContent='';
  if(mode==='compare'){
    if(!fullDocs.es||!fullDocs.rev){$('full-note').textContent='Open both Spanish versions to compare.';return}
    $('full-note').textContent='Paragraph positions are compared by order, not by meaning. Insertions or deletions may shift later rows. This is a reading aid, not an automatic QA verdict.';
    for(let i=0;i<Math.max(fullDocs.es.length,fullDocs.rev.length);i++){
      const a=fullDocs.es[i],b=fullDocs.rev[i],row=node('article');row.className='full-compare';
      row.append(node('h3','Paragraph '+(i+1)+(a&&b&&fullPlain(a)===fullPlain(b)?' · Same text':' · Inspect difference')));
      const pair=node('div');pair.className='pair';
      for(const [label,p] of [['Original Spanish',a],['Revised Spanish',b]]){
        const cell=node('div');cell.append(node('h4',label));const text=node('p');if(p)paint(text,p);else text.textContent='No paragraph at this position.';cell.append(text);pair.append(cell)
      }
      row.append(pair);container.append(row)
    }
  }else{
    const rows=fullDocs[mode];if(!rows){$('full-note').textContent='This document has not been opened.';return}
    $('full-note').textContent=fullNames[mode]+(fullIsExample&&mode==='rev'?' · Publication on hold: power unit unconfirmed':'')+' · '+rows.length+' paragraphs';
    const paper=node('article');paper.className='full-paper';paper.lang=mode==='en'?'en':'es';
    for(const runs of rows){const p=node('p');paint(p,runs);paper.append(p)}container.append(paper)
  }
}
$('full-open').onclick=async()=>{
  const request=++fullRequest;
  const selected=['en','es','rev'].map(k=>[k,$('full-'+k).files[0]]).filter(([,f])=>f);
  if(!selected.length){$('full-status').textContent='Choose at least one Word file first.';return}
  $('full-status').textContent='Reading selected documents…';
  try{
    const loaded=await Promise.all(selected.map(async ([k,f])=>[k,f.name,xmlParagraphs(await documentXML(f))]));
    if(request!==fullRequest)return;
    if(loaded.some(([,name,rows])=>!rows.length))throw Error('One selected document has no supported body text.');
    fullDocs=Object.fromEntries(loaded.map(([k,,rows])=>[k,rows]));
    fullNames=Object.fromEntries(loaded.map(([k,name])=>[k,name]));
    fullIsExample=false;
    $('full-case').hidden=true;
    $('full-view').hidden=false;
    $('full-upload').open=false;
    $('full-mode').value=selected[0][0];
    $('full-status').textContent=loaded.length+' document(s) opened locally.';
    showFull();
  }catch(e){if(request===fullRequest)$('full-status').textContent='Unable to open selected files: '+e.message+' Previous reading view, if any, is unchanged.'}
};
$('full-mode').onchange=showFull;
$('full-clear').onclick=()=>{++fullRequest;fullDocs={};fullNames={};for(const k of ['en','es','rev'])$('full-'+k).value='';openFullExample()};
openFullExample();

})();
