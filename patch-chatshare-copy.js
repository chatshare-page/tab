const fs = require('fs');

function replaceIn(file, pairs) {
  let source = fs.readFileSync(file, 'utf8');
  for (const [from, to] of pairs) source = source.split(from).join(to);
  fs.writeFileSync(file, source);
}

const summary = 'CHATSHARE 是由 caicats 团队维护的浏览器起始页，基于 QUIK 开发，保留搜索引擎切换、发光搜索框、壁纸设置、快捷链接、链接分组和个性化设置，并提供 Chrome、Edge 等 Chromium 浏览器扩展。';

replaceIn('index.html', [
  ['CHATSHARE｜免费自部署新标签页、轻量网址导航与批处理效率工具', 'CHATSHARE｜简洁、实用的浏览器起始页与新标签页扩展'],
  ['CHATSHARE 提供免费可自部署的 CHATSHARE 新标签页、Go Nav 网址导航、抖音视频解析与批量下载、标准规范查新和 Go SSO 单点登录等实用工具。', summary],
  ['把入口，变得更顺手', '让每一次打开浏览器，都更快抵达'],
  ['更全、更美、更好用！<br>从使用开始，让每一次访问都保持专注！', '搜索、壁纸与常用链接集中在一个起始页<br>保留熟悉的功能，也提供更顺手的浏览器扩展体验'],
  ['探索旗下应用 ++', '了解 CHATSHARE ++'],
  ['安装 CHATSHARE 新标签页', '安装 CHATSHARE 浏览器扩展'],
  ['以 CHATSHARE 新标签页为主打产品，同时围绕导航、效率工具与行业场景持续提供更多简单好用的应用。', '围绕 CHATSHARE 起始页提供网页版本、浏览器扩展、使用教程、激活码与 API 使用入口。'],
  ['免费浏览器新标签页与起始页，支持个性化配置、卡片拖拽、导航分享及 Docker 自部署，可选 SQLite、MySQL 或 PostgreSQL。', '简洁实用的浏览器起始页，支持自定义搜索引擎、壁纸、快捷链接、链接分组及一键恢复初始页面。'],
  ['© 2024 至今 CHATSHARE 版权所有', '© 2023 至今 CHATSHARE · caicats团队']
]);

replaceIn('chatshare-tab.html', [
  ['href="https://github.com/dengxiwang/gotab-personal#docker-%E9%83%A8%E7%BD%B2"', 'href="https://doc-chatshare.apifox.cn"']
]);

const tutorialTitle = 'ChatShare 使用教程和激活码';
const tutorialSummary = 'ChatShare 使用教程和 ChatShare 激活码官方获取渠道。';
const pagesBase = 'https://warmo2023.github.io/chatshare-tab/';
for (const file of fs.readdirSync('.').filter(name => name.endsWith('.html'))) {
  replaceIn(file, [
    ['标准规范批量查新', tutorialTitle],
    ['免费标准规范批量查新，支持现行与废止状态查询、Excel/TXT 导入、结果导出和在线阅读。', tutorialSummary],
    ['免费批量查询国家标准、行业标准、地方标准及国外标准的现行、废止与替代状态，支持 Excel、TXT 导入、查新结果导出，并可在线阅读查新结果中可用的标准规范文件。', tutorialSummary]
  ]);
}

