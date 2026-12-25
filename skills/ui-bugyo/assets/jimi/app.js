'use strict'
const $ = s => document.querySelector(s)
const modes = Object.keys(initial)
const paths = [
 'M3 7l9-4 9 4-9 4zM3 7v10l9 4 9-4V7M12 11v10M8 5l9 4v4',
 'M5 3h14v18l-3.5-2-3.5 2-3.5-2L5 21zM9 8h6M9 13h6',
 'M2 6h8l2 2h10v12H2zM2 6V4h8l2 2'
]
let en=location.hash==='#en', mode='stock', record, rows, dirty=false, busy=false
const t=(ja,eng)=>en?eng:ja
const local=v=>Array.isArray(v)?v[+en]:v
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const fmt=n=>n.toLocaleString(en?'en-US':'ja-JP')
const text=(selector,value)=>$(selector).textContent=value
const titles=()=>t(['在庫管理','経費精算','文書管理'],['Inventory','Expenses','Documents'])
const groups=(type=mode)=>({
 stock:t(['東京倉庫','大阪倉庫'],['Tokyo','Osaka']),
 expense:t(['下書き','申請済み'],['Draft','Submitted']),
 docs:t(['物流','総務'],['Logistics','General affairs'])
})[type]
const key=id=>'kutoku.uibugyo.jimi.1.'+id
const read=seed=>JSON.parse(localStorage.getItem(key(seed.id)))||{...seed,rev:0,history:[]}
function allowChange(){
 return !busy && (!dirty || confirm(t('未保存の入力を破棄しますか。','Discard unsaved changes?')))
}
window.addEventListener('beforeunload',e=>{if(dirty||busy){e.preventDefault();e.returnValue=true}})
let uncertain=false
function navigation(){
 const nav=$('nav')
 nav.setAttribute('aria-label',t('業務','Registers'))
 if(nav.querySelector('.branch')){
   for(const button of nav.querySelectorAll('button')){
     const type=button.dataset.mode
     const index=Number(button.dataset.group)
     button.querySelector('span').textContent=index<0?titles()[modes.indexOf(type)]:groups(type)[index]
   }
   return
 }
 modes.forEach((type,i)=>{
   const group=document.createElement('div')
   group.className='branch'
   ;[titles()[i]].forEach((name,j)=>{
     const b=document.createElement('button')
     b.className='bt-control bt-place bt-magnetic-item'
     b.dataset.mode=type
     b.dataset.group=j-1
     if(!j)b.innerHTML='<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[i]+'"/></svg>'
     const label=document.createElement('span')
     label.textContent=name
     b.append(label)
     b.onclick=()=>{
       if(type!==mode){
         if(!allowChange())return
         mode=type
         start(null,j-1)
         document.querySelector('nav [data-mode="'+type+'"][data-group="'+(j-1)+'"]').focus()
       }
     }
     group.append(b)
   })
   nav.append(group)
 })
}
function start(id,filter=-1){
 dirty=false
 document.documentElement.lang=t('ja','en')
 document.title=titles()[modes.indexOf(mode)]+' | Kutoku Works'
 uncertain=false
 navigation()
 $('#grid').setAttribute('aria-label',t(['在庫の明細表','経費の明細表','文書の明細表'],['Stock records','Claim records','Document records'])[modes.indexOf(mode)])
 const theme=$('#theme')
 theme.setAttribute('aria-label',t('配色','Color scheme'))
 const labels=t(['システム設定','ライト','ダーク'],['System','Light','Dark'])
 for(const option of theme.options)option.textContent=labels[option.index]
 text('#locale',t('English','日本語'))
 $('#locale').lang=t('en','ja')
 text('h1',titles()[modes.indexOf(mode)])
 text('#scope',t('試用データ・このブラウザにのみ保存','Sample data · Saved in this browser only'))
 text('#list',t(['在庫一覧','精算一覧','文書一覧'],['Stock list','Expense claims','Document list'])[modes.indexOf(mode)])
 text('#queryLabel',t(['品番・品名','番号・件名','番号・文書名'],['Code or product','ID or purpose','ID or title'])[modes.indexOf(mode)])
 text('#filterLabel',t(['倉庫','申請状況','部門'],['Warehouse','Status','Department'])[modes.indexOf(mode)])
 $('#filter').innerHTML=[t('すべて','All'),...groups()].map((s,i)=>'<option value="'+(i-1)+'">'+s+'</option>').join('')
 $('#filter').value=filter
 $('#query').placeholder=t($('#queryLabel').textContent+'で検索','Search by '+$('#queryLabel').textContent.toLowerCase())
 $('#filter').options[0].textContent=t(['すべての倉庫','すべての申請状況','すべての部門'],['All warehouses','All statuses','All departments'])[modes.indexOf(mode)]
 text('#close',t('閉じる','Close'))
 $('#panel').hidden=true
 $('#editor').replaceChildren()
 $('#query').value=''
 text('#clear',t('条件をクリア','Clear filters'))
 try{rows=initial[mode].map(read)}catch{
   rows=[];record=null;table();$('#panel').hidden=false;text('#detail',t('読込エラー','Read error'));text('#editor',t('保存先を確認して再読み込みしてください。','Check storage and reload.'));text('#status','');text('#history','');return
 }
 record=rows.find(r=>r.id===id)
 $('#panel').hidden=!record
 table()
 if(record)edit()
}
$('#theme').onchange=event=>{document.body.dataset.theme=event.target.value}
$('#locale').onclick=()=>{if(allowChange()){en=!en;history.replaceState(null,'',en?'#en':'#ja');start(record?.id,Number($('#filter').value))}}
$('#query').oninput=$('#filter').onchange=()=>table()
$('#clear').onclick=()=>{$('#query').value='';$('#filter').value='-1';table();$('#query').focus()}
$('#restore').onclick=()=>{
 if(!record)return
 if(!matchesQuery(record))$('#query').value=''
 const group=Number($('#filter').value)
 if(group!==-1&&group!==record.group)$('#filter').value='-1'
 table()
 $('#value').focus()
}
function matchesQuery(r){
 const q=$('#query').value.trim().normalize('NFKC').toLowerCase()
 return (r.id+' '+local(r.name)).normalize('NFKC').toLowerCase().includes(q)
}
function matching(){
 const g=Number($('#filter').value)
 return rows.filter(r=>(g===-1||r.group===g)&&matchesQuery(r))
}
function syncGuard(){
 const visible=matching()
 const hidden=!!record&&!visible.includes(record)
 text('#count',t(visible.length+' 件',visible.length+' / '+rows.length)+(hidden?t('（詳細は条件外）',' (selection outside filter)'):''))
 $('#outside').hidden=!hidden
 if(hidden){
   const submitted=mode==='expense'&&record.group===1&&$('#filter').value==='0'
   text('#why',record.id+(submitted
     ?t(' は申請済みのため、下書きの一覧から外れました。',' was submitted and no longer appears in Draft.')
     :t(' は検索条件に一致しません。',' is outside the current results.')))
   text('#restore',t(record.id+' を一覧に戻す','Show '+record.id+' in list'))
 }
 const primary=$('#edit .bt-primary')
 if(primary)primary.disabled=busy||hidden||uncertain
 if($('#revert'))$('#revert').disabled=busy||uncertain
 return hidden
}
const compact=matchMedia('(max-width:600px)')
function orderStockColumns(){
 const grid=$('#records table')
 if(mode!=='stock'||!grid||compact.matches===grid.hasAttribute('data-compact'))return
 grid.toggleAttribute('data-compact',compact.matches)
 for(const tr of grid.rows)tr.insertBefore(tr.cells[3],tr.cells[2])
}
compact.addEventListener('change',orderStockColumns)
function table(){
 const list=matching()
 $('#clear').hidden=!$('#query').value&&$('#filter').value==='-1'
 syncGuard()
 for(const b of document.querySelectorAll('nav button')){
   const active=b.dataset.mode===mode
   b.setAttribute('aria-pressed',String(active))
   b.parentNode.classList.toggle('open',active)
 }

 const cols={
 stock:t(['品番','品名','倉庫','在庫数','発注点','判定'],['Code','Product','Warehouse','On hand','Reorder at','Status']),
 expense:t(['番号','件名','申請状況','利用日','金額（円）'],['ID','Purpose','Status','Date','Amount (JPY)']),
 docs:t(['番号','文書名','部門','版'],['ID','Title','Department','Version'])
 }[mode]
 const numeric=i=>i>=3&&((mode==='stock'&&i<5)||mode==='docs'||(mode==='expense'&&i===4))
 const body=list.map(r=>{
   const data=mode==='stock'?[fmt(r.qty),fmt(r.min),r.qty<=r.min?t('要発注','Reorder'):t('適正','OK')]:mode==='expense'?[r.date,fmt(r.amount)]:[r.rev+1]
   const current=record?.id===r.id
   return '<tr class="bt-magnetic-item '+(current?'current':'')+'" data-record-id="'+esc(r.id)+'"><th scope="row"><button class="rowkey bt-record bt-control" aria-controls="panel" aria-pressed="'+current+'">'+esc(r.id)+'</button></th>'+
   [local(r.name),groups()[r.group],...data].map((v,j)=>'<td class="'+(j===0?'name':numeric(j+1)?'num':'')+'">'+esc(v)+'</td>').join('')+'</tr>'
 }).join('')
 const scroll=$('#grid').scrollLeft
 $('#records').innerHTML='<table aria-labelledby="list"><thead><tr>'+cols.map((v,i)=>'<th scope="col" class="'+(numeric(i)?'num':'')+'">'+v+'</th>').join('')+'</tr></thead><tbody>'+body+'</tbody></table>'+
 (!list.length?'<p class="note">'+t('該当なし。条件をクリアしてください。','No results. Clear the filters.')+'</p>':'')
 orderStockColumns()
 $('#grid').scrollLeft=scroll
}
$('#records').addEventListener('click',event=>{
 const row=event.target.closest('tr[data-record-id]')
 if(!row||event.defaultPrevented||busy)return
 if(!event.target.closest('.rowkey')){
   if(event.target.closest('a,button,input,select,textarea,label,[contenteditable],[role="button"]'))return
   const selection=window.getSelection()
   if(selection&&!selection.isCollapsed&&selection.containsNode(row,true))return
 }
 const next=matching().find(r=>r.id===row.dataset.recordId)
 if(!next)return
 if(record!==next){
   if(!allowChange())return
   record=next
   dirty=false
   uncertain=false
   for(const tr of document.querySelectorAll('#records tr[data-record-id]')){
     tr.classList.toggle('current',tr===row)
     tr.querySelector('.rowkey').setAttribute('aria-pressed',String(tr===row))
   }
   $('#panel').hidden=false
   edit()
 }
 $('#detail').focus({preventScroll:true})
 $('#panel').scrollIntoView({block:'nearest'})
})
function closePanel(){
 if($('#panel').hidden||!allowChange())return
 const previous=record?.id
 dirty=false
 uncertain=false
 record=null
 $('#panel').hidden=true
 $('#editor').replaceChildren()
 table()
 const trigger=[...document.querySelectorAll('tr[data-record-id]')].find(tr=>tr.dataset.recordId===previous)
 ;(trigger?.querySelector('.rowkey')||$('#query')).focus()
}
$('#close').onclick=closePanel
document.addEventListener('keydown',event=>{
 if(event.key!=='Escape'||event.isComposing||event.defaultPrevented||$('dialog').open)return
 if(event.target===$('#query')&&event.target.value)return
 closePanel()
})
function edit(note=''){
 const r=record
 const locked=mode==='expense'&&r.group===1
 const title={stock:t('入出庫登録','Stock movement'),expense:t('精算内容','Claim details'),docs:t('文書の改訂','Revise document')}[mode]
 text('#detail',title+'　'+r.id)
 const facts=[[ $('#filterLabel').textContent,groups()[r.group] ]]
 let fields,action
 if(mode==='stock'){
   facts.push([t('現在庫数','On hand'),fmt(r.qty)])
   fields='<label><span>'+t('区分','Movement')+'</span><select class="bt-control" id="kind"><option>'+t('入庫','Receive')+'</option><option>'+t('出庫','Issue')+'</option></select></label>'
   action=t('入出庫を登録','Record movement')
 }else if(mode==='expense'){
   facts.push([t('利用日','Date'),r.date])
   fields=''
   action=t('申請内容を確認','Review claim')
 }else{
   facts.push([t('現在の版','Version'),r.rev+1])
   fields='<label><span>'+t('本文（必須）','Text (required)')+'</span><textarea class="bt-control" required id="value" rows="4">'+esc(local(r.body))+'</textarea></label>'
   action=t('新版を保存','Save new version')
 }
 if(mode!=='docs') fields+='<label><span>'+(mode==='stock'?t('数量（個・必須）','Quantity (units, required)'):t('金額（円・必須）','Amount (JPY, required)'))+'</span><input class="bt-control" id="value" required inputmode="numeric" value="'+(r.amount??'')+'" '+(locked?'readonly':'')+'></label>'
 if(!locked&&mode!=='docs')fields+='<p class="note" id="hint"></p>'
 const reset=t('入力を戻す','Revert')
 $('#editor').innerHTML='<p class="identity">'+esc(local(r.name))+'</p><dl>'+facts.map(([k,v])=>'<dt>'+k+'</dt><dd>'+v+'</dd>').join('')+'</dl><form id="edit" novalidate>'+fields+
 '<div id="error"></div>'+(locked?'<p class="note">'+t('申請済みのため編集できません。','Submitted claims are read-only.')+'</p>':'<div class="actions"><button type="button" class="bt-control" id="revert">'+reset+'</button><button class="bt-control bt-primary">'+action+'</button></div>')+'</form>'
 if($('#hint')){
   const hint=()=>{
     const issue=mode==='stock'&&$('#kind').selectedIndex===1
     const limit=fmt(issue?Math.min(r.qty,99999999):99999999)
     text('#hint',limit==='0'?t('在庫がないため出庫できません。','No units available to issue.'):t('半角数字で1から'+limit+'まで入力してください。','Enter whole numbers from 1 to '+limit+'.'))
   }
   hint()
   $('#value').setAttribute('aria-describedby','hint')
   if($('#kind'))$('#kind').onchange=hint
 }
 syncGuard()
 text('#status',note)
 const entries=r.history.map(h=>mode==='stock'?(h.delta>0?t('入庫 ','Received '):t('出庫 ','Issued '))+fmt(Math.abs(h.delta))+'　'+t('残 ','Balance ')+fmt(h.qty):mode==='expense'?t('申請 ','Submitted ')+fmt(h.amount)+t(' 円',' JPY'):local(h.body))
 $('#history').innerHTML=entries.length?'<h3>'+t('更新履歴','History')+'</h3>'+entries.map((s,i)=>'<p><span>'+t('第'+(i+1)+'版','v'+(i+1))+'</span>'+esc(s)+'</p>').reverse().join(''):''
 $('#edit').onsubmit=e=>{e.preventDefault();if(!locked&&!busy&&!$('#edit .bt-primary').disabled)save()}
 if(!locked){
   $('#revert').onclick=()=>{if(!uncertain&&allowChange()){dirty=false;edit();$('#value').focus()}}
   $('#edit').oninput=()=>{if(uncertain)return;dirty=true;error('');text('#status',t('未保存','Unsaved'))}
 }
}
function error(msg){
 const input=$('#value')
 text('#error',msg)
 $('#error').className=msg?'bt-warning':''
 if(msg){
   input.setAttribute('aria-invalid','true')
   input.setAttribute('aria-describedby',$('#hint')?'hint error':'error')
   input.focus()
 }else{
   input.removeAttribute('aria-invalid');if($('#hint'))input.setAttribute('aria-describedby','hint');else input.removeAttribute('aria-describedby')
 }
}
function review(summary){
 const dialog=$('dialog')
 text('#confirmTitle',t('申請内容の確認','Confirm claim'))
 text('#summary',summary)
 text('#cancel',t('戻る','Back'))
 text('#ok',t('申請する','Submit claim'))
 dialog.returnValue='cancel'
 return new Promise(resolve=>{
   dialog.onclose=()=>resolve(dialog.returnValue==='ok')
   dialog.showModal()
 })
}
async function save(){
 if(uncertain||syncGuard())return
 const r=record,v=$('#value').value.trim(),n=Number(v)
 const next=structuredClone(r)
 if(mode!=='docs'&&(!/^[0-9]+$/.test(v)||n<1||n>99999999))return error(t('1から99999999までの整数を半角で入力してください。','Enter a whole number from 1 to 99999999.'))
 if(mode==='stock'){
   const delta=$('#kind').selectedIndex?-n:n
   if(r.qty+delta<0)return error(t('出庫できるのは'+fmt(r.qty)+'個までです。','You can issue up to '+fmt(r.qty)+' units.'))
   next.qty+=delta
   next.history.push({delta,qty:next.qty})
 }else if(mode==='expense'){
   if(!await review(r.id+'　'+local(r.name)+'\n'+fmt(n)+t(' 円',' JPY')))return
   next.amount=n;next.group=1;next.history.push({amount:n})
 }else{
   if(!v||v===local(r.body))return error(t('本文を変更してから保存してください。','Change the text before saving.'))
   next.history.push({body:r.body})
   next.body=v
 }
 next.rev++
 busy=true
 text('#status',t('保存中','Saving'))
 $('#edit').querySelectorAll('input,textarea,button,select').forEach(el=>el.disabled=true)
 let written=false
 try{
   const commit=()=>{
     if(!matching().includes(r))return 'outside'
     if(read(r).rev!==r.rev)return 'conflict'
     const value=JSON.stringify(next)
     localStorage.setItem(key(r.id),value)
     written=true
     if(localStorage.getItem(key(r.id))!==value)throw Error()
     return 'ok'
   }
   const result=await navigator.locks.request(key(r.id),commit)
   if(result==='outside'){text('#status',t('未保存','Unsaved'));return}
   if(result==='conflict'){
     text('#status',t('別の画面で更新されました。入力を控え、再読み込みしてください。','Changed elsewhere. Copy your entry and reload.'));return
   }
   rows[rows.indexOf(r)]=next;record=next;dirty=false
   table()
   edit(next.id+'　'+(mode==='stock'?t('登録済み　現在庫数 ','Recorded · On hand ')+fmt(next.qty):mode==='expense'?t('申請済み　','Submitted · ')+fmt(n)+t(' 円',' JPY'):t('保存済み　第'+(next.rev+1)+'版','Saved · v'+(next.rev+1))))
   $('#detail').focus()
 }catch{
   uncertain=written
   text('#status',written?t('結果不明。再送せず、再読み込みして履歴を確認してください。','Result unknown. Reload and check history before retrying.'):t('保存できません。ブラウザの保存設定を確認してください。','Save failed. Check browser storage settings.'))
 }finally{
   busy=false
   $('#edit').querySelectorAll('input,textarea,button,select').forEach(el=>el.disabled=false)
   syncGuard()
 }
}
start()
