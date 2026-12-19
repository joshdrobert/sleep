const extras=$('extras'),checks=$('checks')
function enhance(){document.getElementById('switcher').open=false;document.querySelector('#switcher summary').textContent='Switch calculator · '+current.name;
 const [pub,label,context]=links[active]
 $('more').href=pub.startsWith('http')?pub:'https://pubmed.ncbi.nlm.nih.gov/'+pub+'/'
 $('more').textContent=label+' ↗'
 $('context').textContent=context
 extras.replaceChildren()
 const button=(name,fn)=>{const b=document.createElement('button');b.textContent=name;b.type='button';b.onclick=fn;extras.append(b)}
 const head=t=>{const h=document.createElement('strong');h.textContent=t;extras.append(h)}
 const fill=(i,v)=>{if(!demo){set(i,v);calculate()}}
 if(specialty==='Sleep medicine'&&hasSleep(active)){
  head('Enter sleep time as hours and minutes')
  const add=(label)=>{const el=document.createElement('label'),f=document.createElement('input');el.append(label,f);f.inputMode='numeric';f.autocomplete='off';extras.append(el);return f}
  const h=add('Hours'),m=add('Minutes')
  const note=document.createElement('span')
  button('Use duration',()=>{
   if(!/^\d{1,2}$/.test(h.value)||!/^\d{1,2}$/.test(m.value)||+m.value>=60||h.value*60+(+m.value)>1440){note.textContent='Enter both fields, up to 24 h 00 min.';return}
   note.textContent='';fill(0,h.value*60+(+m.value));h.value=m.value=''
  });extras.append(note)
  if(active===0){
   head('Check the denominator')
   const duration=add('Time in bed (min, optional)')
   duration.id='bedTime'
   duration.maxLength=8
   duration.inputMode='decimal'
   duration.oninput=()=>{calculate();verifyEntries()}
   const hint=document.createElement('span')
   hint.textContent='Compare the same events over time in bed. The main AHI always uses sleep time.'
   extras.append(hint)
  }
 }else if(specialty==='Dermatology'){
  if(active===0){head('Lesion weights');extras.append('Nodule × 1   ·   Abscess × 2   ·   Draining tunnel × 4')}
  if(active===1){head('Scalp contributions · select a region')
   ;['Top 40%','Right 18%','Left 18%','Back 24%'].forEach((l,i)=>button(l,()=>$('v'+i).focus()))}
  if(active===2||active===3){
   const sc=active===2
   head(sc?'Build the intensity total':'Build one regional signs total')
   const select=(name,opts)=>{const l=document.createElement('label'),s=document.createElement('select');l.append(name,s);opts.forEach(x=>s.add(new Option(x,x)));extras.append(l);return s}
   const region=sc?null:select('Region',['Head','Arms','Trunk','Legs'])
   const fields=(sc?['Erythema','Edema / papules','Oozing / crusts','Excoriation','Lichenification','Dryness']:['Redness','Thickness','Scaling']).map(l=>select(l,sc?['',0,1,2,3]:['',0,1,2,3,4]))
   const note=document.createElement('span')
   button('Apply sum',()=>{
    if(fields.some(s=>s.value==='')){note.textContent='Grade each sign first.';return}
    const idx=sc?1:2*region.selectedIndex
    fill(idx,fields.reduce((sum,s)=>sum+Number(s.value),0))
    $('v'+idx).focus();fields.forEach(s=>s.selectedIndex=0);note.textContent=''
   })
   if(region)region.onchange=()=>{fields.forEach(s=>s.selectedIndex=0);note.textContent=''}
   extras.append(note)
  }
 }else if(specialty==='Interventional radiology'&&active===1){
  head('Convert scan interval')
  const l=document.createElement('label'),f=document.createElement('input')
  l.append('Elapsed days',f);extras.append(l);f.inputMode='numeric';f.autocomplete='off'
  const note=document.createElement('span')
  button('Use weeks',()=>{if(!/^\d+$/.test(f.value)||+f.value<1||+f.value>364){note.textContent='Enter 1–364 days.';return}
   note.textContent='';fill(2,rounds(f.value/7,9));f.value=''})
  extras.append(note)
 }
 extras.hidden=!extras.children.length||demo
}
function verifyEntries(){
 extras.inert=demo;extras.hidden=!extras.children.length||demo
 let text=''
 const a=Number(raw(0)),b=Number(raw(1))
 if(last!==null){
 if(current.slug==='hvpg'&&a<b)text='Negative gradient. Check pressure labels and transducer zero.';if(current.name==='SCORAD'&&a===0&&b>3)text='Check zero affected area against the intensity total. Dryness alone contributes at most three points.'
 if(current.name==='IHS4'){const n=a+2*b+4*Number(raw(2));text='IHS4 severity · '+(n<=3?'Mild (≤3)':n<=10?'Moderate (4–10)':'Severe (≥11)')}
 if((current.name==='Apnea–hypopnea index'||current.name==='Respiratory disturbance index')&&b+Number(raw(2))>6*a)text='Check sleep minutes and event counts for adult scoring. Six hours is 360 minutes.'
 if(current.name==='Standardized future liver remnant'&&a>1267*b-794)text='Remnant exceeds the estimated total. Check volume in mL and body surface area in m².'
 }
 if(active===0&&$('bedTime')){
  const el=$('bedTime'),s=el.value.trim(),t=Number(s)
  const bad=s!==''&&(!/^\d+(?:\.\d+)?$/.test(s)||t>1440||t<=0||($('v0').getAttribute('aria-invalid')==='false'&&a>t))
  el.setAttribute('aria-invalid',String(bad&&!demo))
  if(!demo&&bad){
    text='Check time in bed. Enter at least the sleep duration and no more than 1440 minutes, or leave blank.'
    $('copy').disabled=true
  }else if(!demo&&s&&last!==null){
    const events=b+Number(raw(2))
    text+=(text?' ':'')+'Time in bed '+t+' min · Sleep efficiency '+fmt(100*a/t)+'%. Same events per hour in bed '+fmt(60*events/t)+' (sensitivity check only).'
  }
 }
 checks.textContent=text;checks.hidden=!text
}
function visit(i,carry){
 if(location.protocol==='file:'&&!(carry||$('hold')?.checked)){location.assign(picker[i].href);return}
 if(location.protocol!=='file:')history.pushState({i},'',picker[i].href)
 show(i,carry);enhance();verifyEntries();$('title').focus({preventScroll:true});scrollTo(0,0)
}
picker.forEach((el,i)=>el.onclick=e=>{if(e.metaKey||e.shiftKey||e.ctrlKey||e.altKey)return;e.preventDefault();visit(i)})
if(specialty==='Interventional radiology')$('pair').onclick=()=>{if(transfer)visit(transfer.id,transfer)}
addEventListener('popstate',()=>{const i=picker.findIndex(a=>a.pathname===location.pathname);if(i>=0){if($('hold'))$('hold').checked=false;show(i);enhance();verifyEntries()}})
new MutationObserver(enhance).observe($('title'),{childList:true})
new MutationObserver(verifyEntries).observe($('summary'),{childList:true})
enhance();verifyEntries()
