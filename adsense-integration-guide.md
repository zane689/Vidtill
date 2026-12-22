# Vidtill 接入 Google AdSense 操作手册

> 适用项目：`/Users/mikey/CnTrae/FrameSnap2`（Vite + React SPA + 预渲染静态页）
> 编写日期：2026-12-18
> 前置条件：路线 A（COOP/COEP 收窄到 `/app`）已完成，内容页不带 COEP，广告 iframe 不会被拦截。
> 本文是可直接照做的操作教程，**当前未执行任何代码改动**——因为还没有发布商 ID。

---

## 0. 先纠正一个此前的说法

之前提过"`index.html` 和 `prerender.mjs` 两套模板都要放广告脚本"。核对代码后，实际情况更简单：

- `scripts/prerender.mjs:506` 读取 `dist/index.html` 作为**唯一模板**；
- `renderPage()` 只是在这个模板上替换 title / meta / canonical / hreflang / JSON-LD，**不会删除 `<head>` 里已有的其他脚本**；
- 因此：**广告脚本只需要在 `index.html` 的 `<head>` 放一次**，`npm run build` 后所有预渲染页（首页、博客、8 篇文章、`/about`、`/privacy`、`/video-to-images`、`404`）都会自动带上。

**不需要改 `prerender.mjs`。** 如果你在那里也放一份，反而会导致脚本重复、广告重复请求。

唯一要注意的是：广告**不要放到 `/app`**。上一轮已经把跨域隔离收窄到 `/app`，那一页带 COEP，官方明确不支持广告发布商标签；而且工具页放广告会伤害核心体验。

---

## 1. 整体流程图

```
① 注册 AdSense → 拿到发布商 ID (ca-pub-xxxxxxxxxxxxxxxx)
        ↓
② 放 ads.txt 到 public/ → 验证站点所有权 → 等审核通过
        ↓
③ 在 index.html 放广告脚本（一次，全站预渲染页继承）
        ↓
④ 同步更新隐私政策（10 语言）+ privacyMeta.json 日期
        ↓
⑤ 加 Cookie 同意横幅 + Consent Mode v2（欧洲流量必需）
        ↓
⑥ 构建 → 逐项验证 → 提交 Google 审核 / 上线
```

---

## 2. 第 ① 步：拿发布商 ID

1. 用你的 Google 账号登录 <https://www.google.com/adsense/>。
2. 站点填 `https://vidtill.com`，按提示完成站点验证。
3. 通过后，后台右上角 **账号 → 设置 → 账号信息**，能看到一串：
   ```
   发布商 ID：ca-pub-1234567890123456
   ```
   把这串保存到密码管理器，后文所有 `ca-pub-XXXXXXXXXXXXXXXX` 都替换成它。
4. **注意：拿到 ID ≠ 可以放款**。AdSense 有"审核中 / 已获批"状态。脚本可以先放（审核会抓取），但真正出广告要等批准。

---

## 3. 第 ② 步：ads.txt（验证与收款的前置条件）

### 3.1 新建文件

在 `public/ads.txt` 新建文件，内容如下（把中间的 ID 换成你的数字部分，**不要带 `ca-pub-` 前缀**）：

```
google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0
```

格式说明（四项用逗号分隔）：

| 字段 | 值 | 含义 |
|---|---|---|
| 1 | `google.com` | 广告系统域名，固定 |
| 2 | `pub-1234...` | 你的发布商 ID，去掉 `ca-pub-` 换成 `pub-` |
| 3 | `DIRECT` | 直接授权，固定 |
| 4 | `f08c47fec0942fa0` | Google 的 canonical ID，**固定值，别改** |

### 3.2 验证为什么这样可行

本项目部署在 Cloudflare Pages（`public/_headers` 是证据）。`public/` 目录下的文件会被原样复制到站点根目录，访问 `https://vidtill.com/ads.txt` 即可拿到。

`public/_headers` 里已有全局安全头，ads.txt 不受影响，无需额外配置。

### 3.3 顺序有坑

Google 后台验证站点所有权时，如果选择"上传 ads.txt"方式，**必须先deploy 好 ads.txt 再点验证**。反过来先点验证会失败。推荐做法：先把这一节的文件加进去、构建部署，再到 AdSense 后台点"验证"。

