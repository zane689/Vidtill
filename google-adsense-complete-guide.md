# Vidtill 接入 Google AdSense 完整指南

> **从注册账号到上线收款，一份文档走完全流程。**
> 适用项目：`/Users/mikey/CnTrae/FrameSnap2` → https://vidtill.com
> 编写日期：2026-12-18
> 本文合并了此前的 `adsense-registration-guide.md`（注册教程）与 `adsense-integration-guide.md`（接入手册），**以本文为准**；原两份保留备查。
> 政策依据为 2026-12-18 核对的 Google 官方帮助中心，文末附全部官方链接。
> 状态：**本指南是操作说明，当前未执行任何代码改动**——因为还没有发布商 ID。

---

## 0. 先读这一节：三个必须先搞清的问题

### 0.1 两道门槛，别混为一谈

| 门槛 | 意味着什么 | 对应本文 |
|---|---|---|
| 站点审核通过 | 网站可以展示广告了 | 第 5、6 节 |
| 账号启用收款 | 你能真正拿到钱 | 第 6.4、7 节 |

拿到发布商 ID（`ca-pub-...`）**不等于**通过审核；通过审核**不等于**能收款。这是三件事。

### 0.2 一个不可逆的决定：收款国家/地区

官方原话："You won't be able to change your country/territory later in AdSense."

必须选**你实际居住、且能收到 PIN 实体信**的国家/地区，不能为了"面向美国用户"就选美国。选错会导致 PIN 收不到、款到不了账、账号无法更正。详见第 2.2 节。

### 0.3 一个必须二选一的技术决策：Cookie 同意方案

注册流程里 Google 会让你选 CMP（同意管理平台），而本站代码实现里也要做同意横幅。**这两处必须指向同一套方案，不能各做一套**：

| | 路线 A：Google CMP（推荐，最省事） | 路线 B：自建横幅 + Consent Mode v2 |
|---|---|---|
| 后台 CMP 选择 | 选 **Google's CMP**，三按钮配置 | 选第三方 CMP / 不选 Google CMP |
| 代码工作 | 无需自己写横幅，Google 自动注入消息和同意信号 | 按第 12 节自建 `CookieConsent.tsx` + 手动 Consent Mode 脚本 |
| 自定义程度 | 低（用 Google 默认样式，可在后台改） | 高（完全自定义 UI 和文案） |
| 适合 | 想最快上线、不想维护横幅代码 | 想匹配站点视觉、精细控制文案 |

**下文第 5.4 节讲后台选择，第 12 节讲代码落地，两处都按你选的路线走。**

### 0.4 一个此前的说法需要纠正

之前提过"`index.html` 和 `prerender.mjs` 两套模板都要放广告脚本"。核对代码后，实际情况更简单：

- `scripts/prerender.mjs:506` 读取 `dist/index.html` 作为**唯一模板**；
- `renderPage()` 只是在这个模板上替换 title / meta / canonical / hreflang / JSON-LD，**不会删除 `<head>` 里已有的其他脚本**；
- 因此：**广告脚本只需要在 `index.html` 的 `<head>` 放一次**，`npm run build` 后所有预渲染页（首页、博客、8 篇文章、`/about`、`/privacy`、`/video-to-images`、`404`）都会自动带上。

**不需要改 `prerender.mjs`。** 那里也放一份会导致脚本重复、广告重复请求。

---

## 1. 全景流程图

```
① 资格自检 + 备材料（收款国家想清楚）
        ↓
② 注册 AdSense 账号 → 拿发布商 ID (ca-pub-xxxxxxxxxxxxxxxx)
        ↓
③ 部署 ads.txt 到 public/ → 构建上线
        ↓
④ 在 index.html 放广告脚本（一次，全站预渲染页继承）
        ↓
⑤ 关联网站 → 验证所有权 → 请求审核 → 选 CMP（路线 A/B）
        ↓
⑥ 审核期：补隐私政策（10 语言）+ 实现 Cookie 同意 + 2026 身份验证
        ↓
⑦ 通过后开自动广告 → 收 PIN → 满门槛收款
        ↓
⑧ 逐项验证 → 交付
```

---

# 第一部分：注册与审核（账号侧）

## 2. 注册资格自检（对照 Vidtill 逐条过）

Google 官方硬性资格只有三条，但审核时会看更多。先逐项确认：

| 官方要求 | Vidtill 现状 | 结论 |
|---|---|---|
| 年满 18 周岁 | 取决于注册人 | ⚠️ 用你自己满 18 岁的 Google 账号注册 |
| 自己原创的优质内容 | 8 篇英文原创长文 + 工具页 + 落地页 | ✅ 已达标（这轮补文就是为了过这关） |
| 能访问网站的 HTML 源代码 | Cloudflare Pages + 本地仓库，完全可控 | ✅ 达标 |
| 内容符合计划政策 | 工具站 + 教程，无成人/赌博/盗版内容 | ✅ 达标 |
| 网站已正式上线、非"建设中" | vidtill.com 已上线运行 | ✅ 达标 |
| 有完整句子和段落，不只是标题 | 文章页正文 4000+ 字符 | ✅ 达标 |
| 验证代码放在有正常流量的页面 | 有自然搜索流量 | ✅ 达标 |
| 主要语言是 AdSense 支持的语言 | 英文为主（英语在支持列表内） | ✅ 达标 |
| 导航清晰、无大量死链/弹窗/登录墙 | 有页脚导航、无登录墙 | ✅ 达标 |
| `robots.txt` 未屏蔽 AdSense 爬虫 | `User-agent: * / Allow: /`，无 Mediapartners 屏蔽 | ✅ 无需改动 |

**结论：Vidtill 的内容侧已经具备申请条件。** 剩下主要是账号资料、验证方式和 2026 年新增的身份验证。

> 补充：Google 明确会审核**整个网站**，不只是你放代码的那个 URL。所以博客里任何一篇质量差的旧文都可能拖后腿——好在这 8 篇都是这轮新写的。

---

## 3. 第①步：注册前准备

### 3.1 必备材料（一次性备齐，避免中途卡住）

