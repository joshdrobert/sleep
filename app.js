'use strict'
const $=id=>document.getElementById(id)
const picker=[...document.querySelectorAll('.picker a')]
const raw=i=>$('v'+i).value
const set=(i,val)=>{$('v'+i).value=val}
const fmt=x=>Number(x!==0&&Math.abs(x)<.001?x.toPrecision(3):x.toFixed(3)).toString()
let active,current,last=null,demo=false,version=0
function calculate(){
 version++
 last=null
 $('copy').disabled=true
 $('copy').textContent='Copy result'
 $('fields').inert=demo; $('hold').disabled=demo; $('mode').hidden=!demo
 $('clear').textContent=demo?'Start blank':'Clear'
 $('value').textContent=''
 $('breakdown').replaceChildren()
 $('duration').textContent='— h — min'
 let missing=0,err=''
 const nums=current.fields.map(([label,min,max],i)=>{
   const text=raw(i).trim(),x=Number(text)
   const bad=text!==''&&(!/^(?:\d+\.?\d*|\.\d+)$/.test(text)||x<min||x>max||i>0&&active!==1&&!Number.isInteger(x))
   if(text==='')missing++
   $('v'+i).setAttribute('aria-invalid',String(bad))
   if(bad&&!err)err=label+' requires '+(label.includes('integer')?'a whole number':'a value')+' from '+min+' to '+max+'.'
   if(i===0&&text&&!bad){
      const hours=Math.floor(x/60)
      $('duration').textContent=hours+' h '+Number((x-hours*60).toFixed(8))+' min'
   }
   return x
 })
 const [a,b,c]=nums
 if(!missing&&!err&&active===1&&a>b)err='Total sleep time cannot exceed time in bed.'
 if(err||missing){
    $('status').textContent=err?'Check entries':'Awaiting entries'
    $('summary').textContent=err||'Complete '+missing+' more '+(missing===1?'field':'fields')+' to calculate.'
    return
 }
 $('status').textContent=(demo?'Example · ':'')+picker[active].querySelector('b').textContent
 const result=fmt(functions[active](...nums))
 last=result+' '+current.unit
 $('value').textContent=result
 $('summary').textContent=' '+current.unit
 $('copy').disabled=false
 const detail=[['Respiratory events',b+c],['Time awake in bed',fmt(b-a)+' min'],['EEG arousals',b],['Periodic movements',b],['Respiratory events incl. RERAs',b+c+nums[3]]][active]
 for(const [k,v] of [detail,['Sleep hours',fmt(a/60)]]){
    const row=document.createElement('div')
    row.className='fact'
    row.innerHTML='<span>'+k+'</span><b>'+v+'</b>'
    $('breakdown').append(row)
 }
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('value').animate([{opacity:.5},{opacity:1}],{duration:230})
}
function show(i){
 const reuse=$('hold').checked&&!demo&&$('v0')?.getAttribute('aria-invalid')==='false'&&Number(raw(0))>=.5?raw(0):''
 if(!reuse)$('hold').checked=false
 active=i
 current=models[i]
 demo=false
 picker.forEach((a,j)=>j===i?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
 document.title=current.name+' · Night report'
 for(const [id,key] of Object.entries({title:'name',purpose:'purpose',hint:'limit',equation:'formula',ref:'cite',loc:'locator'}))$(id).textContent=current[key]
 $('paper').href=current.url
 $('paper').textContent=current.title+' ↗'
 $('fields').innerHTML=current.fields.map(([label],j)=>{
    const count=label.endsWith('(integer)')
    return '<label class="field">'+label.split(' (')[0]+'<span class="control"><input id="v'+j+'" inputmode="'+(count?'numeric':'decimal')+'" maxlength="12" autocomplete="off" placeholder="'+(count?'Count':'Minutes')+'"><span class="unit">'+(count?'':'min')+'</span></span></label>'
 }).join('')
 set(0,reuse)
 calculate()
}
$('fields').oninput=calculate
$('example').onclick=()=>{
 $('hold').checked=false
 current.fields.forEach((f,i)=>set(i,f[3]))
 demo=true
 calculate()
}
$('clear').onclick=()=>{
 $('hold').checked=false
 show(active)
 $('v0').focus({preventScroll:true})
}
$('copy').onclick=async()=>{
 if(last===null)return
 const n=version
 const text=(demo?'Example · ':'')+current.name+' — '+last+'\n'+current.fields.map(([label],i)=>label+' '+raw(i)).join(' · ')+($('checks').textContent?'\n'+$('checks').textContent:'')+'\n'+current.url
 try{await navigator.clipboard.writeText(text);if(n===version)$('copy').textContent='Copied'}
 catch{if(n===version){const r=document.createRange();r.selectNodeContents($('readout'));getSelection().removeAllRanges();getSelection().addRange(r);$('copy').textContent='Select and copy'}}
}
function route(){show(Number(document.body.dataset.toolIndex))}
addEventListener('hashchange',()=>{route();$('title').focus({preventScroll:true});if(innerWidth<761)$('work').scrollIntoView({block:'start'})})
addEventListener('pageshow',e=>{if(e.persisted){$('hold').checked=false;show(active)}})
route()

function reflectInputs(){
 const invalid=Array.from(document.querySelectorAll('#fields [aria-invalid="true"]'))
 document.querySelectorAll('.inlineIssue').forEach(e=>e.remove())
 for(const node of invalid){
  const issue=document.createElement('span')
  issue.className='inlineIssue'
  issue.textContent=$('summary').textContent
  const row=node.closest('.field')
  if(row&&node===invalid[0])row.append(issue)
 }
}
new MutationObserver(reflectInputs).observe($('summary'),{childList:true})