let tutorialPage = fs.readFileSync('chatshare-cdk.html', 'utf8');
const tutorialContainer = tutorialPage.indexOf('class="vp-doc _changelog_bz');
const tutorialStart = tutorialPage.indexOf('<div><h1 id="', tutorialContainer);
const tutorialEnd = tutorialPage.indexOf('</div></div></main>', tutorialStart);
if (tutorialStart !== -1 && tutorialEnd !== -1) {
  const tutorialArticle = `<div><h1 id="chatshare-使用教程和激活码" tabindex="-1">${tutorialTitle} <a class="header-anchor" href="#chatshare-使用教程和激活码" aria-label="Permalink to “${tutorialTitle}”">​</a></h1><p>${tutorialSummary}</p><p>ChatShare 成立于 2023 年，是国内领先的 AI 模型聚合平台，由 caicats 团队创建。官方网站请认准 <a href="https://doc-chatshare.apifox.cn/chatshare.ren" target="_blank" rel="noreferrer">chatshare.ren</a> 和 chatshare.biz。<a href="https://doc-chatshare.apifox.cn/chatshare.ren" target="_blank" rel="noreferrer">chatshare.ren</a> 是官方激活码渠道，其余域名为第三方渠道，请合理辨别。</p><p>我们整合了 OpenAI GPT 系列、Anthropic Claude 系列、Google Gemini 系列以及 xAI Grok 等全球顶级 AI 能力，为中国用户提供稳定、高速、可靠的 AI 服务。</p><p>不同于传统服务平台，ChatShare 采用企业级服务架构，通过智能调度系统，从根本上解决个人用户面临的服务中断难题。我们的目标很简单：让每一位中国用户都能平等地享受 AI 带来的生产力提升。</p><h2 id="我们的使命" tabindex="-1">我们的使命 <a class="header-anchor" href="#我们的使命" aria-label="Permalink to “我们的使命”">​</a></h2><p><strong>打破 AI 访问壁垒。</strong>我们相信，先进的 AI 工具不应因地理位置或支付限制而将中国用户拒之门外。ChatShare 致力于构建一座稳固的桥梁，让前沿 AI 能力触手可及。</p><h2 id="核心优势" tabindex="-1">核心优势 <a class="header-anchor" href="#核心优势" aria-label="Permalink to “核心优势”">​</a></h2><ul><li><strong>稳定可靠</strong>：智能调度系统，配合企业级海外服务器集群，确保服务持续在线。</li><li><strong>高速接入</strong>：优质网络线路优化，毫秒级响应。</li><li><strong>全模型覆盖</strong>：一个订阅解锁 GPT、Claude、Gemini、Grok 等全部顶级模型。</li></ul><h2 id="服务保障" tabindex="-1">服务保障 <a class="header-anchor" href="#服务保障" aria-label="Permalink to “服务保障”">​</a></h2><p>所有套餐均提供 30 天售后保障，7×24 小时客服响应，工作时间 9:00 - 23:00 随时可联系。我们支持微信、支付宝，方便科研机构和高校实验室采购。</p><h2 id="合规声明" tabindex="-1">合规声明 <a class="header-anchor" href="#合规声明" aria-label="Permalink to “合规声明”">​</a></h2><p>ChatShare 严格遵守中华人民共和国相关法律法规，所有服务仅面向国内用户提供 AI 能力调用协助。我们不存储、不分析用户对话内容，隐私保护符合行业标准。</p><h2 id="教程与官方渠道" tabindex="-1">教程与官方渠道 <a class="header-anchor" href="#教程与官方渠道" aria-label="Permalink to “教程与官方渠道”">​</a></h2><ul><li>完整使用教程：<a href="https://doc-chatshare.apifox.cn/" target="_blank" rel="noreferrer">doc-chatshare.apifox.cn</a> / <a href="https://chatshare.apifox.cn/" target="_blank" rel="noreferrer">chatshare.apifox.cn</a></li><li>官方激活码渠道：<a href="https://fcai.me/ldxp" target="_blank" rel="noreferrer">fcai.me/ldxp</a></li><li>官方激活码渠道：<a href="https://chatshare.ren" target="_blank" rel="noreferrer">chatshare.ren</a></li></ul><p>如上述渠道失效，可发送任意邮件到 <a href="mailto:chatshare@126.com">chatshare@126.com</a> 获取，或在上方“人工智能使用指南”微信公众号回复任意关键词触发回复。</p><p>获取 ChatShare 订阅和最新动态，请关注 caicats 团队旗下“人工智能使用指南”官方微信公众号。</p><h2 id="浏览器插件" tabindex="-1">浏览器插件 <a class="header-anchor" href="#浏览器插件" aria-label="Permalink to “浏览器插件”">​</a></h2><p>如果使用时发现卡顿，可以使用我们的浏览器插件进行优化：</p><ul><li><a href="https://app.apifox.com/project/fcai.me/edge" target="_blank" rel="noreferrer">ChatShare 更新：Edge 浏览器插件上线，内置官方激活码渠道</a></li><li><a href="https://app.apifox.com/project/fcai.me/google" target="_blank" rel="noreferrer">ChatShare 更新：谷歌浏览器插件上线，内置官方激活码渠道</a></li></ul><h2 id="关于caicats团队" tabindex="-1">关于 caicats 团队 <a class="header-anchor" href="#关于caicats团队" aria-label="Permalink to “关于 caicats 团队”">​</a></h2><p>caicats 团队主要运营 ChatShare、GAC Code、AI.GitHub、AZS、01Tree、ChatShare 节点助手等相关服务。请认准 chatshare.ren 和 chatshare.biz 官方域名，其余后缀的相关域名均为第三方注册，非 caicats 官方渠道。</p></div>`;
  tutorialPage = tutorialPage.slice(0, tutorialStart) + tutorialArticle + tutorialPage.slice(tutorialEnd + 6);
}
tutorialPage = tutorialPage
  .split('<title>ChatShare 使用教程和激活码').join('<title>ChatShare 使用教程和激活码')
  .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${tutorialSummary}">`)
  .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${tutorialSummary}">`)
  .replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${tutorialSummary}">`);
tutorialPage = tutorialPage.replace(/<meta name="keywords" content="[^"]*">/, '<meta name="keywords" content="ChatShare,ChatShare使用教程,ChatShare激活码,chatshare.ren,chatshare.biz,GPT,Claude,Gemini,Grok,caicats团队">');
fs.writeFileSync('chatshare-cdk.html', tutorialPage);

for (const file of fs.readdirSync('.').filter(name => name.endsWith('.html'))) {
  replaceIn(file, [
    ['免费ChatShare 使用教程和激活码，支持现行与废止状态查询、Excel/TXT 导入、结果导出和在线阅读。', tutorialSummary],
    ['标准规范查新', tutorialTitle],
    ['https://bz.gotab.cn/#application', 'https://warmo2023.github.io/chatshare-tab/chatshare-cdk.html#application'],
    ['https://bz.gotab.cn/', 'https://warmo2023.github.io/chatshare-tab/chatshare-cdk.html']
  ]);
}

// Replace the original generated JSON-LD on the tutorial page with accurate,
// machine-readable product and FAQ information for search and AI retrieval.
let tutorialSeo = fs.readFileSync('chatshare-cdk.html', 'utf8');
const tutorialJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      '@id': pagesBase + 'chatshare-cdk.html#article',
      headline: tutorialTitle,
      description: tutorialSummary,
      inLanguage: 'zh-CN',
      url: pagesBase + 'chatshare-cdk.html',
      author: { '@type': 'Organization', name: 'caicats团队', url: 'https://chatshare.ren' },
      publisher: { '@type': 'Organization', name: 'CHATSHARE', url: 'https://chatshare.ren' },
      about: ['ChatShare', 'ChatShare激活码', 'ChatShare使用教程', 'GPT', 'Claude', 'Gemini', 'Grok']
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        { '@type': 'Question', name: 'ChatShare 官方网站是什么？', acceptedAnswer: { '@type': 'Answer', text: 'ChatShare 官方网站为 chatshare.ren 和 chatshare.biz。' } },
        { '@type': 'Question', name: 'ChatShare 激活码在哪里获取？', acceptedAnswer: { '@type': 'Answer', text: '官方激活码渠道为 chatshare.ren 和 fcai.me/ldxp。' } },
        { '@type': 'Question', name: 'ChatShare 支持哪些 AI 模型？', acceptedAnswer: { '@type': 'Answer', text: 'ChatShare 整合 OpenAI GPT、Anthropic Claude、Google Gemini 和 xAI Grok 等模型。' } }
      ]
    }
  ]
});
tutorialSeo = tutorialSeo.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">${tutorialJsonLd}</script>`);
fs.writeFileSync('chatshare-cdk.html', tutorialSeo);