- [ ] **一个满 18 岁的 Google 账号**（建议用平时管理网站的主账号；注册后账号不能转让）
- [ ] **网站 URL**：`https://vidtill.com`
- [ ] **能接听电话的手机号**：Google 用电话验证信息真实性
- [ ] **可收信的邮寄地址**：Google 会寄 PIN 码实体信到这里，**必须与后面填的付款地址一致**
- [ ] **政府签发的带照片证件**：护照 / 身份证 / 驾照（2026 年 6 月起可能要求，见 6.4）
- [ ] **收款银行账户信息**：开户名、账号、银行地址（开户名必须与 AdSense 收款人姓名**完全一致**）

### 3.2 收款国家/地区：唯一不可后悔的选项

**规则**：必须选**你实际居住、且能收到 PIN 实体信**的地方，不能按流量来源选。

- 选错后果：PIN 收不到、付款到不了账、账号无法更正，只能重开（但一人一号政策又不允许）。
- 开户名、邮寄地址、证件签发地三者要能互相对应，身份验证会交叉核对。
- 如果你在多个地区有合法居住和收款条件，按**本人真实情况**选。
- 税务表格（W-9 / W-8BEN 等）按你选的国家填写。本文不构成税务建议，有疑问咨询当地税务专业人士。

**行动**：填这一栏前先停下来确认一遍，点下一步前再核对一遍。

---

## 4. 第②步：创建账号，拿发布商 ID

1. 打开 <https://adsense.google.com/start/>，点 **Get started**（开始使用）。
2. 用你的 Google 账号登录。
3. **网址栏填 `https://vidtill.com`**。
   - 以后还想加别的站点，这栏可留空选 "I don't have a site yet"，之后在 Sites 页再加。
   - 本项目直接填。
4. 是否接收自定义帮助和效果建议 → **建议选 Yes**（可随时改）。
5. **选择收款国家/地区** → 按 3.2 节的规则，确认后提交。
6. 阅读并接受《AdSense 条款及条件》。
7. 点 **Start using AdSense**，进入账号后台。

此时拿到发布商 ID，形如：

```
ca-pub-1234567890123456
```

存进密码管理器，后文所有 `ca-pub-XXXXXXXXXXXXXXXX` 占位符都替换成它。

**注意**：现在账号状态多半是"待完成设置"，部分功能灰色不可用，属正常。拿到 ID ≠ 通过审核。

---

## 5. 第③步：ads.txt、广告脚本、关联与验证

这一步把"部署准备"和"后台验证"串起来，顺序不能乱。

### 5.1 先做 ads.txt

在 `public/ads.txt` 新建文件，内容如下（把中间 ID 换成你的数字部分，**不要带 `ca-pub-` 前缀**）：

```
google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0
```

| 字段 | 值 | 含义 |
|---|---|---|
| 1 | `google.com` | 广告系统域名，固定 |
| 2 | `pub-1234...` | 发布商 ID，去掉 `ca-pub-` 换成 `pub-` |
| 3 | `DIRECT` | 直接授权，固定 |
| 4 | `f08c47fec0942fa0` | Google 的 canonical ID，**固定值，别改** |

本项目部署在 Cloudflare Pages（`public/_headers` 是证据），`public/` 下文件会原样复制到站点根目录，访问 `https://vidtill.com/ads.txt` 即可拿到。`_headers` 里的全局安全头不影响它，无需额外配置。

本地验证：

```bash
cd /Users/mikey/CnTrae/FrameSnap2
npm run build
cat dist/ads.txt        # 应看到刚才那一行
```

> ads.txt 不是所有权验证的必需方法，但**是广告投放的必需文件**。无论第 5.3 节选哪种验证方法，它都要部署。

### 5.2 在 index.html 放广告脚本

在 `<head>` 内、`</head>` 之前（`index.html:265` 附近，`</style>` 之后）加入：

```html
    <!-- Google AdSense — auto ads (content pages only; /app excluded) -->
    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1234567890123456"
            crossorigin="anonymous"></script>
```

要点：

- `async` 必须保留，避免阻塞首屏。
- `crossorigin="anonymous"` 必须保留。这是 Google 官方脚本的标准写法；本站内容页已去掉 COEP，不会像以前那样被拦截。
- **只放这一段**，不要在 `prerender.mjs` 里重复放。
- 广告形式先用**自动广告（Auto ads）**：一段脚本覆盖全站，前期最省事。手动广告单元（`<ins class="adsbygoogle">`）要改 React 组件，等自动广告跑稳再做。

**为什么不放在 `/app`**：`/app` 带 `COEP: require-corp`，Google 官方明确说明广告发布商标签不支持 COEP 页面，广告 iframe 会被浏览器挡掉。脚本放在全局 `index.html` 里，`/app` 也会带上它，但技术上无害（广告不显示），只是产生无意义请求。

- **方案一（推荐，零改动）**：接受 `/app` 也加载脚本但不展示广告。Google 不会因此对用户账号不利。
- **方案二（需改代码）**：在 `scripts/prerender.mjs` 的 `renderPage()` 里针对 `/app` 路由移除该 `<script>`（正则匹配 `adsbygoogle.js` 并删掉）。首页 CTA 进入 `/app` 是整页跳转、会重新请求 HTML，所以 SPA 阶段不用处理。本指南不展开。

构建后验证脚本已全站继承：

```bash
grep -l "adsbygoogle" dist/index.html dist/blog/index.html dist/blog/how-to-convert-video-to-gif/index.html dist/about/index.html
grep -o "adsbygoogle.js" dist/blog/index.html | wc -l   # 期望 1
```

### 5.3 关联网站并验证所有权

在 AdSense 首页 **"Connect your site to AdSense"** 卡片点 **Let's go**。
（没看到就去 **Sites → + New site**，填 `https://vidtill.com` → Save，状态变 "Requires review"。）

**三种验证方法选一**：

| 方法 | 做法 | 适合 Vidtill 吗 |
|---|---|---|
| **AdSense code snippet** | 把一段 `<script>` 贴进页面 `<head>` | ✅ **推荐**：就是 5.2 放的那段，一步到位 |
| **ads.txt snippet** | 在 `public/ads.txt` 加一行 | ✅ 可行，5.1 已部署 |
| **Meta tag** | 在 `<head>` 加一个 `<meta>` | 可行，但既然放了广告脚本就没必要 |

