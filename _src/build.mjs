import fs from 'node:fs'
import {github,xhs,email,projects,notes} from './content.mjs'
import {ico} from './icons.mjs'

const posts=JSON.parse(fs.readFileSync('_src/posts.json','utf8')).map(p=>({...p,url:(p.external?'https://simonluo.site':'')+'/blog/'+p.slug+'/'}))
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const link=(url,body,cls='')=>`<a class="${cls}" href="${esc(url)}"${url.startsWith('https:')?' target="_blank" rel="noopener noreferrer"':''}>${body}</a>`
const xlogo='<span class="red" aria-hidden="true">小红书</span>'
const spot=link('/',`<img src="/assets/mark.svg" width="32" height="32" alt="">Simon Luo`,'brand')
const intro='平时写代码，也作曲、做游戏。'
const socials=`<div class="socials">${link(github,ico('github')+'GitHub'+ico('out'))}${link(xhs,xlogo+'小红书'+ico('out'))}${link('mailto:'+email,ico('mail')+'邮件')}</div>`
const nav=[['首页','/'],['项目','/projects/'],['文章','/blog/'],['小红书','/#notes'],['关于','/about/']]
const featured=`<div class="covers">${projects.filter(p=>p.image).map(p=>link(p.url,`<div class="crop"><img src="/assets/${p.image}.webp" width="840" height="473" alt=""></div><h3>${p.title}${ico('out')}</h3><p>${p.description}</p>`,'feature')).join('')}</div>`
const heading=(title,icon,href,label)=>`<div class="bar"><h2>${ico(icon)}${title}</h2>${link(href,label+ico(href.startsWith('/')?'go':'out'),'more')}</div>`
const rows=list=>list.map(p=>link(p.url,`<time datetime="${p.date}">${p.date.replaceAll('-','.')}</time><span>${p.title}</span>${ico(p.external?'out':'go')}`,'row')).join('')
const filters=tags=>`<div class="filters">${['全部',...new Set(tags)].map((t,i)=>`<button aria-pressed="${!i}" data-filter="${t}">${t}</button>`).join('')}</div>`
const noteRows=notes.map((n,i)=>`<div id="note-${i}" class="note"><span>${esc(n)}</span><button data-copy title="复制标题" aria-label="复制标题 ${esc(n)}">${ico('copy')}</button></div>`).join('')
const searchData=[
 ...projects.map(p=>['项目',p.title,p.url,p.description+' '+p.tag+' '+p.slug]),
 ...posts.map(p=>['文章',p.title,p.url,p.tags.join(' ')+' '+(p.content||[]).map(t=>t.code||t.replace(/<[^>]*>/g,'')).join(' ')]),
 ...notes.map((n,i)=>['小红书',n,'/#note-'+i,'simon的游戏人生'])
]
function page(route,active,title,body,description=intro+'这里有我做的项目、技术笔记和生活随笔。'){
 const dest='.'+route
 fs.mkdirSync(dest,{recursive:true})
 fs.writeFileSync(dest+'index.html',`<!doctype html>
<html lang="zh-CN"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}${route==='/'?'':' · Simon Luo'}</title>
<meta name="description" content="${esc(description)}"><link rel="canonical" href="https://simonxluo.github.io${route}">
<link rel="icon" type="image/svg+xml" href="/assets/mark.svg">
<meta property="og:image" content="https://simonxluo.github.io/assets/desk.webp">
<script>try{if(localStorage.getItem('theme')==='dark')document.documentElement.dataset.theme='dark'}catch{}</script>
<link rel="stylesheet" href="/assets/main.css"><script defer src="/assets/app.js"></script>
</head><body>
<header><div class="wrap top">${spot}
<nav id="nav" aria-label="主导航">${nav.map(([item,url])=>`<a href="${url}"${active===item?' aria-current="page"':''}>${item}</a>`).join('')}</nav>
<div class="tools"><button id="find" aria-label="搜索" title="搜索 (⌘ K)">${ico('search')}</button><button id="theme" aria-label="切换夜间模式">${ico('moon')+ico('sun')}</button><button id="menu" aria-label="菜单" aria-controls="nav" aria-expanded="false">${ico('menu')+ico('close')}</button></div>
</div></header>
<main class="wrap">${body}</main>
<footer class="wrap"><span>© Simon Luo</span><div>${link(github,'GitHub')}${link(xhs,'小红书')}${link('mailto:'+email,'邮件')}</div></footer>
<dialog aria-label="站内搜索"><form method="dialog">${ico('search')}<input aria-label="关键词" placeholder="搜索文章、项目、小红书笔记" type="search" autocomplete="off"><button aria-label="关闭搜索">${ico('close')}</button></form><div id="results"></div></dialog>
<div id="status" role="status"></div>
</body></html>\n`)
}
page('/','首页','Simon Luo · 个人博客',`
<section class="intro">
 <div><h1>你好，我是 <em>Simon Luo<svg viewBox="0 0 310 16" preserveAspectRatio="none" aria-hidden="true"><path d="M3 13 Q127 -2 304 7 Q317 9 299 11 Q142 6 6 16Z"/></svg></em></h1>
 <p>${intro}<br>最近在做一款节气主题的游戏${link('/suishiji/','《岁时纪》')}。</p>
 ${socials}</div>
 <img class="desk" src="/assets/desk.webp" fetchpriority="high" alt="橘猫趴在电脑旁的书堆上打盹" width="1200" height="675">
</section>
<section class="featured">${heading('精选项目','folder','/projects/','全部项目')}${featured}</section>
<div class="columns"><section id="posts">${heading('近期文章','write','/blog/','全部文章')}${rows(posts.slice(0,6))}</section>
<section id="notes">${heading('小红书','book',xhs,'去主页')}<div class="profile">${link(xhs,xlogo+'<strong>@simon的游戏人生</strong>','account')}<details><summary>扫码看</summary><div><img src="/assets/rednote.png" alt="小红书主页二维码" width="168" height="168"><span>用手机扫码打开主页</span></div></details></div>${noteRows}</section></div>`)
page('/projects/','项目','项目',`<section class="inner"><h1>项目</h1>${featured}
<div class="listing">${heading('公开仓库','folder',github+'?tab=repositories','GitHub')}${filters(projects.map(p=>p.tag))}
${projects.map(p=>`<div data-tags="${p.tag}">${link(github+'/'+p.slug,`<div><b>${p.title}</b><p>${p.description}</p></div><span>${p.tag}</span>${ico('out')}`,'project')}</div>`).join('')}</div></section>`)
page('/blog/','文章','全部文章',`<section class="inner narrow"><h1>全部文章</h1>${filters(posts.flatMap(p=>p.tags))}
${posts.map(p=>`<div class="postline" data-tags="${p.tags.join('|')}">${rows([p])}<div>${p.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div></div>`).join('')}</section>`)
posts.forEach((p,i)=>{
 if(p.external)return
 const next=posts[i+1]||posts[0]
 page(p.url,'文章',p.title,`<article class="inner narrow">${link('/blog/',ico('back')+'全部文章','more')}<h1>${p.title}</h1><div class="meta">${p.date}　 ·　${p.tags.join(' / ')}</div>
 <div class="prose">${p.content.map(t=>typeof t==='string'?t:`<pre><code>${esc(t.code)}</code></pre>`).join('\n')}</div>
 <div class="next">${link(next.url,'下一篇　'+next.title+ico(next.external?'out':'go'))}${link('https://simonluo.site'+p.url,'原文'+ico('out'))}</div></article>`,p.title+' · '+p.tags.join('、'))
})
page('/about/','关于','关于',`<section class="inner narrow"><h1>关于我</h1><div class="prose">
<p>你好，我是 Simon Luo。${intro}</p><p>我喜欢把自己碰上的麻烦写成小工具。比如人在外面，想让家里的 Mac 跑一张图，又不想一直守着它。后来我写了${link(github+'/xiaoluo-room','小罗的房间')}，让两台机器分工，图画完了就发到飞书。</p>
<p>另一个花了不少时间的项目是${link('/suishiji/','《岁时纪》')}。我把人物、岁龙和场景画收进了${link('/suishiji/#art','原画集')}，也留了一页${link('/suishiji/#cg','角色短片')}。</p>
<p>写得长一点的东西放在${link('/blog/','博客')}。工作和日常的碎片，也会发在${link(xhs,'小红书 @simon的游戏人生')}。</p>
<p>${link('mailto:'+email,email)}</p></div>${socials}</section>`)
fs.writeFileSync('assets/search.json',JSON.stringify(searchData)+'\n')
