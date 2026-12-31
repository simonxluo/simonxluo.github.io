# Simon Luo 的个人博客

[首页](https://simonxluo.github.io/) · [文章](https://simonxluo.github.io/blog/) · [项目](https://simonxluo.github.io/projects/) · [小红书](https://simonxluo.github.io/#notes)

## 更新内容

- 文章保存在 `_src/posts.json`，正文由段落、标题和代码块组成。设置 `external` 的文章链接至原博客。
- 项目和小红书笔记收在 `_src/content.mjs`。笔记标题手动维护。更换主页分享链接时，同步更新 `assets/rednote.png` 里的二维码。
- 布局和图标在 `_src/`，样式、交互和插画在 `assets/`。站内搜索只读本地索引。

运行 `node _src/build.mjs` 生成页面与索引。用 `python3 -m http.server 8367 --bind 127.0.0.1` 预览，确认效果后将源码和生成文件一并推送到 main。

根站只发布个人博客。独立项目由各自的仓库发布，例如 [岁时纪](https://simonxluo.github.io/suishiji/)。项目路径需要留给对应的仓库。

## 分页与缓存

文章按 `_src/posts.json` 的顺序展示，每页 5 篇。构建时会同时生成每个标签的独立列表，可直接分享链接。已有独立页面的文章可以只填写 `url`、标题、日期、标签和 slug。添加站内文章时继续填写 `content`。

构建会用文件摘要更新资源地址，并用 `_src/worker.js` 生成根目录的 `sw.js`。浏览器只缓存清单中的博客页面及资源，其他项目自行管理。翻到分页处或把指针停在站内文章链接上时，页面会提前读取目标文档。慢网和省流量模式下跳过这一步。搜索索引在靠近搜索按钮或打开搜索时才加载。

发布前重新运行构建，检查 `git diff` 和新增的分页文件。如移除了标签或整页文章，同步移除对应的旧归档页。