**推荐用第一种**：验证和"准备投放"合并成一步，不用回头再改。

部署并点 Verify：

1. 本地改好 → `npm run build` → 部署到 Cloudflare Pages。
2. 线上确认：`curl -s https://vidtill.com/ | grep -o 'ca-pub-[0-9]*'`，能看到你的 ID 即可。
3. 回后台勾选"已完成"，点 **Verify**。

验证判断依据：Google 爬虫 `Mediapartners-Google` 和 `Google-Display-Ads-Bot` 能抓到这段代码。Vidtill 的 `robots.txt` 已放行，无需改动。验证失败排查见 8.2。

### 5.4 请求审核 + 选 CMP

验证通过后点 **Request review**（请求审核）。这一步才真正把网站送进审核队列。

紧接着选 **CMP（同意管理平台）**——回到 0.3 节的二选一：

- **路线 A**：选 **Google's CMP** → Google 自动为站点生成"欧洲法规消息"，选**三按钮**配置（`Consent` / `Manage options` / `Do not consent`）。三按钮里的"不同意"能降低 Consent Mode v2 的合规风险。
- **路线 B**：选**第三方 CMP** → 需自备符合认证的横幅，按第 12 节自建。

**别同时做两套**。选 Google CMP 就不用写 `CookieConsent.tsx`；选自建就不要在后台启用 Google CMP 消息。

> 站点有法/德/西/意/葡等欧洲语言流量，GDPR 是硬要求。路线 A 胜在省事，路线 B 胜在可控。

---

## 6. 第④步：审核期间（等 3 天 ~ 4 周）

官方说法："usually takes a few days, but in some cases it can take 2-4 weeks."

### 6.1 Google 在做什么

- 抓取并审核**整个网站**（所有页面，不只是首页）
- 检查内容原创度、充足度、计划政策合规
- 检查导航、页面质量、流量来源
- 审核付款信息是否准确

### 6.2 并行可做的事（别浪费等待时间）

- [ ] 按第 11 节**反向补回隐私政策的广告披露**（10 语言）——审核时看到政策与广告不一致会扣分
- [ ] 按第 12 节实现选定的 Cookie 同意方案
- [ ] 检查 8 篇文章的内链是否都指向真实页面（死链会触发"导航问题"拒绝）
- [ ] 用 <https://search.google.com/search-console> 确认 sitemap 已提交、页面被索引

### 6.3 一个高频坑：代码放错页面

官方特别提示：代码要放在**有正常访问量、有实际内容**的页面上。只放一个空白测试页 → 不通过。Vidtill 把代码放在 `index.html` 模板里，所有页面都有，不存在这问题。

### 6.4 2026 新增的身份验证（重点）

> 官方原文："自 2026 年 6 月起，您可能需要先验证自己的身份，然后您的账号才能开始展示广告并接收来自 Google AdSense 的付款。"

这是今年最大的政策变化，**门槛已降到 $0**——不再是"赚到 $10 才验证"，而是**账号要开始展示广告前就可能要求验证**。

**流程**：

1. 收到要求后，从**首次要求当天算起 45 天内**必须完成，逾期 → 账号激活暂停。
2. 提交**政府签发的有效带照片证件**（护照 / 身份证 / 驾照）：
   - 证件姓名必须与 AdSense 收款人姓名、银行开户名一致
   - 证件在有效期内
   - 双面证件正反面都拍，整张入镜、清晰对焦、无反光遮挡
3. 视地区可能要求**露脸自拍视频**：
   - 用安全生物识别技术快速比对，多数人 **5–10 分钟**完成
   - 不想用生物识别可选人工审核，要 **2–3 个工作日**
4. 完成后视地区可能还会寄 **PIN 码**做地址验证（见 7.1）。

**常见失败原因**：证件模糊/反光/缺角/过期；证件姓名与收款人不一致（中文姓名拼音/英文混写时尤甚）；自拍光线不足或遮挡面部；达到尝试次数上限。

**建议**：收到要求后一次性备齐证件，找光线好的地方一次拍清楚，别反复试错消耗次数。

---

## 7. 第⑤步：收款环节的三个数字

| 项目 | 门槛 | 作用 | 触发时机 |
|---|---|---|---|
| **身份验证** | $0（受影响地区） | 确认账号持有人身份 | 账号启用前 / 拿到第一分钱前 |
| **地址验证 PIN** | $10 | 确认邮寄地址真实 | 收益达到 $10 或当地等值 |
| **付款门槛** | $100（美元账户）/ €70 / £60 | 达到才打款 | 每月结算，不足结转 |

### 7.1 PIN 码验证

- Google 寄一封含 **6 位 PIN** 的实体信到付款地址，收到后在账号里输入。
- **务必在信件生成后 4 个月内完成验证**，否则广告停止投放。
- 收不到可申请重寄，地址要和账号里完全一致。

### 7.2 付款

- 分成比例：官方说明为发布商约 **68%**，Google 保留 32%。
- 达到门槛后按月结算，方式按后台填的（电汇 / 本地转账等，视国家而定）。
- 开户名必须与 AdSense 收款人姓名**完全一致**，否则付款失败。
- 具体门槛金额以账号内 **Payments** 页面为准，Google 按国家/币种调整。

---

## 8. 如果没通过：原因、修复、复审

### 8.1 官方列出的主要拒绝原因

| 原因 | 官方判定标准 | Vidtill 风险 |
|---|---|---|
| 重复账号 | 一人只能一个账号，用相同收款人/地址/电话识别第二个 | ⚠️ 以前开过就先关掉 |
| 内容不足 | 文字太少、"建设中"、图片视频为主、只有标题 | ✅ 8 篇长文已规避 |
| 内容质量 | 原创度不够、对用户无价值、联盟内容占比过高 | ✅ 原创教程，无联盟堆砌 |
| 政策违规 | 成人/赌博/盗版/欺骗性内容 | ✅ 无此类内容 |
| 导航问题 | 跳转、登录墙、死链、过多弹窗、未完工页面 | ⚠️ 提交前检查全部内链 |
| 流量来源问题 | 付费点击、垃圾邮件、软件强制展示 | ✅ 自然流量 |
| 语言不支持 | 主要语言不在支持列表 | ✅ 英文为主 |
| 账号信息不准 | 收款人姓名/地址与证件、银行不一致 | ⚠️ 重点自查 |

