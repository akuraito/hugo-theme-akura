# Akura

一个把内容当聊天看的 Hugo 主题：左边是聊天列表，右边是对话；每条博客、图片或外链就是一条消息。

[![Hugo](https://img.shields.io/badge/Hugo-%E2%89%A5%200.158.0-ff4088)](https://gohugo.io/)
[![License: MIT](https://img.shields.io/badge/license-MIT-2ea44f)](LICENSE)
[![demo](https://img.shields.io/badge/demo-online-5b5bd6)](https://hugo-theme-akura.akurai.to)

> 需要 **Hugo ≥ 0.158.0**（模板用了 `site.Language.Locale` / `.Direction`）；开发与验证版本：Hugo 0.171.1。
>
> 演示站：<https://hugo-theme-akura.akurai.to>
>
> ⚠️ 本项目的代码、样式与文档全部由 LLM 生成，发布前请先阅读 [关于这个项目（开发方式与风险）](#关于这个项目开发方式与风险)。

## 截图

| 桌面 | 移动端 |
| --- | --- |
| ![桌面浅色](images/screenshot.png) | ![移动端](images/screenshot-mobile.png) |

## 特性

- 桌面端双栏：左栏聊天列表 + 底栏，右栏对话气泡
- 移动端单栏：列表页带底部导航；对话页顶部有返回按钮与头像、名称，返回即回到列表
- **所有展示配置都在 `hugo.toml` 里**：聊天名称、头像、链接、底栏文字与图标/图片、首页文案、账户资料
- 消息支持标签、多图配图（按张数自动排列、点击灯箱放大）、外链预览卡（可带封面图）、回复之前的消息
- 对话页与标签页使用 Hugo 自带分页，每页条数默认 20（`params.akura.pagerSize`）
- 深色模式跟随浏览器（`prefers-color-scheme`），没有手动开关
- 纯 CSS + 一小段原生 JS，无 Node 依赖；i18n 支持中英文
- 基于 Hugo 新版模板体系（`layouts/home.html`、`layouts/_partials/`），需要 **Hugo ≥ 0.158**

## 安装

主题目录名必须是 `hugo-theme-akura`（Hugo 用目录名解析主题）。

```bash
# 方式一：git submodule（推荐，方便跟进更新）
git submodule add https://github.com/akuraito/hugo-theme-akura.git themes/hugo-theme-akura

# 方式二：直接克隆 / 下载压缩包，放到 themes/hugo-theme-akura
git clone https://github.com/akuraito/hugo-theme-akura.git themes/hugo-theme-akura
```

站点 `hugo.toml` 中启用：

```toml
theme = 'hugo-theme-akura'
```

## 配置（全部写在 hugo.toml）

```toml
baseURL = 'https://example.org/'
title = 'Akura'

defaultContentLanguage = 'zh-cn'   # 语言 key，必须全小写无空格；决定用哪个 i18n 文件
locale = 'zh-cn'                   # 语言的 BCP-47 标签；用于 <html lang>、RSS、og:locale

[params]
  description = '站点副标题'

  # 首页 / 左栏品牌
  [params.home]
    title = 'Akura'
    subtitle = '一个像聊天应用一样的 Hugo 主题'
    avatar = '/images/avatar.svg'   # 可留空，留空则不显示
    emptyTitle = '选一个聊天'        # 桌面端右栏空状态
    emptyHint = '从列表里挑一个聊天，开始读消息。'

  # 日期与分页
  [params.akura]
    dateFormat = '01-02'            # 列表里的日期
    dateLongFormat = '2006-01-02'   # 对话里的日期分隔条
    pagerSize = 20                  # 每页消息条数，默认 20

  # 对话区背景默认值（对话页 + 阅读全文页），可被各聊天的 background 覆盖
  [params.thread]
    background = '/images/thread-default.svg'
    background_dark = '/images/thread-default-dark.svg'

  # 自我介绍页（content/about/index.md，front matter 写 layout = 'about'）
  [params.about]
    name = 'Akura'
    handle = '@akura'
    status = '在线'
    avatar = '/images/avatar.svg'   # 留空则整块头像不渲染
    [[params.about.links]]
      label = 'GitHub'
      icon = 'link'
      url = 'https://github.com/'

  # 聊天列表：顺序即展示顺序
  # url 就是 content 下的目录名（Hugo 用它生成链接），也可以填绝对地址变成外链
  [[params.chats]]
    name = 'Post'                   # 显示名称，和目录名无关
    url = 'post'                    # 对应 content/post/
    avatar = '/images/avatar-post.svg'
    description = '长一点的笔记与文章'
    background = '/images/thread-post.svg'            # 覆盖默认背景
    background_dark = '/images/thread-post-dark.svg'  # 深色模式用另一张

  [[params.chats]]
    name = 'Notes'
    url = 'notes'
    avatar = '/images/avatar-notes.svg'
    description = '随手记的短消息'

  [[params.chats]]
    name = 'Hugo 文档'
    url = 'https://gohugo.io/'      # 以 http(s) 开头即视为外链，新窗口打开
    avatar = '/images/avatar-hugo.svg'
    description = '官方站点'

  # 底栏：文字、图标、链接全部可配
  # 内置图标：chat user list rss tag link home search bell star heart settings dot
  [[params.bottomNav]]
    label = '聊天'
    icon = 'chat'
    url = '/'
  [[params.bottomNav]]
    label = '账户'
    icon = 'user'                            # 没配 image 时用内置图标
    # image = '/images/avatar.svg'           # 可选：改用图片（会裁成圆形）
    url = '/about/'
```

底栏图标二选一：`icon` 用内置图标；想要图片（比如把头像放上去）就填 `image`，支持站内路径或完整 URL，
按 22px 显示并裁成圆形，此时 `icon` 不再生效。

`url` 只有两种含义：以 `http://` / `https://` 开头就是外部链接；否则当作 `content/<url>/` 目录，会被规范成该聊天的内部链接。目录由你手动维护；目录不存在又没填外链时，列表项显示为禁用态。

## 内容

### 消息（page bundle：`content/<folder>/<name>/index.md`）

```text
content/
├── about/
│   └── index.md                # 自我介绍页正文，front matter 写 layout = 'about'
├── post/
│   ├── hello/
│   │   └── index.md            # 一条消息
│   ├── with-gallery/
│   │   ├── index.md            # 带配图的消息（gallery 数组）
│   │   ├── cover.svg           # 图片放在同一目录
│   │   └── detail.svg
│   ├── external/
│   │   └── index.md
│   └── reply/
│       └── index.md
└── notes/
    └── quick-note/
        ├── index.md
        └── note.svg
```

用 `hugo new post/hello/index.md` 可以直接生成这种 bundle 结构。

一条消息的 front matter：

```toml
+++
title = '消息标题'
date = 2026-12-02T21:40:00+08:00
updated = 2026-12-03T09:00:00+08:00  # 可选：与 date 不同才显示，配铅笔图标
tags = ['hugo', 'css']        # 标签：气泡内显示，并生成 /tags/<term>/ 页面
gallery = ['cover.svg', 'detail.svg']  # 气泡配图：最多 9 张，按数量自动排列
card = 'https://example.com/' # 外链卡片地址（新窗口打开）
card_image = 'og.png'         # 卡片封面，同样放在本目录
card_title = '卡片标题'        # 卡片标题，留空则使用消息 title
reply = 'hello'               # 回复：指向同一 folder 下另一条消息的目录名
+++
正文，支持完整 Markdown。
```

- **配图（gallery）**：图片放在 `index.md` 同目录，Hugo 会把它们当作页面资源；`gallery` 里填文件名即可，
  也支持 `/images/...` 和 `https://...`。图片排在正文之后、外链卡片之前，列表页和全文页都完整铺开。
  排列方式按张数自动决定，不需要额外字段：

  | 张数 | 排列 |
  | --- | --- |
  | 1 | 单张大图 |
  | 2 | 一排两张 |
  | 3 | 一排三张 |
  | 4 | 一大三小（首张 16:9 通栏 + 一排三张） |
  | 5 | 二大 3 小（前两张 16:9 通栏 + 一排三张） |
  | 6 | 两排三张 |
  | 7 | 一大 6 小（首张通栏 + 两排三张） |
  | 8 | 二大 6 小（前两张通栏 + 两排三张） |
  | 9 | 三排三张 |

  上限 9 张，超出部分不渲染并在构建日志里警告；单元格统一裁成方图（通栏图 16:9）。
- **点击放大**：`gallery` 的图和正文 Markdown 图片都能点开灯箱；←/→ 在同一条消息的图之间切换，
  角落显示 `2 / 5`，Esc、点遮罩或右上角关闭。只放大到适应屏幕，不提供缩放/手势；链接本身仍指向原图，
  禁用 JS 时就是直接打开原图。
- **正文内嵌图**：Markdown 里直接写 `![](cover.svg)` 也可以，Hugo 会解析成 bundle 资源；这类图不参与
  `gallery` 的自动排列，按正文位置原样显示，但同样可以点开灯箱。
- **卡片封面**：`card_image` 填文件名即可，规则与 `gallery` 里的图片一致。
- **摘要**：气泡里显示的是消息的 `.Summary`，可以用 `<!--more-->` 手动截断（没写标记时按 `summaryLength` 自动截断）；
  消息独立页显示完整正文。
- **底部信息栏**：气泡内部底部是一行信息栏，从左到右依次为标签（靠左）、截断树叶、铅笔图标、日期时间。
  日期时间、树叶和铅笔同属一个链接，点任意一个都能进入全文；`updated` 只显示铅笔图标、不显示时间。
- **标签**：`tags` 以 `#tag` 形式出现在信息栏与消息列表里，标签页同样带分页。
- **外链卡片**：`card` 生成预览卡，`card_image` 给卡片加封面图，`card_title` 覆盖卡片上显示的标题
  （留空则用消息的 `title`）；点击卡片在新窗口打开外部站点。
- **阅读全文**：气泡右下角的时间就是链接，点时间进入该消息的独立页面（气泡里没有额外的「阅读全文」文案）。
- **返回**：阅读全文页底部的「返回」按钮（以及顶部返回）走浏览器后退，从第 2 页点进去会回到第 2 页；
  没有历史记录时退回该聊天的首页，按钮文案里不再出现聊天名。
- **回复**：`reply` 填目标消息的目录名（即 URL 段），气泡内出现引用块，点击跳回原消息。
- *设计是 chat style，所以是没考虑长文章的*

### 自我介绍页（about）

`content/about/index.md`：

```toml
+++
title = 'Akura'
layout = 'about'
+++
这里写自我介绍，展示资料（头像、名称、链接）来自 hugo.toml 的 `[params.about]`。
```

页面的模板叫 `about`，对应 [`layouts/page.about.html`](layouts/page.about.html)；「账户」只是它在界面上的叫法，
由 i18n 的 `account` 词条（顶栏标题）和 `params.bottomNav` 的 `label` 决定，想叫「关于我」直接改这两处文案即可。

## 分页

对话页（`/post/`、`/notes/` …）和标签页（`/tags/<term>/`）都用 Hugo 自带的 `.Paginate`：

- 消息条数 ÷ `params.akura.pagerSize`（默认 20）不足两页时，不显示任何分页控件。
- 分页按「最新在前」排序：第 1 页是最新的 N 条，第 2 页是更早的消息；页内仍按时间正序展示。
- 对话页每次打开都滚到最底部（最新一条）；「更早」用向上箭头放在气泡列表上方，「更新」用向下箭头放在底部，
  方便顺着时间线往下翻。
- 点「更新」会带上 `#top` 锚点，落到那一页的开头，正好接上刚看过的位置。
- 没有上一页 / 下一页时对应按钮直接不渲染（不是灰色占位），也不显示页码。

演示站默认 20 条一页，示例消息不足 20 条，所以默认看不到分页控件；把 `pagerSize` 调小（比如 2）就能看到翻页效果。

## 对话区背景

只作用于对话页（`/post/`、`/notes/` …）和阅读全文页，左栏列表、首页、标签页、账户页不受影响。

```toml
[params.thread]                       # 默认值，所有聊天共用
  background = '/images/thread-default.svg'
  background_dark = '/images/thread-default-dark.svg'

[[params.chats]]                      # 单个聊天覆盖
  name = 'Post'
  url = 'post'
  background = '/images/thread-post.svg'
  background_dark = '/images/thread-post-dark.svg'
```

- 取值优先级：聊天的 `background` → `[params.thread].background` → 不设置（回到主题默认底色）。
- 深色模式读 `background_dark`，没配就沿用浅色那张图；日期分隔条、气泡不受影响。
- 背景图放在 `static/images/`，用站内路径引用即可；也接受颜色和渐变（`#f2f3f7`、`linear-gradient(...)`）。
- 背景图上默认盖一层半透明遮罩（`--chat-backdrop`，深浅色各一套），保证气泡和文字的可读性；
  想更明显/更淡可以覆盖这个变量。

## 深色模式

只有 `@media (prefers-color-scheme: dark)` 一套规则，跟随浏览器/系统设置自动切换，没有按钮、没有 localStorage。想强制浅色就把这段媒体查询里的变量删掉。

## 本地开发

主题仓库根目录即主题本体，演示站放在 `exampleSite/`。Hugo 按目录名解析主题，而仓库文件夹名可能和主题名不同，因此 `exampleSite/hugo.toml` 用 module mounts 直接挂载上级目录，仓库叫什么名字都能跑：

```toml
[module]
  [[module.mounts]]
    source = '../layouts'
    target = 'layouts'
  [[module.mounts]]
    source = '../assets'
    target = 'assets'
  [[module.mounts]]
    source = '../i18n'
    target = 'i18n'
```

```bash
hugo server --source exampleSite --renderToMemory   # 预览 http://localhost:1313
hugo --source exampleSite -d public --cleanDestinationDir   # 生产构建
```

> `hugo server` 默认会把**开发版** HTML 写进 `exampleSite/public`，覆盖生产构建；如果之后又用别的静态服务器托管
> `public`，就会出现「某些页面引用 `/css/akura.css` 但文件不存在」而丢样式的情况。预览时加 `--renderToMemory`
> 只渲染到内存即可避免。主题现在无论开发还是生产都给 CSS/JS 打指纹，也能挡住这类混写。

## 部署演示站（Cloudflare Workers）

演示站是 Hugo 构建出的纯静态站点，用 Cloudflare Workers 的静态资源托管，仓库根目录的 `wrangler.toml` 已经配好：

```bash
hugo --source exampleSite -d public --cleanDestinationDir --minify   # 构建到 exampleSite/public
npx wrangler deploy                                                 # 上传静态资源
```

- `[assets] directory = "./exampleSite/public/"`：Hugo 的输出目录（已被 `.gitignore` 忽略，部署前必须先构建）。
- `not_found_handling = "404-page"`：未命中的路径返回 Hugo 生成的 `404.html`；`html_handling = "auto-trailing-slash"` 让 `/about/index.html` 以 `/about/` 提供，和 Hugo 的 URL 风格一致。
- 自定义域名在 Cloudflare 控制台 Workers → 该 Worker → Settings → Domains & Routes 绑定。`exampleSite/hugo.toml` 的 `baseURL` **必须**与它一致，否则 CSS / JS 的绝对路径会指向错误的域名。
- 想改用 Cloudflare 的 Git 集成（Workers Builds）自动部署：构建命令填 `hugo --source exampleSite -d public --minify`，输出目录填 `exampleSite/public`。构建镜像里是否自带 Hugo 需要自行确认（官方框架列表中没有 Hugo），没有的话要在构建命令前先安装，或者继续用本地 `wrangler deploy`。
- `.github/workflows/build.yml` 只做构建检查、不负责部署：每次 push / PR 用
  `--printI18nWarnings --printUnusedTemplates --printPathWarnings --panicOnWarning` 跑一次 Hugo 构建，
  缺翻译、未使用模板或坏路径会直接让 CI 失败。

## 目录结构

```text
hugo-theme-akura/
├── theme.toml                     # 主题元数据
├── hugo.toml                      # 主题级默认值（最低 Hugo 版本、日期与每页条数默认值）
├── wrangler.toml                  # Cloudflare Workers 部署配置（演示站静态资源）
├── LICENSE
├── images/                        # README 截图（screenshot / screenshot-mobile）
├── .github/workflows/             # build.yml（构建检查）
├── archetypes/                    # default / message
├── assets/
│   ├── css/app.css                # 外壳、列表、导航、about、文章、分页、标签
│   ├── css/chat.css               # 气泡、回复引用、配图、灯箱、外链卡片
│   └── js/app.js                  # 滚动到最新消息、返回按钮、灯箱
├── i18n/                          # en / zh-cn
├── layouts/
│   ├── baseof.html                # 骨架 + view-* 视图类
│   ├── home.html                  # 桌面空状态
│   ├── section.html               # 聊天对话 / 普通分区回退
│   ├── page.html                  # 消息独立页
│   ├── page.about.html            # 自我介绍页（layout = 'about'）
│   ├── taxonomy.html              # 标签总览
│   ├── term.html                  # 单个标签（分页）
│   ├── 404.html
│   ├── _markup/render-image.html  # 正文图片包上灯箱链接
│   └── _partials/
│       ├── chat-entry.html        # 按 url 查配置（返回值）
│       ├── chat-entries.html      # 聊天列表条目（返回值）
│       ├── message-pages.html     # 内部聊天的消息页（返回值）
│       ├── resolve-image.html     # 把图片名解析成 bundle 资源或 URL（返回值）
│       ├── message-gallery.html   # 气泡配图与按张数自动排列
│       ├── lightbox.html          # 灯箱骨架（由 app.js 驱动）
│       ├── chat-background.html   # 对话区背景样式（聊天覆盖 → 默认值，返回值）
│       ├── css-background-value.html # 背景值转 CSS（颜色/渐变/图片 URL，返回值）
│       ├── sidebar.html / chat-list.html / bottom-nav.html
│       ├── topbar.html / avatar.html / icon.html / pager.html
│       ├── thread.html / bubble.html / message-content.html
│       ├── message-row.html
│       └── head*.html
├── static/
└── exampleSite/                   # 演示站（module mounts 挂载主题）
    ├── hugo.toml                  # 演示配置
    ├── content/                   # post / notes / about
    └── static/images/             # 头像与对话区背景图
```

## 响应式行为

| 视口 | 列表页 | 对话页 | 账户 / 标签页 |
| --- | --- | --- | --- |
| ≥ 960px | 左栏常驻（含底栏） | 右栏，隐藏返回按钮 | 右栏 |
| < 960px | 整屏列表 + 底部导航 | 整屏对话，顶部返回 + 头像/名称 | 整屏 + 底部导航 |

视图切换由 `baseof.html` 输出的 `view-list` / `view-chat` / `view-about` / `view-article` / `view-messages` / `view-404` 类配合 CSS 完成，不依赖前端路由。

## 关于这个项目（开发方式与风险）

**本项目 100% 由 LLM 生成。** 模板、CSS、JavaScript、i18n、示例内容与这份文档全部由大语言模型产出；人类只负责提出需求、做产品决策与验收，没有逐行手写代码。

请在使用前了解由此带来的风险：

- **未经人工逐行审查**：没有 code review 流程，也没有第三方安全审计。
- **可能存在隐藏缺陷**：异常 front matter、特殊图片格式、超长标题、极端视口等边界情况不一定覆盖。
- **无障碍与多语言未系统测试**：键盘可达性、屏幕阅读器、中英混排只做了人工抽查。
- **没有维护承诺**：不保证持续修 bug、跟进 Hugo 的破坏性变更或接受功能请求。
- **许可证不含担保**：MIT 按「原样」提供，作者不承担使用后果。

建议把它当作一份可读、可自由修改的起点：上生产前请自行审查代码与内容；遇到问题欢迎在
[Issues](https://github.com/akuraito/hugo-theme-akura/issues) 里反馈。

## 许可

MIT，见 [LICENSE](LICENSE)。