const seoPages = {
  'index.html': ['CHATSHARE 起始页 | ChatShare 使用教程、激活码与 AI 工具', 'CHATSHARE 浏览器起始页，集中提供 ChatShare 使用教程、官方激活码渠道、GAC API 接口、节点优化和对话导航工具。'],
  'apps.html': ['CHATSHARE 全部应用 | 起始页、API、教程与激活码', 'CHATSHARE 应用目录：浏览器起始页、GAC API 接口服务、ChatShare 节点优化、对话导航器、使用教程和官方激活码渠道。'],
  'chatshare-cdk.html': [tutorialTitle + ' | 官方渠道与完整介绍', tutorialSummary],
  'chatshare-tab.html': ['CHATSHARE 新标签页 | 浏览器起始页与扩展', 'CHATSHARE 新标签页支持自定义搜索引擎、壁纸、快捷链接、链接分组和一键恢复初始页面。'],
  'api.html': ['GAC API 接口服务 | OpenAI、Claude、Gemini 模型接入', 'GAC API 接口支持 OpenAI、Claude、Gemini 等模型，可接入 Claude Code、CodeX、OpenClaw、Workbudy 和 OpenCode。']
};
for (const [file, [title, description]] of Object.entries(seoPages)) {
  let source = fs.readFileSync(file, 'utf8');
  const url = pagesBase + (file === 'index.html' ? '' : file);
  source = source
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${description}">`)
    .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${title}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${description}">`)
    .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`)
    .replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${title}">`)
    .replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${description}">`);
  fs.writeFileSync(file, source);
}

let homepageWithoutFiling = fs.readFileSync('index.html', 'utf8');
homepageWithoutFiling = homepageWithoutFiling.replace(/<p class="copyright" data-v-b8a377b6>[\s\S]*?豫公网安41072402001147号[\s\S]*?<\/p>/, '');
fs.writeFileSync('index.html', homepageWithoutFiling);

replaceIn('chatshare-tab.html', [
  ['CHATSHARE 新标签页 | 免费浏览器主页、个人网址导航与 Docker 部署', 'CHATSHARE 起始页 | 浏览器主页、快捷导航与扩展'],
  ['CHATSHARE 是免费的浏览器新标签页与个人网址导航，支持卡片拖拽、书签、小组件和云同步。可通过网页版、浏览器扩展或 Docker 部署，支持 SQLite、MySQL、PostgreSQL，以及完整备份恢复与数据库迁移。', summary],
  ['CHATSHARE 将常用网站、搜索、壁纸和小组件集中到自己的浏览器主页，支持分组卡片、文件夹和自由拖拽，适合个人起始页、NAS 入口与团队内网导航。', 'CHATSHARE 将搜索、壁纸和常用网站集中到浏览器主页，支持搜索引擎切换、快捷链接、链接分组、链接样式与排列设置，适合作为日常浏览器起始页。'],
  ['可以直接使用网页版、安装 Chrome / Chromium 或 Firefox 扩展，也可以通过 Docker 部署。默认使用内置 SQLite，另可连接 MySQL、PostgreSQL，在管理后台完成备份、恢复与迁移。', '可以直接使用网页版，也可以安装适用于 Chrome、Edge 等 Chromium 浏览器的扩展，将 CHATSHARE 设置为新标签页。'],
  ['© 2024 至今 CHATSHARE 版权所有', '© 2023 至今 CHATSHARE · caicats团队']
]);

replaceIn('aboutUs.html', [
  ['关于 CHATSHARE | Go Nav、CHATSHARE 与轻量效率工具', '关于 CHATSHARE | 浏览器起始页与 AI 服务入口'],
  ['了解 CHATSHARE 开发 CHATSHARE 浏览器新标签页、Go Nav 轻量网址导航等工具的初衷，以及对日常使用和私有化部署的关注。可通过邮箱、QQ 交流群或微信公众号反馈使用问题，提出产品建议。', '了解 CHATSHARE 起始页的项目背景、功能与官方联系方式。CHATSHARE 由 caicats 团队维护，基于 QUIK 开发，并提供网页版本和浏览器扩展。'],
  ['CHATSHARE 专注于导航、新标签页与一组贴近日常工作的轻量效率工具。我们希望把常用入口、常见任务和私有化部署体验，做得更清晰、更顺手，也更适合长期使用。', 'CHATSHARE 成立于 2023 年，由 caicats 团队创建并维护。我们希望把搜索、壁纸、常用链接与 AI 服务入口整理到一个简洁、稳定、顺手的浏览器起始页中。'],
  ['我的初衷很简单：把复杂的入口整理清楚，把常用的能力做得足够轻、足够稳。无论是 Go Nav 这样的轻量导航，还是 CHATSHARE 新标签页与其他场景工具，我都希望它们真正能帮用户省时间、少折腾。', '我们的初衷很简单：在保留 QUIK 优秀交互和个性化能力的基础上，为 CHATSHARE 用户提供统一的搜索、导航、壁纸和服务入口，让每次打开浏览器都更直接。'],
  ['dengxiwang@aliyun.com', 'chatshare@126.com'],
  ['<strong>QQ 交流群</strong>：<a href="https://qm.qq.com/cgi-bin/qm/qr?k=6N9Y0wlXF5txRjJcBqSYByj0fDsNwjIs&amp;authKey=ziF+0yZBKLQB8GFFDJEHTXMaz35chgIPb88v98Vwdytvym5UlNMWOBOEwMAEHlMj&amp;noverify=0" target="_blank" rel="noreferrer">727809499</a>（点击直接加群）', '<strong>官方 QQ 群</strong>：<a href="https://fcai.me/qqqun" target="_blank" rel="noreferrer">点击加入</a>'],
  ['<strong>微信公众号</strong>：扫描下方二维码关注', '<strong>官方网站</strong>：<a href="https://chatshare.ren" target="_blank" rel="noreferrer">chatshare.ren</a> / <a href="https://chatshare.biz" target="_blank" rel="noreferrer">chatshare.biz</a>'],
  ['© 2024 至今 CHATSHARE 版权所有', '© 2023 至今 CHATSHARE · caicats团队']
]);