### 8.2 验证失败的排查顺序

1. 代码是否贴进 `<head>`（不是 `<body>`）
2. 是否贴在注册时填的那个域名
3. 改动是否已**部署上线**（本地改了没用）
4. 页面是否公开可访问、没被密码保护
5. `robots.txt` 是否挡了 `Mediapartners-Google` / `Google-Display-Ads-Bot`（Vidtill 已放行）
6. 一种方法失败就换另一种（AdSense 代码 ↔ ads.txt ↔ meta 标签）

### 8.3 复审的正确姿势（反直觉）

- **不是"重新提交申请"**：对已关联的站点，是在 **Sites** 页点 **request review** 重新送审。
- **没有官方等待天数**：Google 不公布"被拒后等 N 天"。别信"等 30 天"——那是 YouTube 的规则，不是 AdSense 网站的。
- **复审看的是当下线上版本**：按你点复审那一刻抓到的页面判定。**必须先修复、先部署、先自己验证线上生效，再点复审**。
- **每次复审前问自己**：这次能具体说出"相比上次改了什么"吗？说不出就别点。

### 8.4 ads.txt 状态迟迟不更新

- 官方说明：改动后状态更新可能要**几天**，站点广告请求少时可能长达**一个月**。
- 可在 **Sites → 选中站点 → Check for updates** 手动触发。
- 本地核对：`curl -s https://vidtill.com/ads.txt` 能看到 `pub-` 记录就对了。

---

# 第二部分：代码落地（网站侧）

## 9. 前置确认：COEP 已收窄到 /app

本站原本为 FFmpeg 全站开了跨域隔离（`COEP: require-corp`），而 Google 官方明确 **广告发布商标签（GPT/AdSense）不支持 COEP 页面**。此前已完成"路线 A"改造：

- `public/_headers`：COOP/COEP 从 `/*` 移到仅 `/app` 和 `/app/*`；
- `vite.config.ts`：删全局 `server.headers`，改用中间件只对 `/app` 加隔离头；
- `src/utils/router.ts` + `src/App.tsx`：跨 `/app` 边界整页跳转，让响应头正确切换。

**已验证**：内容页无 COEP、可加载跨域 iframe；`/app` 仍 `crossOriginIsolated=true`、GIF 导出可用。这部分代码已在本地工作区完成（未提交 GitHub），本指南不再重复其细节。

---

## 10. 插入广告脚本（第 5.2 节已给代码）

脚本本身在第 5.2 节。这里补两点与代码落地相关的：

- 脚本是**全局** `index.html` 里的一份，所有预渲染页继承，不需要改 `prerender.mjs`。
- 走**路线 A（Google CMP）**时，Google CMP 会自动注入同意消息和 Consent Mode 信号，**不需要**再手动加第 12 节的默认拒绝脚本；走**路线 B**时才需要。

---

## 11. 隐私政策反向补广告披露（10 语言）

> 背景：2026-12-11 按要求删掉了"无广告"承诺；现在要接广告，必须把真实广告实践写回去，否则既不符合 AdSense 政策，也和页面事实不符。

### 11.1 数据源与影响范围

隐私政策**只有一个数据源**：

```
src/data/privacyPolicy.ts     ← 10 语言的正文（要改这里）
src/data/privacyMeta.json     ← 唯一日期源（要改这里）
```

改完这两处后：前端 `/privacy` 自动显示新内容；`scripts/prerender.mjs:29-32` 读日期写进 JSON-LD `dateModified`；sitemap 里 `/privacy` 的 `lastmod` 也来自同一日期。**三处自动一致，不要手改 `public/sitemap.xml`。**

### 11.2 需要改的字段（每种语言）

以英文（`privacyPolicy.ts:42-140`）为例，每语言 6 处：

**① 顶部文件注释（第 4-13 行）**——更新事实基线：

```ts
 * - 无账号、无注册、无上传；视频通过 HTML5 video + Canvas 本地解码
 * - GIF / WebP 导出使用本地运行的 FFmpeg WebAssembly 模块
 * - Google AdSense 在内容页投放广告，可能设置第三方 Cookie
 * - 视频文件本身永不上传；广告 Cookie 与视频处理完全无关
 * - localStorage 仅 3 个键：vidtill-language / pwa-install-dismissed / vidtill-feedback-queue
 * - Service Worker 缓存应用文件以支持离线
 * - 第三方静态资源：Google Fonts、unpkg（FFmpeg core）、FormSubmit、Web3Forms、Google AdSense
```

**② `intro` 字段**——删掉"we set no cookies"这类绝对表述：

```
改为：Vidtill is built privacy-first. Your videos never leave your device and we run no analytics of our own. Advertising on content pages may use third-party cookies. This page explains exactly what that means.
```

**③ 第 2 节 "Information we do not collect"**——保留"不收集视频"，把"不使用 Cookie"从绝对承诺中移出：

```
'We do not set cookies.',
改为：'We do not set cookies for the video processing features. Advertising cookies are covered in section 7.',
```

**④ 第 4 节 "Information stored on your device"**——加一条（仅路线 B 自建横幅时；路线 A 用 Google CMP 也建议加）：

- 英文：`vidtill-cookie-consent — your choice about advertising cookies.`
- 中文：`vidtill-cookie-consent — 你对广告 Cookie 的选择。`

**⑤ 第 6 节 "Third-party services"**——加一条 AdSense：

```
'Google AdSense (pagead2.googlesyndication.com, googleads.g.doubleclick.net) — serves advertisements on content pages and may set third-party cookies, subject to your consent choices.',
```

**⑥ 第 7 节整体重写**——核心。英文版替换 `privacyPolicy.ts:103-108`：

