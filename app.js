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
   const bad=text!==''&&(!/^(?:\d+\.?\d*|\.\d+)$/.test(text)||x<min||x>max||label.endsWith('(integer)')&&(!Number.isInteger(x)||!/^\d+(?:\.0+)?$/.test(text)))
   if(text==='')missing++
   $('v'+i).setAttribute('aria-invalid',String(bad))
   if(bad&&!err)err=label+' requires '+(label.includes('integer')?'a whole number':'a value')+' from '+min+' to '+max+'.'
   if(i===0&&text&&!bad&&hasSleep(active)){
      const hours=Math.floor(x/60)
      $('duration').textContent=hours+' h '+Number((x-hours*60).toFixed(8))+' min'
   }
   return x
 })
 const [a,b,c]=nums
 if(!missing&&!err&&active===1&&a>b)err='Total sleep time cannot exceed time in bed.'
 if(!missing&&!err)err=crosscheck(nums);if(err||missing){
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
 if(active>=5){details(nums,Number(result));return}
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
 $('duration').parentElement.querySelector('.eyebrow').hidden=!hasSleep(i);$('duration').hidden=!hasSleep(i);document.querySelector('.hold').hidden=!hasSleep(i);const reuse=hasSleep(i)&&hasSleep(active)&&$('hold').checked&&!demo&&$('v0')?.getAttribute('aria-invalid')==='false'&&Number(raw(0))>=.5?raw(0):''
 if(!reuse)$('hold').checked=false
 active=i
 current=models[i]
 demo=false
 picker.forEach((a,j)=>j===i?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
 document.title=current.name+' · Somna Tide'
 for(const [id,key] of Object.entries({title:'name',purpose:'purpose',hint:'limit',equation:'formula',ref:'cite',loc:'locator'}))$(id).textContent=current[key]
 $('paper').href=current.url
 $('paper').textContent=current.title+' ↗'
 $('fields').innerHTML=current.fields.map(([label],j)=>{
    const count=label.endsWith('(integer)')
    return '<label class="field">'+label.split(' (')[0]+'<span class="control"><input id="v'+j+'" inputmode="'+(count?'numeric':'decimal')+'" maxlength="12" autocomplete="off" placeholder="'+(count?'Whole number':'Enter value')+'"><span class="unit">'+(count?'':label.match(/\(([^()]+)\)$/)?.[1]||'')+'</span></span></label>'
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

function crosscheck(x){
 const [a,b,c,d,e,f]=x
 switch(current.check){
 case 'pairs': if(x.some((v,i)=>i%2===0&&(v===0)!==(x[i+1]===0)))return 'Review area and intensity together. Use two zeros for an unaffected region.';break
 case 'units':if(x.reduce((u,v)=>u+v,0)>100.00000001)return 'Total hand units cannot exceed 100.';break
 case 'hiscr':if(a+b<3)return 'Enter at least three baseline abscesses and inflammatory nodules combined.';break
 case 'mlossi':if(c%3!==0)return 'New or expanding lesions contribute three points per affected site.';break
 case 'subset':if(b>a)return 'The subset cannot exceed the observation period.';break
 case 'ratio':if(a+c>1440)return 'Sleep periods together cannot exceed 24 hours.'
 if(d===0)return 'The reference rate is zero. A ratio cannot be calculated.';break
 case 'stages':if(a+b+c+d<=0||a+b+c+d>1440)return 'The sleep total must be positive and no more than 24 hours.';break
 case 'enhancement':if(b<=a)return 'Peak attenuation must exceed the unenhanced measurement.';break
 case 'growth':if(b<=a)return 'A positive doubling time requires an increase in volume.';break
 case 'packing':if(a>b)return 'Check both volumes and units. Coil volume exceeds the segmented sac.';break
 }
 return ''
}
function details(x,r){
 const [a,b,c,d,e,f]=x
 const num=v=>Number(v.toPrecision(6)).toString()
 const names=current.fields.map(f=>f[0].split(' (')[0])
 let rows=[]
 switch(current.detail){
 case 'weighted':case 'regions':
 for(let i=0;i<x.length;i+=2){
 const weight=active===5?[.1,.2,.3,.4][i/2]:active===8?[.3,.3,.3,.1][i/2]:1
 rows.push([names[i].replace(' signs total','').replace(' area',''),num(x[i]*x[i+1]*weight)])
 }
 break
 case 'hiscr':rows=[['Baseline lesions',a+b],['Current lesions',d+e],['HiSCR',2*(d+e)<=a+b&&d<=a&&f<=c?'Met':'Not met']];break
 case 'tst':rows=[['Sleep hours',num(a/60)],['Numerator',b]];break
 case 'ratio':rows=[[names[0].replace('sleep','AHI'),num(60*b/a)+'/h'],[names[2].replace('sleep','AHI'),num(60*d/c)+'/h']];break
 case 'clock':rows=[['Time difference',Math.floor(r/60)+' h '+r%60+' min']];break
 case 'stages':rows=x.map((v,i)=>[names[i],num(100*v/r)+'%']);break
 case 'psr':rows=[['Platelets per µL',num(1000*a)],['Diameter in mm',b]];break
 default:
 switch(current.slug){
 case 'uas7':rows=[['Daily mean',num(r/7)],['Highest day',Math.max(...x)]];break
 case 'napsi':rows=[['Right hand',a+b+c+d+e],['Left hand',r-a-b-c-d-e]];break
 case 'albi':rows=[['Bilirubin component',num(.66*Math.log10(a))],['Albumin component',num(-.085*b)]];break
 case 'apri':rows=[['AST / upper limit',num(a/b)],['Platelets',c]];break
 case 'fib4':rows=[['Age × AST',num(a*b)],['Platelets × √ALT',num(c*Math.sqrt(d))]];break
 case 'tumor-burden':rows=[['Diameter²',num(a*a)],['Count²',num(b*b)]];break
 case 'doubling':rows=[['Volume ratio',num(b/a)],['Study interval',c+' d']];break
 case 'absolute-washout':rows=[['Enhancement',num(b-a)+' HU'],['Delayed decrease',num(b-c)+' HU']];break
 case 'target-change':rows=[['Change in sum',num(b-a)+' mm'],['Follow-up sum',num(b)+' mm']];break
 case 'mslt':rows=[['Shortest latency',Math.min(...x)+' min'],['Longest latency',Math.max(...x)+' min']];break
 case 'rei':rows=[['Monitoring hours',num(a/60)],['Total events',b+c]];break
 case 'pap-usage':rows=[['Nights below 4 h',a-b],['Nights at or above 4 h',b]];break
 case 'vasi':rows=[['Total hand units',num(x.reduce((u,v)=>u+v,0))],['Fully depigmented units',f]];break
 case 'gags':rows=[['Face',r-3*f],['Chest and back',3*f]];break
 default:rows=x.map((v,i)=>[names[i],v])
 }}
 $('breakdown').replaceChildren()
 rows.forEach(([name,val])=>{const div=document.createElement('div'),label=document.createElement('span'),amount=document.createElement('b');div.className='fact';label.textContent=name;amount.textContent=val;div.append(label,amount);$('breakdown').append(div)})
}
function hasSleep(i){return i<=4||[5,6,7,13].includes(i)}