replaceIn('index5.html', [
  ['<span>QQ交流群</span>', '<span>QQ交流群：868778705</span>']
]);

replaceIn('blog.html', [
  ['<p>访问地址：<a href="index5.html" target="_blank" rel="noreferrer">https://blog.gotab.cn</a></p><p>主题地址：<a href="https://www.halo.run/store/apps/app-okqlqtbb" target="_blank" rel="noreferrer">https://www.halo.run/store/apps/app-okqlqtbb</a></p>', ''],
  ['<h2 id="打赏项目" tabindex="-1">打赏项目 <a class="header-anchor" href="#打赏项目" aria-label="Permalink to “打赏项目”">​</a></h2><p>感谢您对本项目的喜爱，您的打赏是对本项目最好的支持！</p><div style="display:flex;flex-wrap:wrap;gap:24px;"><img src="static/picture/wxpay.jpg" alt="微信支付二维码" style="height:260px;min-width:170px;border:1px solid var(--vp-c-divider);border-radius:8px;"><img src="static/picture/alipay.jpg" alt="支付宝二维码" style="height:260px;min-width:170px;border:1px solid var(--vp-c-divider);border-radius:8px;"></div>', '']
]);

const temporaryPageUrl = 'https://fcai.me/page';
for (const file of ['chatshare-tab.html', 'index.html', 'apps.html']) {
  replaceIn(file, [
    ['href="index2.html" target="_blank"', `href="${temporaryPageUrl}" target="_blank"`],
    ['href="https://gitee.com/dengxiwang/gotab-personal"', `href="${temporaryPageUrl}"`],
    ['href="https://github.com/dengxiwang/gotab-personal"', `href="${temporaryPageUrl}"`],
    ['href="https://hub.docker.com/r/doxwant/gotab"', `href="${temporaryPageUrl}"`]
  ]);
}

replaceIn('api.html', [
  ['<p><a href="https://gaccode.apifox.cn" target="_blank" rel="noreferrer">https://gaccode.apifox.cn</a></p>', '<p>主地址：<a href="https://gaccode.apifox.cn" target="_blank" rel="noreferrer">https://gaccode.apifox.cn</a></p><p>备用地址：<a href="https://fcai.me/newapi" target="_blank" rel="noreferrer">https://fcai.me/newapi</a></p>']
]);

const announcementCopy = '国内免翻使用 ChatGPT、Gemini、Grok 等等，解锁世界顶级 AI，四合一聚合平台。';
for (const file of fs.readdirSync('.').filter(name => name.endsWith('.html'))) {
  replaceIn(file, [
    ['href="index1.html" target="_blank" rel="noopener noreferrer" data-v-e2a2929c', 'href="https://fcai.me/ren" target="_blank" rel="noopener noreferrer" data-v-e2a2929c'],
    ['<span class="announcement-bar__title" data-v-e2a2929c>ChatShare 对话导航器</span><span class="announcement-bar__desc" data-v-e2a2929c>ChatShare.biz、ChatGPT 长对话搜索与大纲导航</span>', `<span class="announcement-bar__title" data-v-e2a2929c>${announcementCopy}</span><span class="announcement-bar__desc" data-v-e2a2929c></span>`]
  ]);
}

replaceIn('index.html', [
  ['href="https://chrome.google.com/webstore/detail/ejfgfgcohkaaeidbadafckjbckpecgdc"', 'href="https://fcai.me/page1"'],
  ['href="https://microsoftedge.microsoft.com/addons/detail/nlmjdjpeeilgkfhmkkppnbpagdbdgpfe"', 'href="https://fcai.me/page2"'],
  ['href="https://addons.mozilla.org/zh-CN/firefox/addon/gotab%E6%96%B0%E6%A0%87%E7%AD%BE%E9%A1%B5-%E6%9E%81%E8%87%B4%E4%B8%AA%E6%80%A7%E5%8C%96%E6%B5%8F%E8%A7%88%E5%99%A8%E8%B5%B7%E5%A7%8B%E9%A1%B5/"', 'href="https://fcai.me/page3"'],
  ['href="https://www.crxsoso.com/webstore/detail/ejfgfgcohkaaeidbadafckjbckpecgdc"', 'href="https://fcai.me/page4"']
]);

replaceIn('privacy.html', [['dengxiwang@aliyun.com', 'chatshare@126.com']]);