本地验证：

```bash
cd /Users/mikey/CnTrae/FrameSnap2
npm run build
cat dist/ads.txt        # 应看到刚才那一行
```

---

## 4. 第 ③ 步：插入广告脚本（只改一个文件）

### 4.1 选择广告形式

AdSense 有两种接入方式，建议**先用自动广告**，代码最少、覆盖最广：

- **自动广告（Auto ads）**：一段脚本放 `<head>`，Google 自动决定广告位。前期最省事。
- **手动广告单元**：在页面特定位置放 `<ins class="adsbygoogle">`。需要改 React 组件，等自动广告跑稳再做。

下面以自动广告为例。

### 4.2 修改 `index.html`

在 `<head>` 内、`</head>` 之前（`index.html:265` 附近，`</style>` 之后）加入：

```html
    <!-- Google AdSense — auto ads (content pages only; /app excluded) -->
    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1234567890123456"
            crossorigin="anonymous"></script>
```

要点：

- `async` 必须保留，避免阻塞首屏。
- `crossorigin="anonymous"` 必须保留。这是 Google 官方脚本的标准写法；本站内容页已去掉 COEP，所以不会像以前那样被拦截。
- **只放这一段**。不要在 `prerender.mjs` 里重复放。

### 4.3 为什么不放在 `/app`

上一轮已经确认：`/app` 带 `COEP: require-corp`，而 Google 官方明确指出广告发布商标签不支持 COEP 页面。脚本即使加载了，广告 iframe 也会被浏览器挡掉。

由于脚本是放在全局 `index.html` 的，`/app` 也会带上它。这在技术上无害（广告不会显示），但会产生无意义的网络请求。如果介意，有两个选择：

- **方案一（推荐，零改动）**：接受 `/app` 也加载脚本但不展示广告。Google 不会因此对账号不利。
- **方案二（需改代码）**：在 `scripts/prerender.mjs` 的 `renderPage()` 里针对 `/app` 路由移除该 `<script>`（用正则匹配 `adsbygoogle.js` 并删掉）。同时首页 CTA 进入 `/app` 是整页跳转，会重新请求 HTML，所以 SPA 阶段不需要处理。这个方案教程不展开，等确实需要时再加。

### 4.4 构建后验证

```bash
cd /Users/mikey/CnTrae/FrameSnap2
npm run build
grep -l "adsbygoogle" dist/index.html dist/blog/index.html dist/blog/how-to-convert-video-to-gif/index.html dist/about/index.html
```

四个文件都应被列出，证明预渲染页确实继承了脚本。

再检查脚本没有重复：

```bash
grep -o "adsbygoogle.js" dist/blog/index.html | wc -l
```

应输出 `1`。如果是 `2`，说明在 `prerender.mjs` 里重复放了，删掉那一份。

---

## 5. 第 ④ 步：隐私政策反向补广告披露（10 语言）

> 背景：2026-12-11 按你的要求删除了"无广告"承诺；现在要接入广告，必须把真实的广告实践写回去，否则既不符合 AdSense 政策，也和页面事实不符。

### 5.1 数据源与影响范围

隐私政策**只有一个数据源**：

```
src/data/privacyPolicy.ts     ← 10 语言的正文（要改这里）
src/data/privacyMeta.json     ← 唯一日期源（要改这里）
```

改完这两处后：

- 前端 `/privacy` 页面自动显示新内容；
- `scripts/prerender.mjs:29-32` 会读 `privacyMeta.json` 的日期写入 JSON-LD `dateModified`；
- sitemap 里 `/privacy` 的 `lastmod` 也来自同一个日期；
- 三处自动一致，**不要手改** `public/sitemap.xml`。

### 5.2 需要改的字段（每种语言）

每个语言对象里有 4 处要动，以英文（`privacyPolicy.ts:42-140`）为例：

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

英文原文：
```
Vidtill is built privacy-first. Your videos never leave your device, we run no analytics, and we set no cookies. This page explains exactly what that means.
```

改为：
```
Vidtill is built privacy-first. Your videos never leave your device and we run no analytics of our own. Advertising on content pages may use third-party cookies. This page explains exactly what that means.
```