```ts
      {
        heading: '7. Advertising cookies and consent',
        paragraphs: [
          'We use Google AdSense to display advertisements on content pages such as the home page and this blog. AdSense may use cookies and similar technologies to serve ads, measure their performance and, where you have allowed it, personalise advertising. These cookies are set by Google and other third-party advertising providers, not by the video processing features of Vidtill.',
          'Your video files are never uploaded and are never used for advertising. Advertising cookies have no access to the frames you extract.',
          'If you are in the EEA, the United Kingdom or another region with similar rules, we ask for your consent before setting advertising cookies. You can accept or reject them in the banner shown on your first visit, and you can change your decision at any time via the "Cookie settings" link in the footer. Rejecting advertising cookies does not affect your ability to use the frame extraction tool.',
          'You can also opt out of personalised advertising through Google\'s Ad Settings page (https://www.google.com/settings/ads) or, for EEA visitors, through the industry opt-out at https://www.optoutofpersonalizedads.com/.',
        ],
      },
```

**`contactText` 不用改**，联系方式仍有效。

### 11.3 其他 9 种语言的第 7 节文案（可直接复制）

对 zh-CN / zh-TW / ja / ko / fr / de / es / pt / it 做同样六处修改。**强烈建议一次做全**：站点 10 语言都有 hreflang，Google 会抓取各语言版；英文页说"可能使用广告 Cookie"、中文页还说"不使用 Cookie"，属事实矛盾，审核时是风险点。

<details>
<summary>zh-CN</summary>

```ts
      {
        heading: '7. 广告 Cookie 与同意',
        paragraphs: [
          '我们在首页和博客等内容页使用 Google AdSense 展示广告。AdSense 可能使用 Cookie 或类似技术来投放广告、衡量效果，并在你允许的情况下个性化广告。这些 Cookie 由 Google 及其他第三方广告服务商设置，与 Vidtill 的视频处理功能无关。',
          '你的视频文件不会被上传，也不会用于广告用途。广告 Cookie 无法访问你提取的任何画面。',
          '如果你位于欧洲经济区、英国或类似管辖区，我们会在设置广告 Cookie 前征求你的同意。你可以在首次访问时显示的横幅中选择接受或拒绝，也可以随时通过页脚的「Cookie 设置」链接修改决定。拒绝广告 Cookie 不影响你使用抽帧工具。',
          '你也可以通过 Google 的广告设置页面（https://www.google.com/settings/ads）选择退出个性化广告。',
        ],
      },
```
</details>

<details>
<summary>zh-TW</summary>

```ts
      {
        heading: '7. 廣告 Cookie 與同意',
        paragraphs: [
          '我們在首頁和部落格等內容頁使用 Google AdSense 展示廣告。AdSense 可能使用 Cookie 或類似技術來投放廣告、衡量成效，並在你允許的情況下個人化廣告。這些 Cookie 由 Google 及其他第三方廣告服務商設定，與 Vidtill 的影片處理功能無關。',
          '你的影片檔案不會被上傳，也不會用於廣告用途。廣告 Cookie 無法存取你擷取的任何畫面。',
          '如果你位於歐洲經濟區、英國或類似管轄區，我們會在設定廣告 Cookie 前徵求你的同意。你可以在首次造訪時顯示的橫幅中選擇接受或拒絕，也可以隨時透過頁尾的「Cookie 設定」連結修改決定。拒絕廣告 Cookie 不影響你使用抽幀工具。',
          '你也可以透過 Google 的廣告設定頁面（https://www.google.com/settings/ads）選擇退出個人化廣告。',
        ],
      },
```
</details>

<details>
<summary>ja</summary>

```ts
      {
        heading: '7. 広告 Cookie と同意',
        paragraphs: [
          'ホームページやブログなどのコンテンツページでは、Google AdSense を使用して広告を表示します。AdSense は広告の配信や効果測定、および許可を得た場合のパーソナライズために Cookie や類似技術を使用する場合があります。これらの Cookie は Google およびその他の第三者広告プロバイダーによって設定され、Vidtill の動画処理機能とは無関係です。',
          '動画ファイルがアップロードされることはなく、広告目的で使用されることもありません。広告 Cookie が抽出したフレームにアクセスすることはできません。',
          'EEA、英国、または同様の規則のある地域にいる場合、広告 Cookie を設定する前に同意を求めます。初回訪問時に表示されるバナーで受諾または拒否を選択でき、フッターの「Cookie 設定」リンクからいつでも変更できます。広告 Cookie を拒否してもフレーム抽出ツールは利用できます。',
          'パーソナライズ広告をオプトアウトするには、Google の広告設定ページ（https://www.google.com/settings/ads）をご利用ください。',
        ],
      },
```
</details>

<details>
<summary>ko</summary>

```ts
      {
        heading: '7. 광고 쿠키 및 동의',
        paragraphs: [
          '홈페이지와 블로그 등 콘텐츠 페이지에서는 Google AdSense로 광고를 표시합니다. AdSense는 광고 게재, 성과 측정, 그리고 사용자가 허용한 경우 맞춤형 광고를 위해 쿠키나 유사 기술을 사용할 수 있습니다. 이러한 쿠키는 Google 및 기타 제3자 광고 제공업체가 설정하며 Vidtill의 동영상 처리 기능과는 무관합니다.',
          '동영상 파일은 업로드되지 않으며 광고 목적으로 사용되지도 않습니다. 광고 쿠키는 추출한 프레임에 접근할 수 없습니다.',
          'EEA, 영국 또는 유사한 규정이 있는 지역에 있다면 광고 쿠키를 설정하기 전에 동의를 요청합니다. 첫 방문 시 표시되는 배너에서 수락 또는 거부를 선택할 수 있으며, 푸터의 "쿠키 설정" 링크를 통해 언제든지 변경할 수 있습니다. 광고 쿠키를 거부해도 프레임 추출 도구는 정상적으로 사용할 수 있습니다.',
          '맞춤형 광고를 원하지 않으면 Google 광고 설정 페이지(https://www.google.com/settings/ads)에서 opt-out 할 수 있습니다.',
        ],
      },
```
</details>

<details>
<summary>fr</summary>