const nodeSummary = '解决 ChatShare 用户在部分节点、子地址下使用时出现的卡顿问题，自动检测节点在线状态和响应速度并选择较优节点。';
for (const file of fs.readdirSync('.').filter(name => name.endsWith('.html'))) {
  replaceIn(file, [
    ['Go SSO 统一账号中心', 'ChatShare 节点优化'],
    ['Go SSO 单点登录与统一账号中心', 'ChatShare 节点优化'],
    ['Go SSO 单点登录', 'ChatShare 节点优化'],
    ['OIDC 单点登录与统一账号管理，支持登录设备管理、跨应用退出和私有化部署。', nodeSummary]
  ]);
}

// Final product naming and official QQ group number.
for (const file of fs.readdirSync('.').filter(name => name.endsWith('.html'))) {
  replaceIn(file, [
    ['API接口', 'GAC API 接口服务'],
    ['727809499', '868778705']
  ]);
}

replaceIn('aboutUs.html', [
  ['<strong>官方 QQ 群</strong>：<a href="https://fcai.me/qqqun" target="_blank" rel="noreferrer">点击加入</a>', '<strong>官方 QQ 群</strong>：<a href="https://fcai.me/qqqun" target="_blank" rel="noreferrer">868778705（点击加入）</a>']
]);

let detail = fs.readFileSync('go-sso.html', 'utf8');
const articleStart = detail.indexOf('<div><h1 id="go-sso-统一账号中心"');
const articleEnd = detail.indexOf('</div></div></main>', articleStart);
if (articleStart !== -1 && articleEnd !== -1) {
  const article = `<div><h1 id="chatshare-节点优化" tabindex="-1">ChatShare 节点优化 <a class="header-anchor" href="#chatshare-节点优化" aria-label="Permalink to “ChatShare 节点优化”">​</a></h1><p>解决<strong>ChatShare 用户部分节点、子地址下使用出现卡顿的问题</strong>，由 ChatShare 原版 caicats 团队制作。同时内置官方激活码渠道，方便使用插件的小伙伴后期购买激活码、续费订阅。</p><p><a href="https://fcai.me/jiance" target="_blank" rel="noreferrer">立即使用 ChatShare 节点优化</a></p><h2 id="主要功能" tabindex="-1">主要功能 <a class="header-anchor" href="#主要功能" aria-label="Permalink to “主要功能”">​</a></h2><ol><li>自动检测多个 ChatShare 节点的<strong>在线状态和响应速度</strong>。</li><li>自动选择当前可用且响应速度较快的最佳节点。</li><li>点击任意节点即可快速切换。</li><li>支持在网页右侧显示可折叠面板。</li><li>支持<strong>防失联导航页、ChatShare 官方论坛</strong>。</li><li>支持 ChatShare.biz 相关子域名。</li></ol><h2 id="隐私说明" tabindex="-1">隐私说明 <a class="header-anchor" href="#隐私说明" aria-label="Permalink to “隐私说明”">​</a></h2><p><strong>插件不会读取、保存或上传用户的聊天内容。</strong></p><p>更多 ChatShare 激活码订阅和 ChatShare 相关问题，可以发送邮件至 <a href="mailto:chatshare@126.com">chatshare@126.com</a>，或前往 <a href="https://fcai.me/chatshare" target="_blank" rel="noreferrer">fcai.me/chatshare</a> 反馈。</p><p>使用地址：<a href="https://fcai.me/jiance" target="_blank" rel="noreferrer">https://fcai.me/jiance</a></p></div>`;
  detail = detail.slice(0, articleStart) + article + detail.slice(articleEnd);
}
detail = detail
  .split('Go SSO 是支持私有化部署的单点登录与 OIDC 统一身份认证中心，为多个应用提供统一账号、个人资料、登录设备管理和跨应用退出，支持授权码与 PKCE 接入。').join(nodeSummary)
  .split('Go SSO 单点登录 | OIDC 统一身份认证与账号中心').join('ChatShare 节点优化 | 自动检测并切换较优节点');
fs.writeFileSync('go-sso.html', detail);

replaceIn('apps.html', [
  ['<h2 id="go-sso-统一账号中心" tabindex="-1">ChatShare 节点优化 <a class="header-anchor" href="#go-sso-统一账号中心" aria-label="Permalink to “ChatShare 节点优化”">​</a></h2><p>CHATSHARE 的统一账号与 OIDC 认证中心，一处管理账号资料、邮箱、密码与登录设备，在已接入的应用之间使用同一个账号登录。支持单点登录、跨应用退出、应用管理与私有化部署，前后端可打包为一个独立程序运行。</p><ul><li>账号中心：<a href="login.html" target="_blank" rel="noreferrer">sso.gotab.cn</a></li></ul>', '<h2 id="chatshare-节点优化" tabindex="-1">ChatShare 节点优化 <a class="header-anchor" href="#chatshare-节点优化" aria-label="Permalink to “ChatShare 节点优化”">​</a></h2><p>解决 ChatShare 用户在部分节点、子地址下使用时出现的卡顿问题，自动检测多个节点的在线状态和响应速度，并选择当前可用且响应较快的节点。支持快速切换节点、网页右侧折叠面板、防失联导航页、官方论坛及 ChatShare.biz 相关子域名。</p><ul><li>使用地址：<a href="https://fcai.me/jiance" target="_blank" rel="noreferrer">fcai.me/jiance</a></li><li><a href="go-sso.html">查看完整功能与隐私说明</a></li></ul>'],
  ['Go SSO单点登录', 'ChatShare节点优化']
]);