**③ 第 2 节 "Information we do not collect" 的 bullets**——保留"不收集视频"，但把"不使用 Cookie"从绝对承诺中移出。

把这一条：
```
'We do not set cookies.',
```
改为：
```
'We do not set cookies for the video processing features. Advertising cookies are covered in section 7.',
```

**④ 第 6 节 "Third-party services" 的 bullets**——加一条 AdSense：

```
'Google AdSense (pagead2.googlesyndication.com, googleads.g.doubleclick.net) — serves advertisements on content pages and may set third-party cookies, subject to your consent choices.',
```

**⑤ 第 7 节整体重写**——这是核心。英文版替换 `privacyPolicy.ts:103-108`：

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

**⑥ `contactText` 不用改**，联系方式仍然有效。

### 5.3 其他 9 种语言

对 zh-CN / zh-TW / ja / ko / fr / de / es / pt / it 做同样五处修改。为节省时间，可以先只改英文上线，再逐步补齐；但**强烈建议一次做全**，因为：

- 站点 10 语言都有 hreflang，Google 会抓取各语言版本；
- 英文页说"可能使用广告 Cookie"、中文页还说"不使用 Cookie"，属于事实矛盾，审核时是风险点。

各语言第 7 节的替换文案（可直接复制）：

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

### 5.4 更新政策日期

改 `src/data/privacyMeta.json`：

```json
{
  "_comment": "...原文保留...",
  "lastUpdated": "2026-12-18"
}
```

只需改日期。构建时会自动同步到页面显示、JSON-LD 和 sitemap。

---

## 6. 第 ⑤ 步：Cookie 同意横幅 + Consent Mode v2

### 6.1 为什么必须做

- 站点有 EEA / 英国流量（10 语言里有法、德、西、意、葡）；
- GDPR 要求在设置广告 Cookie **之前**取得同意；
- Google 自 2024 年起要求 **Consent Mode v2** 的两个新信号：`ad_user_data`、`ad_personalization`。缺失会显著影响欧洲的广告收益。

### 6.2 在 `index.html` 加默认拒绝脚本（放广告脚本之前）

在 `<head>` 里、**第 4.2 节的 adsbygoogle 脚本之前**插入：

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

### 6.3 加一个最小可用的同意横幅

在 React 里做（推荐新建 `src/components/CookieConsent.tsx`，在 `App.tsx` 顶部挂载）。核心逻辑：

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

页脚还要放一个常驻的 "Cookie settings" 链接，点击后重新打开横幅，让用户能随时改主意（隐私政策第 7 节里承诺了这个入口，**必须真的实现**）。

### 6.4 注意新增的 localStorage 键

隐私政策文件头注释里列出的 localStorage 键会增加一个 `vidtill-cookie-consent`。记得同步更新：

- `src/data/privacyPolicy.ts` 顶部注释（第 8 行）；
- 第 4 节 "Information stored on your device" 的 bullets，加一条：
  - 英文：`vidtill-cookie-consent — your choice about advertising cookies.`
  - 中文：`vidtill-cookie-consent — 你对广告 Cookie 的选择。`

否则文档又和代码不一致了。

---

## 7. 第 ⑥ 步：构建与逐项验证

### 7.1 构建

```bash
cd /Users/mikey/CnTrae/FrameSnap2
npm run build
```

> 如果构建时报 `SAFE_DELETE_BULK_CONFIRM_REQUIRED`（Vite 清空 `dist/assets` 被环境拦截），改用：
> ```bash
> npx tsc && npx vite build --emptyOutDir false && node scripts/prerender.mjs
> ```
> 这是环境限制，不是代码问题。

### 7.2 静态输出检查

```bash
# 广告脚本在所有预渲染页继承
grep -l "pagead2.googlesyndication" dist/index.html dist/blog/index.html \
  dist/blog/how-to-convert-video-to-gif/index.html dist/about/index.html \
  dist/privacy/index.html dist/video-to-images/index.html

# 每页只出现一次
grep -o "adsbygoogle.js" dist/blog/index.html | wc -l   # 期望 1

# Consent Mode 在广告脚本之前
grep -n "consent.*default\|adsbygoogle.js" dist/index.html | head

# ads.txt 已产出
cat dist/ads.txt

# 隐私政策日期贯通
grep -o "2026-12-18" dist/privacy/index.html | head -3
grep -n "2026-12-18" public/sitemap.xml | head -3
```

