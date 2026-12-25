export const github='https://github.com/simonxluo'
export const xhs='https://xhslink.com/o/8IyODSlGmVV'
export const email='simonxluo@foxmail.com'
export const notes=[
  '绩效不过是人文社会对自然社会的拙劣模仿',
  '或许是程序员最后一个冬天',
  '又是一年冬',
  '社招入职指南:如何苟过第一周',
  '北京打工人生存指南 : 租房篇',
  '离职&蹭住在朋友家的日子'
]
export const projects=[
  ['suishiji','岁时纪','游戏','游戏美术设定集，收录 36 幅原画和 16 支角色 CG。','spring'],
  ['xiaoluo-room','小罗的房间','工具','让 Mac 和服务器接力干活，把结果送到飞书。','room'],
  ['Shepherd','Shepherd','工具','在一个地方管理多台机器上的 llama.cpp 模型。','shepherd'],
  ['WithAgent','WithAgent','工具','让两个智能体分工写代码和做审查，共用一份工作记录。'],
  ['dsh-az8','AZ8 Studio','插件','在 DeepSeek Harness 对话里先看报价，再生成图片和视频。'],
  ['dsh-ssh-manager','SSH Manager','插件','在插件面板里管理 SSH 密钥和各台主机的连接配置。'],
  ['dsh-office-plugin','Office 工具包','插件','给智能体读写 Word、Excel 和 CSV 的工具。'],
  ['easy2learn','easy2learn','插件','在本地练习编程，自己出题，自己判题。'],
  ['SillyTavern-tool-box','SillyTavern Tool Box','插件','查看聊天里召回的记忆，补充上下文。'],
  ['dsh-myinfo','MyInfo','插件','在本地整理工作经历、人际关系和生活笔记。'],
  ['AiGarage','AiGarage','实验','尝试用 vLLM 和 SGLang 运行模型，搭建智能体。'],
  ['moss-krea2-4k','MOSS → Krea 4K','工具','把起稿、细化和四倍放大串在一个本地脚本里。']
].map(([slug,title,tag,description,image])=>({slug,title,tag,description,image,url:slug==='suishiji'?'/suishiji/':github+'/'+slug}))