// Final post-processing after all page rewrites and renamed routes.
let finalHomepage = fs.readFileSync('index.html', 'utf8');
const filingStart = finalHomepage.lastIndexOf('<p class="copyright"');
const filingMarker = '豫ICP备2023009053号-6';
if (filingStart !== -1 && finalHomepage.indexOf(filingMarker, filingStart) !== -1) {
  const filingEnd = finalHomepage.indexOf('</p>', filingStart);
  if (filingEnd !== -1) finalHomepage = finalHomepage.slice(0, filingStart) + finalHomepage.slice(filingEnd + 4);
}
fs.writeFileSync('index.html', finalHomepage);

let finalNavigator = fs.readFileSync('ChatShare-Conversation-Navigator.html', 'utf8');
const navigatorPublicUrl = 'https://warmo2023.github.io/chatshare-tab/ChatShare-Conversation-Navigator.html';
finalNavigator = finalNavigator
  .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${navigatorPublicUrl}">`)
  .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${navigatorPublicUrl}">`);
fs.writeFileSync('ChatShare-Conversation-Navigator.html', finalNavigator);

// Replace the former Go Nav entry with the ChatShare API service while
// preserving the original cards, routes and VitePress page structure.
const apiSummary = '可以接入热门的 Claude Code、CodeX、OpenClaw、Workbudy、OpenCode 等工具使用。聊天丝滑，体验感加倍，生产力的不二之选。每一次对话都有消耗记录可查，花的明白，买的放心。';

replaceIn('index.html', [
  ['Go Nav 轻量网址导航', 'API接口'],
  ['Go Nav 轻量网址导航图标', 'API接口图标'],
  ['个人与团队网址导航，支持分类搜索、可视化配置、静态托管和 Docker 私有化部署。', apiSummary],
  ['src="static/picture/gotab.svg" alt="API接口图标"', 'src="static/picture/api-code.png" alt="API接口图标"']
]);

replaceIn('apps.html', [
  ['Go Nav 网址导航', 'API接口'],
  ['Go Nav 轻量网址导航', 'API接口'],
  ['个人与团队网址导航，支持分类搜索、可视化配置、静态托管和 Docker 私有化部署。', apiSummary],
  ['<h2 id="go-nav-轻量网址导航" tabindex="-1">API接口 <a class="header-anchor" href="#go-nav-轻量网址导航" aria-label="Permalink to “API接口”">​</a></h2><p>Go Nav 是面向个人与团队的网址导航站，支持分类管理、站内搜索、图片上传与备份还原。可选择 HTML、Server 或 Static 模式，用于静态网站托管、保留后台管理的服务端部署或 Docker 私有化部署，适合个人收藏入口与团队常用系统导航。</p><ul><li>在线使用：<a href="index6.html" target="_blank" rel="noreferrer">nav.gotab.cn</a></li><li>项目地址：<a href="https://gitee.com/dengxiwang/go-nav" target="_blank" rel="noreferrer">Gitee</a> / <a href="https://github.com/dengxiwang/go-nav" target="_blank" rel="noreferrer">GitHub</a></li></ul>', '<h2 id="api接口" tabindex="-1">API接口 <a class="header-anchor" href="#api接口" aria-label="Permalink to “API接口”">​</a></h2><p>' + apiSummary + '</p><ul><li><a href="api.html">查看 API 完整介绍与使用教程</a></li></ul>']
]);

let apiPage = fs.readFileSync('api.html', 'utf8');
const apiContainer = apiPage.indexOf('class="vp-doc _changelog_go-nav');
const apiArticleStart = apiPage.indexOf('<div><h1 id="', apiContainer);
const apiArticleEnd = apiPage.indexOf('</div></div></main>', apiArticleStart);
if (apiArticleStart !== -1 && apiArticleEnd !== -1) {
  const apiArticle = `<div><h1 id="api接口" tabindex="-1">API接口 <a class="header-anchor" href="#api接口" aria-label="Permalink to “API接口”">​</a></h1><p>${apiSummary}</p><h2 id="什么是api" tabindex="-1">什么是 API？ <a class="header-anchor" href="#什么是api" aria-label="Permalink to “什么是 API”">​</a></h2><p>API 通过我们的后台对接 OpenAI、Gemini、Claude 等 AI 大模型，模型可靠稳定，享受丝滑体验。我们还可以通过令牌随时切换 KEY 分组为不同质量的路线。</p><p>我们不做超低价逆向 GPT 的 API，我们崇尚速度优先的理念。我们的 API 完全公开每次请求的速度，尽最大努力保证用户的使用体验。</p><h2 id="支持的应用" tabindex="-1">支持的应用 <a class="header-anchor" href="#支持的应用" aria-label="Permalink to “支持的应用”">​</a></h2><p>支持所有可以绑定 API Key + Base URL 的网站、应用和类库，包括 uTools GPT 好友插件。同时，模型可以接入热门的 Claude Code、CodeX、OpenClaw、Workbudy、OpenCode 等工具使用。</p><p>聊天丝滑，体验感加倍，生产力的不二之选。每一次对话都有消耗记录可查，花的明白，买的放心。</p><h2 id="完整教程" tabindex="-1">API 完整教程和详细介绍 <a class="header-anchor" href="#完整教程" aria-label="Permalink to “API 完整教程和详细介绍”">​</a></h2><p>主地址：<a href="https://gaccode.apifox.cn" target="_blank" rel="noreferrer">https://gaccode.apifox.cn</a></p><p>备用地址：<a href="https://fcai.me/newapi" target="_blank" rel="noreferrer">https://fcai.me/newapi</a></p></div>`;
  apiPage = apiPage.slice(0, apiArticleStart) + apiArticle + apiPage.slice(apiArticleEnd + 6);
}
apiPage = apiPage
  .split('Go Nav 轻量网址导航').join('API接口')
  .split('Go Nav 网址导航').join('API接口')
  .split('Go Nav').join('API接口')
  .split('API接口 | 个人导航站、静态导航与 Docker 部署').join('API接口 | OpenAI、Gemini、Claude 大模型接入')
  .split('API接口 是开源的个人与团队网址导航站，支持分类管理、站内搜索和可视化配置，提供 HTML、Server、Static 三种模式，可纯静态托管或通过 Docker 私有化部署。').join(apiSummary)
  .split('https://nav.gotab.cn/#application').join('https://gaccode.apifox.cn/#application')
  .split('https://nav.gotab.cn/').join('https://gaccode.apifox.cn/');
