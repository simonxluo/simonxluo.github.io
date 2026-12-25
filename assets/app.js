const $=selector=>document.querySelector(selector)
const root=document.documentElement
function themeLabel(){
 const dim=root.dataset.theme==='dark'
 $('#theme').setAttribute('aria-pressed',String(dim))
 $('#theme').title=dim?'切换至浅色':'切换至深色'
}
themeLabel()
$('#theme').onclick=()=>{
 root.dataset.theme=root.dataset.theme==='dark'?'light':'dark'
 try{localStorage.setItem('theme',root.dataset.theme)}catch{}
 themeLabel()
}
const menu=open=>{
 $('#menu').setAttribute('aria-expanded',String(open))
 $('nav').classList.toggle('open',open)
}
$('#menu').onclick=()=>menu(!$('nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false);if(!e.target.closest('details'))$('details')?.removeAttribute('open')})
document.querySelectorAll('[data-filter]').forEach(btn=>btn.onclick=()=>{
 for(const b of document.querySelectorAll('[data-filter]'))b.setAttribute('aria-pressed',String(btn===b))
 for(const line of document.querySelectorAll('[data-tags]'))line.hidden=btn.dataset.filter!=='全部'&&!line.dataset.tags.split('|').includes(btn.dataset.filter)
})
let timer
function status(message){
 $('#status').textContent=message
 clearTimeout(timer)
 timer=setTimeout(()=>$('#status').textContent='',2400)
}
for(const b of document.querySelectorAll('[data-copy]')){
 b.onclick=async()=>{
  const title=b.previousElementSibling
  try{await navigator.clipboard.writeText(title.textContent);status('标题已复制，可到小红书搜索')}
  catch{getSelection().selectAllChildren(title);status('已选中标题，请手动复制')}
 }
}
const dialog=$('dialog'),q=dialog.querySelector('input'),list=$('#results')
let index
function render(){
 const text=q.value.trim().toLowerCase()
 list.replaceChildren()
 for(const [type,title,url,keywords] of index){
  if(![title,keywords,type].join(' ').toLowerCase().includes(text))continue
  const a=document.createElement('a'),label=document.createElement('small')
  label.textContent=type
  a.href=url
  if(url.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer'}
  a.append(label,title)
  a.onclick=()=>dialog.close()
  list.append(a)
 }
 if(!list.childElementCount)list.innerHTML='<p>没找到，试试别的关键词。</p>'
}
async function find(){
 menu(false)
 dialog.showModal()
 q.value=''
 q.focus()
 if(!index){
  list.innerHTML='<p>正在读取索引…</p>'
  try{
   const res=await fetch('/assets/search.json')
   if(!res.ok)throw Error()
   index=await res.json()
  }catch{list.innerHTML='<p>暂时无法搜索。请稍后重新打开搜索框。</p>';return}
 }
 render()
}
$('#find').onclick=find
q.oninput=()=>{if(index)render()}
q.onkeydown=e=>{
 if(e.key==='Enter'||e.key==='ArrowDown'){
  e.preventDefault()
  if(e.key==='Enter')list.firstChild?.closest('a')?.click()
  else list.querySelector('a')?.focus()
 }
}
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){menu(false);$('details')?.removeAttribute('open')}
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!dialog.open)find()}
})