```ts
      {
        heading: '7. Cookies publicitaires et consentement',
        paragraphs: [
          'Nous utilisons Google AdSense pour afficher des publicités sur les pages de contenu, comme l\'accueil et ce blog. AdSense peut utiliser des cookies ou des technologies similaires pour diffuser des annonces, en mesurer la performance et, si vous l\'avez autorisé, personnaliser la publicité. Ces cookies sont déposés par Google et d\'autres fournisseurs publicitaires tiers ; ils sont sans rapport avec les fonctions de traitement vidéo de Vidtill.',
          'Vos fichiers vidéo ne sont jamais téléchargés ni utilisés à des fins publicitaires. Les cookies publicitaires n\'ont aucun accès aux images que vous extrayez.',
          'Si vous êtes dans l\'EEE, au Royaume-Uni ou dans une région à réglementation similaire, nous demandons votre consentement avant de déposer des cookies publicitaires. Vous pouvez les accepter ou les refuser dans la bannière affichée à votre première visite, et modifier votre choix à tout moment via le lien « Paramètres des cookies » en bas de page. Refuser les cookies publicitaires n\'empêche pas l\'utilisation de l\'outil d\'extraction.',
          'Vous pouvez également vous désabonner de la publicité personnalisée sur la page des paramètres publicitaires de Google (https://www.google.com/settings/ads).',
        ],
      },
```
</details>

<details>
<summary>de</summary>

```ts
      {
        heading: '7. Werbe-Cookies und Einwilligung',
        paragraphs: [
          'Auf Inhaltsseiten wie der Startseite und diesem Blog verwenden wir Google AdSense, um Werbung anzuzeigen. AdSense kann Cookies oder ähnliche Technologien verwenden, um Anzeigen auszuliefern, deren Leistung zu messen und – sofern Sie zugestimmt haben – Werbung zu personalisieren. Diese Cookies werden von Google und anderen Werbeanbietern gesetzt und stehen in keinem Zusammenhang mit den Videoverarbeitungsfunktionen von Vidtill.',
          'Ihre Videodateien werden niemals hochgeladen und nicht für Werbezwecke verwendet. Werbe-Cookies haben keinen Zugriff auf die von Ihnen extrahierten Frames.',
          'Wenn Sie sich im EWR, im Vereinigten Königreich oder in einer Region mit vergleichbaren Regeln befinden, holen wir vor dem Setzen von Werbe-Cookies Ihre Einwilligung ein. Sie können diese beim ersten Besuch im angezeigten Banner akzeptieren oder ablehnen und Ihre Entscheidung jederzeit über den Link „Cookie-Einstellungen“ im Fußbereich ändern. Die Ablehnung von Werbe-Cookies schränkt die Nutzung des Frame-Extraktors nicht ein.',
          'Sie können personalisierte Werbung außerdem über die Google-Anzeigeneinstellungen (https://www.google.com/settings/ads) deaktivieren.',
        ],
      },
```
</details>

<details>
<summary>es</summary>

```ts
      {
        heading: '7. Cookies publicitarias y consentimiento',
        paragraphs: [
          'Utilizamos Google AdSense para mostrar anuncios en páginas de contenido como la página de inicio y este blog. AdSense puede utilizar cookies o tecnologías similares para publicar anuncios, medir su rendimiento y, si usted lo ha permitido, personalizar la publicidad. Estas cookies las establecen Google y otros proveedores publicitarios terceros, y no están relacionadas con las funciones de procesamiento de vídeo de Vidtill.',
          'Sus archivos de vídeo nunca se suben ni se utilizan con fines publicitarios. Las cookies publicitarias no tienen acceso a los fotogramas que extraiga.',
          'Si se encuentra en el EEE, el Reino Unido u otra región con normas similares, le pedimos su consentimiento antes de establecer cookies publicitarias. Puede aceptarlas o rechazarlas en el banner que aparece en su primera visita y cambiar su decisión en cualquier momento mediante el enlace «Configuración de cookies» en el pie de página. Rechazar las cookies publicitarias no afecta al uso de la herramienta de extracción.',
          'También puede optar por no recibir publicidad personalizada en la página de configuración de anuncios de Google (https://www.google.com/settings/ads).',
        ],
      },
```
</details>

<details>
<summary>pt</summary>

```ts
      {
        heading: '7. Cookies de publicidade e consentimento',
        paragraphs: [
          'Usamos o Google AdSense para exibir anúncios em páginas de conteúdo, como a página inicial e este blog. O AdSense pode usar cookies ou tecnologias semelhantes para veicular anúncios, medir o desempenho e, se você tiver permitido, personalizar a publicidade. Esses cookies são definidos pelo Google e por outros provedores de publicidade terceirizados e não têm relação com os recursos de processamento de vídeo do Vidtill.',
          'Seus arquivos de vídeo nunca são enviados nem usados para fins publicitários. Os cookies de publicidade não têm acesso aos quadros que você extrai.',
          'Se você estiver no EEE, no Reino Unido ou em outra região com regras semelhantes, pedimos seu consentimento antes de definir cookies de publicidade. Você pode aceitá-los ou rejeitá-los no banner exibido na primeira visita e alterar sua decisão a qualquer momento pelo link "Configurações de cookies" no rodapé. Rejeitar os cookies de publicidade não afeta o uso da ferramenta de extração de quadros.',
          'Você também pode optar por não receber publicidade personalizada na página de configurações de anúncios do Google (https://www.google.com/settings/ads).',
        ],
      },
```
</details>

<details>
<summary>it</summary>

```ts
      {
        heading: '7. Cookie pubblicitari e consenso',
        paragraphs: [
          'Utilizziamo Google AdSense per mostrare annunci nelle pagine di contenuto, come la home page e questo blog. AdSense può utilizzare cookie o tecnologie simili per pubblicare annunci, misurarne le prestazioni e, se lo hai consentito, personalizzare la pubblicità. Questi cookie vengono impostati da Google e da altri fornitori pubblicitari terzi e non sono collegati alle funzioni di elaborazione video di Vidtill.',
          'I tuoi file video non vengono mai caricati né utilizzati a scopi pubblicitari. I cookie pubblicitari non hanno accesso ai fotogrammi che estrai.',
          'Se ti trovi nell\'EEE, nel Regno Unito o in una regione con regole simili, chiediamo il tuo consenso prima di impostare i cookie pubblicitari. Puoi accettarli o rifiutarli nel banner mostrato alla prima visita e modificare la decisione in qualsiasi momento tramite il link "Impostazioni cookie" nel footer. Rifiutare i cookie pubblicitari non impedisce l\'uso dello strumento di estrazione dei fotogrammi.',
          'Puoi anche disattivare la pubblicità personalizzata nella pagina delle impostazioni degli annunci di Google (https://www.google.com/settings/ads).',
        ],
      },
```
</details>