### 7.3 浏览器检查（本地预览）

```bash
npm run preview -- --host 127.0.0.1 --port 4173
```

逐项确认：

1. 打开 `/` 和 `/blog/how-to-convert-video-to-gif`，DevTools → Network 过滤 `pagead2`，应看到脚本请求（本地可能返回错误页，正常）。
2. 首次访问弹出 Cookie 横幅；点 Reject 后刷新不再弹出；localStorage 里有 `vidtill-cookie-consent=denied`。
3. DevTools Console 执行：
   ```js
   JSON.stringify(window.dataLayer?.slice(-1)[0])
   ```
   应能看到 `consent` 更新记录，`ad_user_data` / `ad_personalization` 均为 `denied`（或接受后均为 `granted`）。
4. 打开 `/app`，确认 `window.crossOriginIsolated === true`，FFmpeg GIF 导出仍可用。
5. 打开 `/privacy?lang=en`，确认第 7 节标题变成 "Advertising cookies and consent"，正文含 AdSense 与 Cookie 说明。
6. 打开 `/privacy?lang=ja`，确认日语版同样已更新（不要只改英文）。

### 7.4 上线后检查

部署到 Cloudflare Pages 后：

```bash
curl -s https://vidtill.com/ads.txt        # 应返回授权行
curl -sI https://vidtill.com/ | grep -i "cross-origin-embedder-policy"   # 应无输出
curl -sI https://vidtill.com/app | grep -i "cross-origin-embedder-policy" # 应有 require-corp
```

然后到 AdSense 后台点"验证站点"，等审核结果。

---

## 8. 常见坑（按踩坑概率排序）

| 现象 | 原因 | 解决 |
|---|---|---|
| 广告位一直空白 | 页面带 COEP（通常是 `/app` 或被误加全局头） | 检查响应头；只有 `/app` 该带 COEP |
| 广告脚本加载但无填充 | 账号未批准 / ads.txt 不对 / 内容量不足 | 等审核；核对 `pub-` ID；补内容（已补 3 篇，共 8 篇） |
| 脚本执行两次 | 在 `prerender.mjs` 里也放了一份 | 删掉 prerender 里那份，只保留 `index.html` |
| 欧洲无收益 | 缺 Consent Mode v2 信号 | 确认 `ad_user_data`/`ad_personalization` 有传 |
| 隐私政策与页面不符 | 只改了英文没改其他 9 语言 | 10 语言全部同步；日期只改 `privacyMeta.json` |
| 同意横幅只显示"接受" | 拒绝按钮不醒目，违反 GDPR | 两个按钮视觉权重相同 |
| 构建被安全策略拦截 | 环境批量删除保护 | 用 `--emptyOutDir false` 绕开 |

---

## 9. 提交清单（做完后逐项打勾）

- [ ] 拿到 `ca-pub-...`，全文替换占位符
- [ ] `public/ads.txt` 已创建并部署，`https://vidtill.com/ads.txt` 可访问
- [ ] `index.html` 加了 Consent Mode v2 默认拒绝脚本（在广告脚本**之前**）
- [ ] `index.html` 加了 adsbygoogle 自动广告脚本（只此一处）
- [ ] `src/data/privacyPolicy.ts` 10 语言全部补广告披露（第 1/2/4/6/7 节 + intro）
- [ ] `src/data/privacyMeta.json` 日期更新
- [ ] CookieConsent 组件已挂载，接受/拒绝同权，页脚有 "Cookie settings"
- [ ] `npm run build` 通过，预渲染页继承脚本且无重复
- [ ] 本地浏览器 6 项检查全部通过
- [ ] 部署后 curl 三项检查通过
- [ ] AdSense 后台提交审核

---

## 10. 当前状态

- 本教程**没有修改任何代码**。
- 上一步完成的三篇博客长文和 COEP 路由隔离改造仍在工作区，**按你的要求未提交 GitHub**。
- 需要真正接入时，把发布商 ID 发给我，我可以按本文第 4、5、6 节直接把代码改好并验证。