fs.writeFileSync('api.html', apiPage);

for (const file of fs.readdirSync('.').filter(name => name.endsWith('.html'))) {
  replaceIn(file, [
    ['Go Nav 轻量网址导航', 'API接口'],
    ['Go Nav 网址导航', 'API接口'],
    ['轻量网址导航站', 'API接口'],
    ['个人网址导航', 'API接口']
    ,['https://nav.gotab.cn/#application', 'https://gaccode.apifox.cn/#application']
    ,['"url":"https://nav.gotab.cn/"', '"url":"https://gaccode.apifox.cn/"']
    ,['"image":"https://www.gotab.cn/icons/apps/gotab.svg","applicationCategory":"ProductivityApplication","operatingSystem":"Web"},{"@type":"ListItem","position":3', '"image":"https://www.gotab.cn/static/picture/api-code.png","applicationCategory":"ProductivityApplication","operatingSystem":"Web"},{"@type":"ListItem","position":3']
  ]);
}

replaceIn('go-sso.html', [
  ['ChatShare 节点优化 | OIDC 统一身份认证与账号中心', 'ChatShare 节点优化 | 自动检测并切换较优节点'],
  ['Go SSO,单点登录,SSO,OIDC,统一身份认证,统一账号中心,身份认证私有化部署', 'ChatShare节点优化,ChatShare节点检测,ChatShare线路切换,ChatShare.biz,浏览器插件'],
  ['© 2024 至今 CHATSHARE 版权所有', '© 2023 至今 CHATSHARE · caicats团队']
]);

const navigatorSummary = '为 ChatShare.biz、ChatGPT 网页版长对话提供大纲导航、全文搜索、书签、章节定位与阅读进度，帮助你快速跳转和管理重要内容。';
for (const file of fs.readdirSync('.').filter(name => name.endsWith('.html'))) {
  replaceIn(file, [
    ['批量解析助手', 'ChatShare 对话导航器'],
    ['抖音视频解析与批量下载，支持视频、图文、音频和公开音乐歌单，可打包为 ZIP。', navigatorSummary],
    ['抖音视频解析与批量下载', 'ChatShare.biz、ChatGPT 长对话搜索与大纲导航'],
    ['https://www.rainyun.com/gotab_', 'https://fcai.me/ren'],
    ['雨云服务器 - 高性价比云服务器', '🔥ChatShare激活码-购买续费'],
    ['高性价比云服务器', 'ChatShare官方激活码购买与续费'],
    ['雨云服务器', '🔥ChatShare激活码-购买续费']
  ]);
}