### 11.4 更新政策日期

改 `src/data/privacyMeta.json`，**只改日期**：

```json
{
  "_comment": "...原文保留...",
  "lastUpdated": "2026-12-18"
}
```

构建时自动同步到页面显示、JSON-LD 和 sitemap。

---

## 12. Cookie 同意：按 0.3 节选的路线落地

### 12.1 为什么必须做

- 站点有 EEA / 英国流量（10 语言里有法、德、西、意、葡）；
- GDPR 要求在设置广告 Cookie **之前**取得同意；
- Google 自 2024 年起要求 **Consent Mode v2** 的两个新信号：`ad_user_data`、`ad_personalization`。缺失会显著影响欧洲的广告收益。

### 12.2 路线 A（Google CMP）：代码侧不用做横幅

后台启用 Google CMP 后，Google 会自动注入欧洲法规消息和同意信号。此时：

- 不要在 `index.html` 加下面的默认拒绝脚本（Google CMP 会管）；
- 不要自建 `CookieConsent.tsx`；
- 只在第 11 节隐私政策里保留"可以通过页脚 Cookie settings 修改"的表述——**但这条要兑现**：Google CMP 通常提供自己的设置入口，确认它在页脚可达；如果做不到，就把隐私政策措辞改成指向 Google CMP 提供的入口。

### 12.3 路线 B（自建）：默认拒绝脚本

在 `<head>` 里、**5.2 节 adsbygoogle 脚本之前**插入：

```html
    <!-- Google Consent Mode v2 — default deny until user chooses -->
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('consent', 'default', {
        'ad_storage': 'denied',
        'ad_user_data': 'denied',
        'ad_personalization': 'denied',
        'analytics_storage': 'denied',
        'wait_for_update': 500
      });
    </script>
```

顺序很重要：默认拒绝必须先执行，广告脚本才知道要等同意。

### 12.4 路线 B（自建）：横幅组件

新建 `src/components/CookieConsent.tsx`，在 `App.tsx` 顶部挂载。核心逻辑：

```tsx
const accept = () => {
  gtag('consent', 'update', {
    ad_storage: 'granted',
    ad_user_data: 'granted',
    ad_personalization: 'granted',
    analytics_storage: 'granted',
  });
  localStorage.setItem('vidtill-cookie-consent', 'granted');
  setVisible(false);
};

const reject = () => {
  gtag('consent', 'update', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
  });
  localStorage.setItem('vidtill-cookie-consent', 'denied');
  setVisible(false);
};
```

初始化时读 `localStorage.getItem('vidtill-cookie-consent')`：有值就不再显示横幅，并把该值作为初始同意状态再次 `gtag('consent', 'update', ...)`。

横幅必须包含：

- "Accept all" 和 "Reject all" **同样醒目**的两个按钮（GDPR 要求不能诱导）；
- 一句说明"我们使用第三方广告 Cookie"；
- 一个指向 `/privacy` 第 7 节的链接；
- 拒绝后仍可正常使用抽帧工具。

页脚还要放一个常驻的 "Cookie settings" 链接，点击后重新打开横幅，让用户能随时改主意（隐私政策第 7 节承诺了这个入口，**必须真的实现**）。

### 12.5 路线 B（自建）：同步 localStorage 键

隐私政策文件头注释里列出的 localStorage 键会新增 `vidtill-cookie-consent`。同步更新：

- `src/data/privacyPolicy.ts` 顶部注释（第 8 行）；
- 第 4 节 "Information stored on your device" 的 bullets（文案见 11.2 节④）。

否则文档又和代码不一致。

---

## 13. 构建与逐项验证

### 13.1 构建

```bash
cd /Users/mikey/CnTrae/FrameSnap2
npm run build
```

> 如果报 `SAFE_DELETE_BULK_CONFIRM_REQUIRED`（Vite 清空 `dist/assets` 被环境拦截），改用：
> ```bash
> npx tsc && npx vite build --emptyOutDir false && node scripts/prerender.mjs
> ```
> 这是环境限制，不是代码问题。

### 13.2 静态输出检查

```bash
# 广告脚本在所有预渲染页继承
grep -l "pagead2.googlesyndication" dist/index.html dist/blog/index.html \
  dist/blog/how-to-convert-video-to-gif/index.html dist/about/index.html \
  dist/privacy/index.html dist/video-to-images/index.html

# 每页只出现一次
grep -o "adsbygoogle.js" dist/blog/index.html | wc -l   # 期望 1

# 路线 B：Consent Mode 在广告脚本之前（路线 A 跳过）
grep -n "consent.*default\|adsbygoogle.js" dist/index.html | head

# ads.txt 已产出
cat dist/ads.txt

# 隐私政策日期贯通
grep -o "2026-12-18" dist/privacy/index.html | head -3
grep -n "2026-12-18" public/sitemap.xml | head -3
```

### 13.3 浏览器检查（本地预览）

```bash
npm run preview -- --host 127.0.0.1 --port 4173
```

逐项确认：

1. 打开 `/` 和 `/blog/how-to-convert-video-to-gif`，DevTools → Network 过滤 `pagead2`，应看到脚本请求（本地可能返回错误页，正常）。
2. **路线 B**：首次访问弹出自建横幅；点 Reject 后刷新不再弹出；localStorage 里有 `vidtill-cookie-consent=denied`。**路线 A**：确认 Google CMP 消息正常弹出，三个按钮可见。
3. **路线 B**：Console 执行 `JSON.stringify(window.dataLayer?.slice(-1)[0])`，应看到 `consent` 更新记录，`ad_user_data` / `ad_personalization` 均为 `denied`（或接受后均为 `granted`）。
4. 打开 `/app`，确认 `window.crossOriginIsolated === true`，FFmpeg GIF 导出仍可用。
5. 打开 `/privacy?lang=en`，确认第 7 节标题变成 "Advertising cookies and consent"，正文含 AdSense 与 Cookie 说明。
6. 打开 `/privacy?lang=ja`，确认日语版同样已更新（不要只改英文）。

