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
let index, loading
const indexUrl=document.currentScript.dataset.search
function loadSearch(){
 if(!loading)loading=fetch(indexUrl).then(res=>{
  if(!res.ok)throw Error()
  return res.json()
 }).catch(err=>{loading=null;throw err})
 return loading
}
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
   index=await loadSearch()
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

const connection = navigator.connection
const canPrefetch = () => !document.hidden && !connection?.saveData && !/^(slow-)?[23]g$/.test(connection?.effectiveType)
if ('serviceWorker' in navigator && window.isSecureContext) {
 navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).then(async () => {
  const registration = await navigator.serviceWorker.ready
  if (registration.scope !== location.origin + '/') return
  // Reuse the HTTP cache for the first visit, before the new worker took control.
  const prime = () => {
   const used = performance.getEntriesByType('resource').map(e=>e.name)
    .filter(url=>url.startsWith(location.origin+'/assets/'))
   registration.active?.postMessage({type:'blog-prime',urls:[location.href,...used]})
  }
  if(document.readyState==='complete') prime()
  else window.addEventListener('load',prime,{once:true})
 }).catch(()=>{})
}

// Prefetch one likely next page, plus links the reader actually focuses or hovers.
const warmed = new Set()
function prefetch(link){
 if(!canPrefetch() || !link || link.origin!==location.origin || link.pathname===location.pathname) return
 if(!/^\/(?:blog\/.*|projects\/|about\/)?$/.test(link.pathname) || warmed.has(link.href) || warmed.size>=5)return
 warmed.add(link.href)
 fetch(link.href,{priority:'low'}).catch(()=>warmed.delete(link.href))
}
let intent
document.addEventListener('pointerover',event=>{
 clearTimeout(intent)
 const link=event.target.closest('a[href]')
 if(link)intent=setTimeout(()=>prefetch(link),120)
})
document.addEventListener('pointerout',()=>clearTimeout(intent))
document.addEventListener('focusin',event=>prefetch(event.target.closest('a[href]')))
for(const type of ['pointerenter','focus']){
 $('#find').addEventListener(type,()=>{if(canPrefetch())loadSearch().catch(()=>{})})
}
const nextPage=$('.pagination [rel="next"],.next a:first-child')
if(nextPage && 'IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  if(entries[0].isIntersecting){prefetch(nextPage);observer.disconnect()}
 },{rootMargin:'250px'})
 observer.observe(nextPage)
}