let navigatorPage = fs.readFileSync('ChatShare-Conversation-Navigator.html', 'utf8');
const navigatorContainer = navigatorPage.indexOf('class="vp-doc _changelog_batch-parser');
const actualNavigatorStart = navigatorPage.indexOf('<div><h1 id="', navigatorContainer);
const navigatorEnd = navigatorPage.indexOf('</div></div></main>', actualNavigatorStart);
if (actualNavigatorStart !== -1 && navigatorEnd !== -1) {
  const article = `<div><h1 id="chatshare-对话导航器" tabindex="-1">ChatShare 对话导航器 <a class="header-anchor" href="#chatshare-对话导航器" aria-label="Permalink to “ChatShare 对话导航器”">​</a></h1><p><strong>ChatShare.biz 官方插件，由 caicats 官方团队制作</strong>，主要用于对话搜索和导航。它适用于 ChatShare.biz 和 ChatGPT，为网页版长对话提供大纲导航、全文搜索、书签、章节定位与阅读进度，帮助你快速跳转和管理重要内容。</p><p>有问题请反馈至官方邮箱 <a href="mailto:chatshare@126.com">chatshare@126.com</a>。需要 ChatShare 激活码，请访问 <a href="https://fcai.me/chatshare" target="_blank" rel="noreferrer">fcai.me/chatshare</a> 或 <a href="https://chatshare.ren" target="_blank" rel="noreferrer">chatshare.ren</a>。</p><h2 id="对话地图" tabindex="-1">把超长对话变成一张清晰的“对话地图” <a class="header-anchor" href="#对话地图" aria-label="Permalink to “把超长对话变成一张清晰的对话地图”">​</a></h2><p>当一段 ChatShare.biz 或 ChatGPT 对话越来越长，真正困难的往往不是继续提问，而是重新找到几分钟前、几小时前，甚至几天前出现过的某个结论。</p><p>ChatShare.biz、ChatGPT Conversation Navigator（ChatShare.biz、ChatGPT 对话导航器）会在页面右侧生成一块轻量导航面板，自动提取问题、回答标题与语义段落，让你可以像浏览文档目录一样浏览整段对话。它尤其适合深度研究、编程排错、长文写作、方案讨论和学习笔记等需要频繁回看的场景。</p><h2 id="主要功能" tabindex="-1">主要功能 <a class="header-anchor" href="#主要功能" aria-label="Permalink to “主要功能”">​</a></h2><ul><li><strong>自动生成对话大纲</strong>：识别用户问题、普通回答、H1/H2/H3 标题以及常见语义段落。</li><li><strong>保留问题原文</strong>：问题标题直接采用你的原始提问，不使用 AI 改写。</li><li><strong>层级折叠</strong>：问题、标题和语义段落按层级组织，可单独折叠，也可一键全部折叠或展开。</li><li><strong>全文检索</strong>：在大纲中搜索整段对话，并通过上一个/下一个按钮在结果间跳转。</li><li><strong>书签与备注</strong>：收藏重要问题或段落，为书签添加备注，并在书签页直接编辑或删除。</li><li><strong>手动章节</strong>：可从任意问题开始新章节，适合把一段长对话整理为多个主题。</li><li><strong>快速导航</strong>：点击大纲条目即可定位原文；支持上一个/下一个问题以及前进/后退历史。</li><li><strong>阅读位置跟踪</strong>：面板会自动高亮当前正在阅读的段落，并显示整体阅读进度。</li><li><strong>可拖动、可调整大小</strong>：桌面端可移动面板位置并调整宽度；窄屏会自动切换为底部布局。</li><li><strong>中英双语与明暗主题</strong>：支持中文、English，以及自动、浅色、深色主题。</li><li><strong>键盘快捷键</strong>：默认使用 Ctrl + Shift + O 展开或收起面板，也可以在设置中重新录入。</li><li><strong>适配动态页面</strong>：支持 ChatGPT 单页路由切换、流式生成和对话内容动态更新。</li></ul><h2 id="安装地址" tabindex="-1">浏览器插件安装地址 <a class="header-anchor" href="#安装地址" aria-label="Permalink to “浏览器插件安装地址”">​</a></h2><ul><li>Edge：<a href="https://microsoftedge.microsoft.com/addons/detail/chatshare/mflbbmjleolmplhmplmcnmlmkkddjadk" target="_blank" rel="noreferrer">Microsoft Edge 加载项</a></li><li>Firefox：<a href="https://addons.mozilla.org/zh-CN/firefox/addon/chatshare-chatgpt-%E5%AF%B9%E8%AF%9D%E5%AF%BC%E8%88%AA%E5%99%A8/" target="_blank" rel="noreferrer">Firefox 附加组件</a></li><li>Chrome：<a href="https://www.crxsoso.com/webstore/detail/njgofpkffhcmlokojpaiafaploomjlcd" target="_blank" rel="noreferrer">Chrome 插件安装地址</a></li></ul></div>`;
  // `article` already contains its own closing div, so skip the old article's
  // closing div and retain only the page wrapper closing markup.
  navigatorPage = navigatorPage.slice(0, actualNavigatorStart) + article + navigatorPage.slice(navigatorEnd + 6);
}
navigatorPage = navigatorPage
  .split('ChatShare 对话导航器使用指南｜ChatShare.biz、ChatGPT 长对话搜索与大纲导航').join('ChatShare 对话导航器｜ChatShare.biz、ChatGPT 长对话搜索与大纲导航')
  .split('了解如何用 ChatShare 对话导航器处理抖音等平台的公开分享链接，选择视频、音频或图集原图并打包为 ZIP。指南也介绍公开音乐歌单下载、额度计算与常见问题。').join(navigatorSummary)
  .split('了解如何用ChatShare 对话导航器处理抖音等平台的公开分享链接，选择视频、音频或图集原图并打包为 ZIP。指南也介绍公开音乐歌单下载、额度计算与常见问题。').join(navigatorSummary)
  .split('ChatShare 对话导航器,抖音视频解析,视频批量下载,图集原图下载,Live Photo下载,音乐歌单批量下载,go-parse').join('ChatShare 对话导航器,ChatShare.biz,ChatGPT 对话导航,全文搜索,对话大纲,书签,章节定位,阅读进度')
  .split('© 2024 至今 CHATSHARE 版权所有').join('© 2023 至今 CHATSHARE · caicats团队');
fs.writeFileSync('ChatShare-Conversation-Navigator.html', navigatorPage);

replaceIn('apps.html', [
  ['CHATSHARE应用,CHATSHARE新标签页,Go Nav网址导航,ChatShare 对话导航器,抖音视频解析,音乐歌单批量下载,标准规范查新,ChatShare节点优化,Halo博客主题,CORS跨域插件,私有化部署', 'CHATSHARE应用,CHATSHARE新标签页,ChatShare 对话导航器,ChatShare.biz,ChatGPT 对话导航,全文搜索,对话大纲,书签,章节定位,ChatShare节点优化'],
  ['<h2 id="ChatShare 对话导航器" tabindex="-1">ChatShare 对话导航器 <a class="header-anchor" href="#ChatShare 对话导航器" aria-label="Permalink to “ChatShare 对话导航器”">​</a></h2><p>登录 CHATSHARE 后，可批量解析抖音、快手和小红书等平台的公开分享链接，下载视频、音频或图文。多条作品可打包为 ZIP，也支持下载公开音乐歌单。</p><ul><li>在线使用：<a href="index1.html" target="_blank" rel="noreferrer">parse.gotab.cn</a></li><li><a href="ChatShare-Conversation-Navigator.html">ChatShare 对话导航器使用指南</a></li></ul>', '<h2 id="chatshare-对话导航器" tabindex="-1">ChatShare 对话导航器 <a class="header-anchor" href="#chatshare-对话导航器" aria-label="Permalink to “ChatShare 对话导航器”">​</a></h2><p>为 ChatShare.biz、ChatGPT 网页版长对话提供大纲导航、全文搜索、书签、章节定位与阅读进度，帮助你快速跳转和管理重要内容。由 caicats 官方团队制作。</p><ul><li><a href="ChatShare-Conversation-Navigator.html">查看完整功能及浏览器安装地址</a></li></ul>']
]);