### 13.4 上线后检查

部署到 Cloudflare Pages 后：

```bash
curl -s https://vidtill.com/ads.txt        # 应返回授权行
curl -sI https://vidtill.com/ | grep -i "cross-origin-embedder-policy"   # 应无输出
curl -sI https://vidtill.com/app | grep -i "cross-origin-embedder-policy" # 应有 require-corp
```

确认无误后，到 AdSense 后台完成"验证站点"和"请求审核"。

---

# 第三部分：收尾

## 14. 常见坑（按踩坑概率排序）

| 现象 | 原因 | 解决 |
|---|---|---|
| 广告位一直空白 | 页面带 COEP（通常是 `/app` 或被误加全局头）/ 账号未批准 | 查响应头，只有 `/app` 该带 COEP；等审核 |
| 广告脚本加载但无填充 | 账号未批准 / ads.txt 不对 / 内容量不足 | 等审核；核对 `pub-` ID；补内容（已有 8 篇） |
| 脚本执行两次 | 在 `prerender.mjs` 里也放了一份 | 删掉 prerender 那份，只留 `index.html` |
| 欧洲无收益 | 缺 Consent Mode v2 信号 | 路线 B 确认 `ad_user_data`/`ad_personalization` 有传；路线 A 确认 CMP 已启用 |
| 两套横幅叠加 | 后台选了 Google CMP 又自建横幅 | 按 0.3 节只保留一套 |
| 隐私政策与页面不符 | 只改英文没改其他 9 语言 | 10 语言同步；日期只改 `privacyMeta.json` |
| 同意横幅只显示"接受" | 拒绝按钮不醒目，违反 GDPR | 两个按钮视觉权重相同 |
| 收款国家选错 | 注册后不可改 | 按真实居住地选，填前反复确认 |
| 身份验证超时 | 45 天未提交 | 收到要求尽快办，证件一次拍清楚 |
| 构建被安全策略拦截 | 环境批量删除保护 | 用 `--emptyOutDir false` 绕开 |

---

## 15. 总提交清单

**账号与资料**
- [ ] 用满 18 岁、长期持有的 Google 账号注册
- [ ] 收款国家/地区按实际居住地选，**确认后不再改**
- [ ] 手机号能接听、地址能收实体信
- [ ] 收款人姓名 = 银行开户名 = 证件姓名（字面一致）
- [ ] 确认没有第二个 AdSense 账号；有则先关闭

**网站侧**
- [ ] 8 篇文章 + 落地页 + 关于页 + 隐私页都已上线，无草稿状态
- [ ] 全站内链无死链（重点看新加的 3 篇文章和 `/video-to-images`）
- [ ] `robots.txt` 放行 `Mediapartners-Google`（当前已满足）
- [ ] sitemap 已提交到 Search Console，含 8 篇文章
- [ ] 跨域隔离已收窄到 `/app`，内容页不带 COEP（已完成）
- [ ] `public/ads.txt` 已创建并部署，`https://vidtill.com/ads.txt` 可访问
- [ ] `index.html` 加了广告脚本（只此一处），`ca-pub-` 占位符已全部替换

**合规侧（按路线二选一）**
- [ ] 已确定路线 A（Google CMP）或路线 B（自建），后台与代码一致
- [ ] 路线 B：Consent Mode 默认拒绝脚本在广告脚本之前；`CookieConsent` 已挂载，接受/拒绝同权
- [ ] 路线 A：后台 Google CMP 三按钮已启用，无自建横幅
- [ ] 页脚有常驻 "Cookie settings" 入口（或 Google CMP 的等效入口）
- [ ] `src/data/privacyPolicy.ts` 10 语言全部补广告披露（文件头注释/intro/第 2/4/6/7 节）
- [ ] `src/data/privacyMeta.json` 日期更新为 2026-12-18

**验证与上线**
- [ ] `npm run build`（或绕行命令）通过，预渲染页继承脚本且无重复
- [ ] 本地浏览器 6 项检查全部通过
- [ ] 部署后 curl 三项检查通过
- [ ] AdSense 后台完成站点验证 + 请求审核
- [ ] 审核通过后开**自动广告**，`/app` 不放广告
- [ ] 自己**不要点击自己的广告**，也不要诱导别人点

---

## 16. 官方资料链接（2026-12-18 核对）

| 主题 | 链接 |
|---|---|
| 注册 AdSense（总览） | https://support.google.com/adsense/topic/1250103 |
| 资格要求（18 岁/原创/HTML 权限） | https://support.google.com/adsense/answer/9724 |
| 创建账号（逐步） | https://support.google.com/adsense/answer/75109 |
| 完成账号设置 + 2026 身份验证 | https://support.google.com/adsense/answer/7402256 |
| 关联网站 + 三种验证方法 + CMP | https://support.google.com/adsense/answer/7107718 |
| 添加新网站 / 审核流程 | https://support.google.com/adsense/answer/12169212 |
| ads.txt 指南 | https://support.google.com/adsense/answer/12171612 |
| 账号未获批准的原因与修复 | https://support.google.com/adsense/answer/81904 |
| 网站页面准备要求 | https://support.google.com/adsense/answer/7299563 |
| AdSense 支持的语言 | https://support.google.com/adsense/answer/9727 |
| 收入分成说明 | https://adsense.google.com/start/how-adsense-works/ |
| 注册入口 | https://adsense.google.com/start/ |

> 政策会变，正式提交前打开"完成账号设置"那条链接扫一眼有没有新增要求。
> 付款门槛金额以账号内 **Payments** 页面为准。

---

## 17. 当前状态

- 本指南**没有修改任何代码**。
- 此前完成的三篇博客长文和 COEP 路由隔离改造仍在工作区，**按要求未提交 GitHub**。
- 需要真正接入时，把发布商 ID 发过来，可按第 5.2、11、12 节直接把代码改好并验证。
