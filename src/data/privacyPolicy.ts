/**
 * 隐私政策内容（10 语言）
 *
 * 本文档必须与代码实现保持一致，修改实现后请同步更新。当前事实基线：
 * - 无账号、无注册、无上传；视频通过 HTML5 video + Canvas 本地解码
 * - GIF / WebP 导出使用本地运行的 FFmpeg WebAssembly 模块
 * - 无任何分析、广告、追踪脚本；不使用 Cookie
 * - localStorage 仅 3 个键：vidtill-language / pwa-install-dismissed / vidtill-feedback-queue
 * - Service Worker 缓存应用文件以支持离线
 * - 第三方静态资源：Google Fonts、unpkg（FFmpeg core）、FormSubmit、Web3Forms
 * - 反馈邮箱：tongboh@163.com
 *
 * 若上述任何一项发生变化，请更新本文件并在 privacyMeta.json 中修订日期。
 *
 * 日期唯一数据源：src/data/privacyMeta.json（前端与 prerender.mjs 共用），
 * 保证「页面显示 / JSON-LD dateModified / sitemap lastmod」三处永远一致。
 */

import privacyMeta from './privacyMeta.json';

export const POLICY_LAST_UPDATED = privacyMeta.lastUpdated;
export const POLICY_CONTACT_EMAIL = 'tongboh@163.com';

export interface PolicySection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface PolicyDoc {
  title: string;
  lastUpdatedLabel: string;
  intro: string;
  sections: PolicySection[];
  contactLabel: string;
  contactText: string;
  backHome: string;
  backBlog: string;
}

export const privacyPolicy: Record<string, PolicyDoc> = {
  en: {
    title: 'Privacy Policy',
    lastUpdatedLabel: 'Last updated',
    intro:
      'Vidtill is built privacy-first. Your videos never leave your device, we run no analytics, and we set no cookies. This page explains exactly what that means.',
    sections: [
      {
        heading: '1. Our privacy commitment',
        paragraphs: [
          'Vidtill is a browser-based video frame extraction tool. The whole product is designed so that you never have to trust us with your files, because we never receive them.',
        ],
      },
      {
        heading: '2. Information we do not collect',
        bullets: [
          'We do not collect, store or transmit your videos, images or extracted frames.',
          'We do not require an account, an email address or any kind of sign-up.',
          'We do not use analytics, tracking pixels, advertising identifiers or device fingerprinting.',
          'We do not set cookies.',
          'We do not sell or share personal data with data brokers or advertisers.',
        ],
      },
      {
        heading: '3. How your video is processed',
        paragraphs: [
          'Your video is opened locally by your browser and decoded on your own device using the HTML5 video element and the Canvas API. When you export a GIF or an animated WebP, an FFmpeg WebAssembly module is downloaded into your browser and executed locally.',
          "In every case the video data stays in your device's memory and is discarded when you close or refresh the page. Nothing is ever uploaded to a server.",
        ],
      },
      {
        heading: '4. Information stored on your device',
        paragraphs: [
          'We use your browser localStorage to remember a few preferences. This data never leaves your device, and you can clear it at any time from your browser settings.',
        ],
        bullets: [
          'vidtill-language — the interface language you selected.',
          'pwa-install-dismissed — a timestamp so that we do not show the install prompt again for 24 hours.',
          'vidtill-feedback-queue — a local backup of feedback that could not be delivered over the network, so nothing you wrote is lost.',
          'A service worker may cache the application files so that Vidtill keeps working offline.',
        ],
      },
      {
        heading: '5. Information you choose to send us',
        paragraphs: [
          'If you use the feedback form, you are voluntarily sending us the message you write and, optionally, an email address so that we can reply. To help us diagnose problems, the form also attaches basic technical context: the page you were on, the page URL, your interface language, your viewport size, the time of submission and your browser user-agent string. No video, image or frame data is ever included.',
          'Feedback reaches our mailbox through a third-party form relay (see below). We use it only to reply to you and to improve the product.',
        ],
      },
      {
        heading: '6. Third-party services',
        paragraphs: [
          "Vidtill loads a small number of resources from third parties. These requests are made directly by your browser and are governed by those providers' own privacy policies.",
        ],
        bullets: [
          'Google Fonts (fonts.googleapis.com, fonts.gstatic.com) — serves the web fonts used by the interface.',
          'unpkg (unpkg.com) — delivers the FFmpeg WebAssembly module, and only when you use the GIF or animated WebP export.',
          'FormSubmit (formsubmit.co) — relays feedback messages to our mailbox when you submit the feedback form.',
          'Web3Forms (api.web3forms.com) — an alternative feedback relay, used only if we have configured it.',
          'None of these services ever receive your video or your extracted frames.',
        ],
      },
      {
        heading: '7. Cookies, analytics and tracking',
        paragraphs: [
          'We do not use cookies and we do not run any analytics, advertising or behavioural tracking technology. There is no consent banner because there is nothing to consent to.',
        ],
      },
      {
        heading: '8. Data retention',
        paragraphs: [
          'Messages sent through the feedback form are kept in our mailbox for as long as needed to handle your request, and are deleted on request. Preferences stored in localStorage and cached application files remain on your device until you clear your browser data.',
        ],
      },
      {
        heading: '9. Your rights',
        paragraphs: [
          'Depending on where you live, you may have the right to access, correct, export or delete personal data we hold about you, and to object to its processing. Because we hold almost no personal data, in most cases there is nothing for us to retrieve or erase. To exercise any right, contact us at the address below.',
          'If you are in the EEA or the United Kingdom you also have the right to lodge a complaint with your local supervisory authority. If you are a California resident, you have the right not to be discriminated against for exercising your privacy rights.',
        ],
      },
      {
        heading: "10. Children's privacy",
        paragraphs: [
          'Vidtill is not directed at children under 13, and we do not knowingly collect personal information from them. If you believe a child has sent us personal information, contact us and we will delete it.',
        ],
      },
      {
        heading: '11. Changes to this policy',
        paragraphs: [
          'If we change how Vidtill handles data, we will update this page and revise the date at the top. Significant changes will be highlighted on the site.',
        ],
      },
    ],
    contactLabel: 'Contact us',
    contactText:
      'For any privacy question or request, write to us at the address below and we will respond as soon as we can.',
    backHome: 'Back to Vidtill',
    backBlog: 'Blog',
  },

  'zh-CN': {
    title: '隐私政策',
    lastUpdatedLabel: '最后更新',
    intro:
      'Vidtill 以隐私优先为设计原则。你的视频不会离开你的设备，我们不使用任何分析工具，也不设置任何 Cookie。本页说明这意味着什么。',
    sections: [
      {
        heading: '一、我们的隐私承诺',
        paragraphs: [
          'Vidtill 是一个在浏览器内运行视频抽帧的工具。整个产品被设计成你无需信任我们保管文件——因为我们根本收不到它们。',
        ],
      },
      {
        heading: '二、我们不会收集的信息',
        bullets: [
          '我们不收集、不存储、不传输你的视频、图片或提取出的帧。',
          '我们不需要账号、邮箱或任何形式的注册。',
          '我们不使用统计分析、追踪像素、广告标识符或设备指纹。',
          '我们不设置 Cookie。',
          '我们不向数据中间商或广告商出售或共享个人信息。',
        ],
      },
      {
        heading: '三、你的视频是如何被处理的',
        paragraphs: [
          '你的视频由浏览器在本机打开，通过 HTML5 video 元素与 Canvas API 在你自己的设备上解码。当你导出 GIF 或动态 WebP 时，一个 FFmpeg WebAssembly 模块会被下载到浏览器中并在本地执行。',
          '无论哪种情况，视频数据始终留在你的设备内存中，并在你关闭或刷新页面后释放。任何内容都不会被上传到服务器。',
        ],
      },
      {
        heading: '四、存储在你设备上的信息',
        paragraphs: [
          '我们使用浏览器的 localStorage 记录少量偏好设置。这些数据不会离开你的设备，你随时可以在浏览器设置中清除。',
        ],
        bullets: [
          'vidtill-language —— 你选择的界面语言。',
          'pwa-install-dismissed —— 一个时间戳，用于在 24 小时内不再显示安装提示。',
          'vidtill-feedback-queue —— 网络投递失败的反馈的本地备份，确保你写的内容不会丢失。',
          'Service Worker 可能缓存应用文件，以便 Vidtill 在离线状态下继续可用。',
        ],
      },
      {
        heading: '五、你主动发送给我们的信息',
        paragraphs: [
          '如果你使用反馈表单，你是在主动把填写的内容发送给我们，并可选择留下邮箱以便我们回复。为了帮助定位问题，表单还会附带基础的技术信息：你所在的页面、页面 URL、界面语言、视口尺寸、提交时间和浏览器 User-Agent 字符串。其中绝不会包含任何视频、图片或帧数据。',
          '反馈通过第三方表单转发服务（见下）送达我们的邮箱。我们仅用它来回复你并改进产品。',
        ],
      },
      {
        heading: '六、第三方服务',
        paragraphs: [
          'Vidtill 会从第三方加载少量资源。这些请求由你的浏览器直接发起，并受相应服务商自身隐私政策的约束。',
        ],
        bullets: [
          'Google Fonts（fonts.googleapis.com、fonts.gstatic.com）—— 提供界面使用的网页字体。',
          'unpkg（unpkg.com）—— 提供 FFmpeg WebAssembly 模块，仅在你使用 GIF 或动态 WebP 导出时加载。',
          'FormSubmit（formsubmit.co）—— 在你提交反馈表单时，将反馈转发到我们的邮箱。',
          'Web3Forms（api.web3forms.com）—— 备用的反馈转发通道，仅在我们配置后使用。',
          '以上任何服务都不会收到你的视频或提取出的帧。',
        ],
      },
      {
        heading: '七、Cookie、分析与追踪',
        paragraphs: [
          '我们不使用 Cookie，也不运行任何统计分析、广告或行为追踪技术。本站没有同意弹窗，因为没有什么需要你同意的。',
        ],
      },
      {
        heading: '八、数据保留',
        paragraphs: [
          '通过反馈表单发送的消息会保留在我们的邮箱中，直至你的请求处理完毕，并可在你要求时删除。localStorage 中的偏好设置与缓存的应用文件会一直留在你的设备上，直到你清除浏览器数据。',
        ],
      },
      {
        heading: '九、你的权利',
        paragraphs: [
          '根据你所在地区的法律，你可能有权访问、更正、导出或删除我们持有的关于你的个人信息，并有权反对对其的处理。由于我们几乎不持有任何个人信息，多数情况下我们并无数据可供检索或删除。如需行使任何权利，请通过下方地址联系我们。',
          '如果你位于欧洲经济区或英国，你还有权向当地监管机构投诉。如果你是美国加州居民，你有权因行使隐私权而不受歧视。',
        ],
      },
      {
        heading: '十、儿童隐私',
        paragraphs: [
          'Vidtill 不面向 13 岁以下的儿童，我们也不会在知情的情况下收集他们的个人信息。如果你认为有儿童向我们发送了个人信息，请联系我们，我们会将其删除。',
        ],
      },
      {
        heading: '十一、政策变更',
        paragraphs: [
          '如果我们改变 Vidtill 处理数据的方式，我们会更新本页并修订顶部日期。重大变更会在站点上显著提示。',
        ],
      },
    ],
    contactLabel: '联系我们',
    contactText:
      '任何隐私相关的问题或请求，请发送到下方邮箱，我们会尽快回复。',
    backHome: '返回 Vidtill',
    backBlog: '博客',
  },

  'zh-TW': {
    title: '隱私政策',
    lastUpdatedLabel: '最後更新',
    intro:
      'Vidtill 以隱私優先為設計原則。你的影片不會離開你的裝置，我們不使用任何分析工具，也不設定任何 Cookie。本頁說明這代表什麼。',
    sections: [
      {
        heading: '一、我們的隱私承諾',
        paragraphs: [
          'Vidtill 是一個在瀏覽器內執行影片擷取影格的工具。整個產品被設計成你無需信任我們保管檔案——因為我們根本收不到它們。',
        ],
      },
      {
        heading: '二、我們不會蒐集的資訊',
        bullets: [
          '我們不蒐集、不儲存、不傳輸你的影片、圖片或擷取出的影格。',
          '我們不需要帳號、信箱或任何形式的註冊。',
          '我們不使用統計分析、追蹤像素、廣告識別碼或裝置指紋。',
          '我們不設定 Cookie。',
          '我們不向資料仲介或廣告商出售或共享個人資訊。',
        ],
      },
      {
        heading: '三、你的影片是如何被處理的',
        paragraphs: [
          '你的影片由瀏覽器在本機開啟，透過 HTML5 video 元素與 Canvas API 在你自己的裝置上解碼。當你匯出 GIF 或動態 WebP 時，一個 FFmpeg WebAssembly 模組會被下載到瀏覽器中並在本機執行。',
          '無論哪種情況，影片資料始終留在你的裝置記憶體中，並在你關閉或重新整理頁面後釋放。任何內容都不會被上傳到伺服器。',
        ],
      },
      {
        heading: '四、儲存在你裝置上的資訊',
        paragraphs: [
          '我們使用瀏覽器的 localStorage 記錄少量偏好設定。這些資料不會離開你的裝置，你隨時可以在瀏覽器設定中清除。',
        ],
        bullets: [
          'vidtill-language —— 你選擇的介面語言。',
          'pwa-install-dismissed —— 一個時間戳，用於在 24 小時內不再顯示安裝提示。',
          'vidtill-feedback-queue —— 網路投遞失敗的回饋的本地備份，確保你寫的內容不會遺失。',
          'Service Worker 可能快取應用檔案，以便 Vidtill 在離線狀態下繼續可用。',
        ],
      },
      {
        heading: '五、你主動傳送給我們的資訊',
        paragraphs: [
          '如果你使用回饋表單，你是在主動把填寫的內容傳送給我們，並可選擇留下信箱以便我們回覆。為了協助定位問題，表單還會附帶基礎的技術資訊：你所在的頁面、頁面 URL、介面語言、視窗尺寸、提交時間和瀏覽器 User-Agent 字串。其中絕不會包含任何影片、圖片或影格資料。',
          '回饋透過第三方表單轉送服務（見下）送達我們的信箱。我們僅用它來回覆你並改進產品。',
        ],
      },
      {
        heading: '六、第三方服務',
        paragraphs: [
          'Vidtill 會從第三方載入少量資源。這些請求由你的瀏覽器直接發起，並受相應服務商自身隱私政策的約束。',
        ],
        bullets: [
          'Google Fonts（fonts.googleapis.com、fonts.gstatic.com）—— 提供介面使用的網頁字型。',
          'unpkg（unpkg.com）—— 提供 FFmpeg WebAssembly 模組，僅在你使用 GIF 或動態 WebP 匯出時載入。',
          'FormSubmit（formsubmit.co）—— 在你提交回饋表單時，將回饋轉送到我們的信箱。',
          'Web3Forms（api.web3forms.com）—— 備用的回饋轉送通道，僅在我們設定後使用。',
          '以上任何服務都不會收到你的影片或擷取出的影格。',
        ],
      },
      {
        heading: '七、Cookie、分析與追蹤',
        paragraphs: [
          '我們不使用 Cookie，也不執行任何統計分析、廣告或行為追蹤技術。本站沒有同意彈窗，因為沒有什麼需要你同意的。',
        ],
      },
      {
        heading: '八、資料保留',
        paragraphs: [
          '透過回饋表單傳送的訊息會保留在我們的信箱中，直至你的請求處理完畢，並可在你要求時刪除。localStorage 中的偏好設定與快取的應用檔案會一直留在你的裝置上，直到你清除瀏覽器資料。',
        ],
      },
      {
        heading: '九、你的權利',
        paragraphs: [
          '根據你所在地區的法律，你可能擁有存取、更正、匯出或刪除我們持有的關於你的個人資訊的權利，並有權反對對其的處理。由於我們幾乎不持有任何個人資訊，多數情況下我們並無資料可供檢索或刪除。如需行使任何權利，請透過下方地址聯絡我們。',
          '如果你位於歐洲經濟區或英國，你還有權向當地監管機關申訴。如果你是美國加州居民，你有權因行使隱私權而不受歧視。',
        ],
      },
      {
        heading: '十、兒童隱私',
        paragraphs: [
          'Vidtill 不面向 13 歲以下的兒童，我們也不會在知情的情況下蒐集他們的個人資訊。如果你認為有兒童向我們傳送了個人資訊，請聯絡我們，我們會將其刪除。',
        ],
      },
      {
        heading: '十一、政策變更',
        paragraphs: [
          '如果我們改變 Vidtill 處理資料的方式，我們會更新本頁並修訂頂部日期。重大變更會在站點上顯著提示。',
        ],
      },
    ],
    contactLabel: '聯絡我們',
    contactText: '任何隱私相關的問題或請求，請傳送到下方信箱，我們會盡快回覆。',
    backHome: '返回 Vidtill',
    backBlog: '部落格',
  },

  ja: {
    title: 'プライバシーポリシー',
    lastUpdatedLabel: '最終更新',
    intro:
      'Vidtill はプライバシーを最優先に設計されています。動画がデバイスの外に出ることはなく、解析ツールも Cookie も使用しません。本ページではその内容を詳しく説明します。',
    sections: [
      {
        heading: '1. 私たちのプライバシーへの約束',
        paragraphs: [
          'Vidtill はブラウザ内で動作する動画フレーム抽出ツールです。ファイルを私たちに預ける必要がないように設計されています。そもそも私たちがファイルを受け取ることはありません。',
        ],
      },
      {
        heading: '2. 収集しない情報',
        bullets: [
          '動画、画像、抽出したフレームを収集・保存・送信しません。',
          'アカウント、メールアドレス、その他いかなる登録も必要ありません。',
          'アクセス解析、トラッキングピクセル、広告 ID、デバイスフィンガープリントを使用しません。',
          'Cookie を設定しません。',
          '個人データをデータブローカーや広告事業者に販売・共有しません。',
        ],
      },
      {
        heading: '3. 動画がどのように処理されるか',
        paragraphs: [
          '動画はブラウザによってローカルで開かれ、HTML5 の video 要素と Canvas API を使ってお使いのデバイス上でデコードされます。GIF またはアニメーション WebP を書き出す際は、FFmpeg の WebAssembly モジュールがブラウザにダウンロードされ、ローカルで実行されます。',
          'いずれの場合も動画データはデバイスのメモリ内にとどまり、ページを閉じるか再読み込みすると破棄されます。サーバーへアップロードされることはありません。',
        ],
      },
      {
        heading: '4. デバイスに保存される情報',
        paragraphs: [
          'いくつかの設定を記憶するためにブラウザの localStorage を使用します。このデータがデバイスの外に出ることはなく、ブラウザの設定からいつでも削除できます。',
        ],
        bullets: [
          'vidtill-language — 選択した表示言語。',
          'pwa-install-dismissed — 24 時間インストール案内を再表示しないためのタイムスタンプ。',
          'vidtill-feedback-queue — 送信に失敗したフィードバックのローカル控え。書いた内容が失われないようにします。',
          'Service Worker がアプリのファイルをキャッシュし、オフラインでも動作させることがあります。',
        ],
      },
      {
        heading: '5. お客様が任意で送信する情報',
        paragraphs: [
          'フィードバックフォームを利用する場合、入力した内容と、任意で返信用のメールアドレスを送信していただくことになります。問題の特定のため、フォームは基本的な技術情報（閲覧中のページ、ページ URL、表示言語、ビューポートサイズ、送信時刻、ブラウザの User-Agent 文字列）も添付します。動画・画像・フレームのデータは一切含まれません。',
          'フィードバックは第三者フォーム中継サービス（下記）を通じて私たちのメールボックスに届きます。返信と製品改善のためにのみ使用します。',
        ],
      },
      {
        heading: '6. 第三者サービス',
        paragraphs: [
          'Vidtill は第三者から少数のリソースを読み込みます。これらのリクエストはお使いのブラウザから直接送信され、各提供者のプライバシーポリシーが適用されます。',
        ],
        bullets: [
          'Google Fonts（fonts.googleapis.com、fonts.gstatic.com）— 画面で使用する Web フォントを配信。',
          'unpkg（unpkg.com）— FFmpeg の WebAssembly モジュールを配信。GIF またはアニメーション WebP の書き出し時のみ。',
          'FormSubmit（formsubmit.co）— フィードバック送信時に、内容を私たちのメールボックスへ中継。',
          'Web3Forms（api.web3forms.com）— 代替の中継サービス。私たちが設定した場合のみ使用。',
          'これらのサービスのいずれも、動画や抽出したフレームを受け取ることはありません。',
        ],
      },
      {
        heading: '7. Cookie・解析・トラッキング',
        paragraphs: [
          'Cookie を使用せず、アクセス解析・広告・行動追跡の技術も一切使用しません。同意いただく対象がないため、同意バナーも表示しません。',
        ],
      },
      {
        heading: '8. データの保持',
        paragraphs: [
          'フィードバックで送信されたメッセージは、ご依頼の対応に必要な期間だけメールボックスに保管し、ご要望があれば削除します。localStorage の設定とキャッシュされたアプリファイルは、ブラウザのデータを消去するまでデバイス上に残ります。',
        ],
      },
      {
        heading: '9. お客様の権利',
        paragraphs: [
          'お住まいの地域によっては、私たちが保有する個人データへのアクセス、訂正、書き出し、削除、および処理への異議申立ての権利を有する場合があります。私たちはほとんど個人データを保有していないため、多くの場合、取得・削除すべきものはありません。権利を行使される場合は下記までご連絡ください。',
          '欧州経済領域または英国にお住まいの方は、現地の監督機関に苦情を申し立てる権利もあります。カリフォルニア州の居住者は、プライバシー権の行使を理由に不利益な扱いを受けない権利を有します。',
        ],
      },
      {
        heading: '10. 子どものプライバシー',
        paragraphs: [
          'Vidtill は 13 歳未満の子どもを対象としておらず、子どもから個人情報を意図的に収集することはありません。お子様が個人情報を送信したと思われる場合はご連絡ください。削除いたします。',
        ],
      },
      {
        heading: '11. 本ポリシーの変更',
        paragraphs: [
          'データの取り扱いを変更する場合は、本ページを更新し、上部の日付を改訂します。重要な変更はサイト上で目立つようにお知らせします。',
        ],
      },
    ],
    contactLabel: 'お問い合わせ',
    contactText:
      'プライバシーに関するご質問やご要望は、下記のアドレスまでご連絡ください。できる限り早く返信いたします。',
    backHome: 'Vidtill に戻る',
    backBlog: 'ブログ',
  },

  ko: {
    title: '개인정보 처리방침',
    lastUpdatedLabel: '최종 수정',
    intro:
      'Vidtill은 개인정보 보호를 최우선으로 설계되었습니다. 동영상은 기기를 떠나지 않으며, 분석 도구도 Cookie도 사용하지 않습니다. 이 페이지에서 그 의미를 자세히 설명합니다.',
    sections: [
      {
        heading: '1. 개인정보 보호 원칙',
        paragraphs: [
          'Vidtill은 브라우저에서 동작하는 동영상 프레임 추출 도구입니다. 파일을 저희에게 맡길 필요가 없도록 설계되었습니다. 애초에 저희는 파일을 받지 않습니다.',
        ],
      },
      {
        heading: '2. 수집하지 않는 정보',
        bullets: [
          '동영상, 이미지, 추출된 프레임을 수집·저장·전송하지 않습니다.',
          '계정, 이메일 주소 또는 어떤 형태의 가입도 요구하지 않습니다.',
          '분석 도구, 추적 픽셀, 광고 식별자, 기기 지문을 사용하지 않습니다.',
          'Cookie를 설정하지 않습니다.',
          '개인정보를 데이터 브로커나 광고주에게 판매하거나 공유하지 않습니다.',
        ],
      },
      {
        heading: '3. 동영상이 처리되는 방식',
        paragraphs: [
          '동영상은 브라우저가 로컬에서 열고 HTML5 video 요소와 Canvas API를 사용해 사용자의 기기에서 디코딩됩니다. GIF 또는 애니메이션 WebP를 내보낼 때는 FFmpeg WebAssembly 모듈이 브라우저로 다운로드되어 로컬에서 실행됩니다.',
          '어떤 경우든 동영상 데이터는 기기 메모리에만 남아 있으며 페이지를 닫거나 새로 고치면 해제됩니다. 서버로 업로드되는 것은 없습니다.',
        ],
      },
      {
        heading: '4. 기기에 저장되는 정보',
        paragraphs: [
          '몇 가지 설정을 기억하기 위해 브라우저 localStorage를 사용합니다. 이 데이터는 기기를 떠나지 않으며 브라우저 설정에서 언제든지 삭제할 수 있습니다.',
        ],
        bullets: [
          'vidtill-language — 선택한 인터페이스 언어.',
          'pwa-install-dismissed — 24시간 동안 설치 안내를 다시 표시하지 않기 위한 타임스탬프.',
          'vidtill-feedback-queue — 전송에 실패한 피드백의 로컬 백업으로, 작성한 내용이 유실되지 않게 합니다.',
          'Service Worker가 앱 파일을 캐시해 오프라인에서도 동작하게 할 수 있습니다.',
        ],
      },
      {
        heading: '5. 이용자가 직접 보내는 정보',
        paragraphs: [
          '피드백 양식을 사용하면 작성한 내용과, 선택적으로 답변용 이메일 주소를 보내게 됩니다. 문제 진단을 돕기 위해 양식은 기본적인 기술 정보(현재 페이지, 페이지 URL, 인터페이스 언어, 뷰포트 크기, 제출 시각, 브라우저 User-Agent 문자열)도 함께 첨부합니다. 동영상, 이미지, 프레임 데이터는 절대 포함되지 않습니다.',
          '피드백은 제3자 양식 중계 서비스(아래 참조)를 통해 저희 메일함으로 전달됩니다. 답변과 제품 개선 목적으로만 사용합니다.',
        ],
      },
      {
        heading: '6. 제3자 서비스',
        paragraphs: [
          'Vidtill은 제3자로부터 소수의 리소스를 불러옵니다. 이러한 요청은 이용자의 브라우저가 직접 보내며, 각 제공자의 개인정보 처리방침이 적용됩니다.',
        ],
        bullets: [
          'Google Fonts(fonts.googleapis.com, fonts.gstatic.com) — 인터페이스에 사용되는 웹 폰트 제공.',
          'unpkg(unpkg.com) — FFmpeg WebAssembly 모듈 제공. GIF 또는 애니메이션 WebP 내보내기 시에만 사용됩니다.',
          'FormSubmit(formsubmit.co) — 피드백 양식 제출 시 내용을 저희 메일함으로 중계.',
          'Web3Forms(api.web3forms.com) — 대체 중계 서비스로, 저희가 설정한 경우에만 사용됩니다.',
          '어떤 서비스도 동영상이나 추출된 프레임을 받지 않습니다.',
        ],
      },
      {
        heading: '7. Cookie, 분석 및 추적',
        paragraphs: [
          'Cookie를 사용하지 않으며 분석, 광고, 행태 추적 기술도 일절 사용하지 않습니다. 동의할 대상이 없으므로 동의 배너도 표시하지 않습니다.',
        ],
      },
      {
        heading: '8. 데이터 보관',
        paragraphs: [
          '피드백으로 보낸 메시지는 요청 처리를 위해 필요한 기간 동안 메일함에 보관하며, 요청 시 삭제합니다. localStorage의 설정과 캐시된 앱 파일은 브라우저 데이터를 지울 때까지 기기에 남습니다.',
        ],
      },
      {
        heading: '9. 이용자의 권리',
        paragraphs: [
          '거주 지역에 따라 저희가 보유한 개인정보에 대한 열람, 정정, 내보내기, 삭제를 요구하고 처리에 이의를 제기할 권리가 있을 수 있습니다. 저희는 개인정보를 거의 보유하지 않으므로 대부분의 경우 검색하거나 삭제할 데이터가 없습니다. 권리를 행사하려면 아래 주소로 연락해 주세요.',
          '유럽경제지역 또는 영국에 계신 경우 관할 감독기관에 민원을 제기할 권리도 있습니다. 캘리포니아 주 거주자는 개인정보 권리 행사를 이유로 차별받지 않을 권리가 있습니다.',
        ],
      },
      {
        heading: '10. 아동의 개인정보',
        paragraphs: [
          'Vidtill은 만 13세 미만 아동을 대상으로 하지 않으며, 아동의 개인정보를 알면서 수집하지 않습니다. 아동이 개인정보를 보냈다고 판단되면 연락해 주시면 삭제하겠습니다.',
        ],
      },
      {
        heading: '11. 방침의 변경',
        paragraphs: [
          '데이터 처리 방식이 바뀌면 이 페이지를 갱신하고 상단의 날짜를 수정합니다. 중요한 변경은 사이트에서 눈에 띄게 안내합니다.',
        ],
      },
    ],
    contactLabel: '문의하기',
    contactText:
      '개인정보 관련 질문이나 요청은 아래 주소로 보내주시면 가능한 한 빨리 답변드리겠습니다.',
    backHome: 'Vidtill로 돌아가기',
    backBlog: '블로그',
  },

  fr: {
    title: 'Politique de confidentialité',
    lastUpdatedLabel: 'Dernière mise à jour',
    intro:
      "Vidtill est conçu selon le principe de confidentialité d'abord. Vos vidéos ne quittent jamais votre appareil, nous n'utilisons aucun outil d'analyse et nous ne déposons aucun cookie. Cette page explique précisément ce que cela signifie.",
    sections: [
      {
        heading: '1. Notre engagement',
        paragraphs: [
          "Vidtill est un outil d'extraction d'images vidéo qui fonctionne dans le navigateur. Le produit entier est conçu pour que vous n'ayez jamais à nous confier vos fichiers, car nous ne les recevons jamais.",
        ],
      },
      {
        heading: '2. Informations que nous ne collectons pas',
        bullets: [
          'Nous ne collectons, ne stockons ni ne transmettons vos vidéos, vos images ou les images extraites.',
          'Nous ne demandons ni compte, ni adresse e-mail, ni aucune inscription.',
          "Nous n'utilisons ni outil d'analyse, ni pixel de suivi, ni identifiant publicitaire, ni empreinte numérique.",
          'Nous ne déposons aucun cookie.',
          "Nous ne vendons ni ne partageons de données personnelles avec des courtiers en données ou des annonceurs.",
        ],
      },
      {
        heading: '3. Comment votre vidéo est traitée',
        paragraphs: [
          "Votre vidéo est ouverte localement par votre navigateur et décodée sur votre appareil via l'élément vidéo HTML5 et l'API Canvas. Lorsque vous exportez un GIF ou un WebP animé, un module FFmpeg WebAssembly est téléchargé dans votre navigateur et exécuté localement.",
          "Dans tous les cas, les données vidéo restent dans la mémoire de votre appareil et sont libérées dès que vous fermez ou rechargez la page. Rien n'est jamais envoyé à un serveur.",
        ],
      },
      {
        heading: '4. Informations stockées sur votre appareil',
        paragraphs: [
          "Nous utilisons le localStorage de votre navigateur pour mémoriser quelques préférences. Ces données ne quittent jamais votre appareil et vous pouvez les effacer à tout moment depuis les réglages de votre navigateur.",
        ],
        bullets: [
          "vidtill-language — la langue d'interface que vous avez choisie.",
          "pwa-install-dismissed — un horodatage pour ne pas réafficher l'invitation à installer pendant 24 heures.",
          'vidtill-feedback-queue — une copie locale des retours qui n’ont pas pu être envoyés, afin que rien de ce que vous avez écrit ne soit perdu.',
          "Un service worker peut mettre en cache les fichiers de l'application pour que Vidtill continue de fonctionner hors ligne.",
        ],
      },
      {
        heading: '5. Informations que vous choisissez de nous envoyer',
        paragraphs: [
          "Si vous utilisez le formulaire de retour, vous nous envoyez volontairement le message que vous rédigez et, éventuellement, une adresse e-mail pour que nous puissions répondre. Pour nous aider à diagnostiquer les problèmes, le formulaire joint aussi un contexte technique de base : la page consultée, l'URL de la page, la langue de l'interface, la taille de la fenêtre, l'heure d'envoi et la chaîne User-Agent de votre navigateur. Aucune donnée de vidéo, d'image ou d'image extraite n'est jamais incluse.",
          "Les retours nous parviennent via un service tiers de relais de formulaires (voir ci-dessous). Nous les utilisons uniquement pour vous répondre et améliorer le produit.",
        ],
      },
      {
        heading: '6. Services tiers',
        paragraphs: [
          "Vidtill charge un petit nombre de ressources auprès de tiers. Ces requêtes sont émises directement par votre navigateur et relèvent des politiques de confidentialité de ces fournisseurs.",
        ],
        bullets: [
          "Google Fonts (fonts.googleapis.com, fonts.gstatic.com) — fournit les polices web utilisées par l'interface.",
          "unpkg (unpkg.com) — fournit le module FFmpeg WebAssembly, uniquement lorsque vous utilisez l'export GIF ou WebP animé.",
          'FormSubmit (formsubmit.co) — relaie les retours vers notre boîte mail lorsque vous envoyez le formulaire.',
          "Web3Forms (api.web3forms.com) — un relais de secours, utilisé uniquement si nous l'avons configuré.",
          'Aucun de ces services ne reçoit votre vidéo ni les images extraites.',
        ],
      },
      {
        heading: '7. Cookies, analyse et suivi',
        paragraphs: [
          "Nous n'utilisons pas de cookies et n'exécutons aucune technologie d'analyse, de publicité ou de suivi comportemental. Il n'y a pas de bandeau de consentement, car il n'y a rien à consentir.",
        ],
      },
      {
        heading: '8. Conservation des données',
        paragraphs: [
          "Les messages envoyés via le formulaire sont conservés dans notre boîte mail le temps nécessaire au traitement de votre demande, et supprimés sur demande. Les préférences du localStorage et les fichiers mis en cache restent sur votre appareil jusqu'à ce que vous effaciez les données de votre navigateur.",
        ],
      },
      {
        heading: '9. Vos droits',
        paragraphs: [
          "Selon votre lieu de résidence, vous pouvez avoir le droit d'accéder, de rectifier, d'exporter ou de supprimer les données personnelles que nous détenons à votre sujet, ainsi que de vous opposer à leur traitement. Comme nous ne détenons presque aucune donnée personnelle, il n'y a dans la plupart des cas rien à retrouver ni à effacer. Pour exercer un droit, contactez-nous à l'adresse ci-dessous.",
          "Si vous résidez dans l'EEE ou au Royaume-Uni, vous avez également le droit de déposer une réclamation auprès de votre autorité de contrôle. Si vous résidez en Californie, vous avez le droit de ne pas faire l'objet de discrimination pour avoir exercé vos droits.",
        ],
      },
      {
        heading: "10. Confidentialité des enfants",
        paragraphs: [
          "Vidtill ne s'adresse pas aux enfants de moins de 13 ans et nous ne collectons pas sciemment leurs informations personnelles. Si vous pensez qu'un enfant nous a transmis des informations personnelles, contactez-nous et nous les supprimerons.",
        ],
      },
      {
        heading: '11. Modifications de cette politique',
        paragraphs: [
          "Si nous modifions la manière dont Vidtill traite les données, nous mettrons à jour cette page et réviserons la date en haut. Les changements importants seront signalés sur le site.",
        ],
      },
    ],
    contactLabel: 'Nous contacter',
    contactText:
      'Pour toute question ou demande relative à la confidentialité, écrivez-nous à l’adresse ci-dessous et nous répondrons dès que possible.',
    backHome: 'Retour à Vidtill',
    backBlog: 'Blog',
  },

  de: {
    title: 'Datenschutzerklärung',
    lastUpdatedLabel: 'Zuletzt aktualisiert',
    intro:
      'Vidtill ist datenschutzfreundlich gebaut. Ihre Videos verlassen Ihr Gerät nie, wir setzen keine Analyse-Tools ein und verwenden keine Cookies. Diese Seite erklärt genau, was das bedeutet.',
    sections: [
      {
        heading: '1. Unser Datenschutzversprechen',
        paragraphs: [
          'Vidtill ist ein Video-Frame-Extraktor, der vollständig im Browser läuft. Das gesamte Produkt ist so gestaltet, dass Sie uns Ihre Dateien nie anvertrauen müssen — wir erhalten sie schlicht nicht.',
        ],
      },
      {
        heading: '2. Informationen, die wir nicht erheben',
        bullets: [
          'Wir erheben, speichern und übertragen weder Ihre Videos noch Bilder oder extrahierte Frames.',
          'Wir verlangen kein Konto, keine E-Mail-Adresse und keine Registrierung.',
          'Wir verwenden keine Analyse-Tools, Tracking-Pixel, Werbe-IDs oder Geräte-Fingerprinting.',
          'Wir setzen keine Cookies.',
          'Wir verkaufen oder teilen keine personenbezogenen Daten mit Datenhändlern oder Werbetreibenden.',
        ],
      },
      {
        heading: '3. Wie Ihr Video verarbeitet wird',
        paragraphs: [
          'Ihr Video wird vom Browser lokal geöffnet und mithilfe des HTML5-Video-Elements und der Canvas-API auf Ihrem eigenen Gerät dekodiert. Beim Export als GIF oder animiertes WebP wird ein FFmpeg-WebAssembly-Modul in Ihren Browser geladen und lokal ausgeführt.',
          'In jedem Fall bleiben die Videodaten im Speicher Ihres Geräts und werden freigegeben, sobald Sie die Seite schließen oder neu laden. Es wird nichts auf einen Server hochgeladen.',
        ],
      },
      {
        heading: '4. Informationen auf Ihrem Gerät',
        paragraphs: [
          'Wir nutzen das localStorage Ihres Browsers, um einige Einstellungen zu speichern. Diese Daten verlassen Ihr Gerät nie und Sie können sie jederzeit in den Browsereinstellungen löschen.',
        ],
        bullets: [
          'vidtill-language — die von Ihnen gewählte Oberflächensprache.',
          'pwa-install-dismissed — ein Zeitstempel, damit der Installationshinweis 24 Stunden lang nicht erneut erscheint.',
          'vidtill-feedback-queue — eine lokale Sicherung von Feedback, das nicht übermittelt werden konnte, damit nichts verloren geht.',
          'Ein Service Worker kann die Anwendungsdateien zwischenspeichern, damit Vidtill offline weiter funktioniert.',
        ],
      },
      {
        heading: '5. Informationen, die Sie uns freiwillig senden',
        paragraphs: [
          'Wenn Sie das Feedback-Formular nutzen, senden Sie uns freiwillig Ihre Nachricht und optional eine E-Mail-Adresse für unsere Antwort. Zur Fehlersuche hängt das Formular grundlegende technische Angaben an: die aufgerufene Seite, die Seiten-URL, Ihre Oberflächensprache, die Fenstergröße, den Zeitpunkt der Übermittlung und die User-Agent-Zeichenkette Ihres Browsers. Video-, Bild- oder Frame-Daten sind nie enthalten.',
          'Das Feedback erreicht unser Postfach über einen Formular-Dienstleister (siehe unten). Wir nutzen es ausschließlich, um Ihnen zu antworten und das Produkt zu verbessern.',
        ],
      },
      {
        heading: '6. Dienste Dritter',
        paragraphs: [
          'Vidtill lädt eine kleine Anzahl von Ressourcen von Dritten. Diese Anfragen gehen direkt von Ihrem Browser aus und unterliegen den Datenschutzerklärungen der jeweiligen Anbieter.',
        ],
        bullets: [
          'Google Fonts (fonts.googleapis.com, fonts.gstatic.com) — liefert die in der Oberfläche verwendeten Webfonts.',
          'unpkg (unpkg.com) — liefert das FFmpeg-WebAssembly-Modul, und zwar nur beim Export als GIF oder animiertes WebP.',
          'FormSubmit (formsubmit.co) — leitet Feedback-Nachrichten an unser Postfach weiter, wenn Sie das Formular absenden.',
          'Web3Forms (api.web3forms.com) — ein alternativer Weiterleitungsdienst, der nur genutzt wird, wenn wir ihn konfiguriert haben.',
          'Keiner dieser Dienste erhält Ihr Video oder die extrahierten Frames.',
        ],
      },
      {
        heading: '7. Cookies, Analyse und Tracking',
        paragraphs: [
          'Wir verwenden keine Cookies und setzen keinerlei Analyse-, Werbe- oder Verhaltens-Tracking-Technologie ein. Es gibt kein Consent-Banner, weil es nichts einzuwilligen gibt.',
        ],
      },
      {
        heading: '8. Speicherdauer',
        paragraphs: [
          'Über das Formular gesendete Nachrichten bewahren wir in unserem Postfach so lange auf, wie es für die Bearbeitung Ihrer Anfrage nötig ist, und löschen sie auf Wunsch. Einstellungen im localStorage und zwischengespeicherte Anwendungsdateien bleiben auf Ihrem Gerät, bis Sie Ihre Browserdaten löschen.',
        ],
      },
      {
        heading: '9. Ihre Rechte',
        paragraphs: [
          'Je nach Wohnort haben Sie möglicherweise das Recht, auf die von uns über Sie gespeicherten personenbezogenen Daten zuzugreifen, sie zu berichtigen, zu exportieren oder zu löschen, sowie der Verarbeitung zu widersprechen. Da wir kaum personenbezogene Daten speichern, gibt es in den meisten Fällen nichts abzurufen oder zu löschen. Zur Ausübung Ihrer Rechte kontaktieren Sie uns bitte unter der untenstehenden Adresse.',
          'Im EWR oder im Vereinigten Königreich haben Sie zudem das Recht, bei Ihrer Aufsichtsbehörde Beschwerde einzulegen. Als Einwohner Kaliforniens haben Sie das Recht, wegen der Ausübung Ihrer Datenschutzrechte nicht benachteiligt zu werden.',
        ],
      },
      {
        heading: '10. Datenschutz von Kindern',
        paragraphs: [
          'Vidtill richtet sich nicht an Kinder unter 13 Jahren, und wir erheben wissentlich keine personenbezogenen Daten von ihnen. Wenn Sie glauben, dass ein Kind uns personenbezogene Daten gesendet hat, kontaktieren Sie uns — wir löschen sie.',
        ],
      },
      {
        heading: '11. Änderungen dieser Erklärung',
        paragraphs: [
          'Wenn wir den Umgang mit Daten ändern, aktualisieren wir diese Seite und das Datum oben. Wesentliche Änderungen werden auf der Website hervorgehoben.',
        ],
      },
    ],
    contactLabel: 'Kontakt',
    contactText:
      'Bei Fragen oder Anliegen zum Datenschutz schreiben Sie uns an die untenstehende Adresse — wir antworten so schnell wie möglich.',
    backHome: 'Zurück zu Vidtill',
    backBlog: 'Blog',
  },

  es: {
    title: 'Política de privacidad',
    lastUpdatedLabel: 'Última actualización',
    intro:
      'Vidtill está diseñado con la privacidad como prioridad. Tus vídeos nunca salen de tu dispositivo, no usamos herramientas de analítica y no instalamos cookies. Esta página explica exactamente qué significa eso.',
    sections: [
      {
        heading: '1. Nuestro compromiso con la privacidad',
        paragraphs: [
          'Vidtill es una herramienta de extracción de fotogramas que funciona en el navegador. Todo el producto está diseñado para que nunca tengas que confiarnos tus archivos, porque nunca los recibimos.',
        ],
      },
      {
        heading: '2. Información que no recopilamos',
        bullets: [
          'No recopilamos, almacenamos ni transmitimos tus vídeos, imágenes o fotogramas extraídos.',
          'No requerimos cuenta, correo electrónico ni ningún tipo de registro.',
          'No usamos analítica, píxeles de seguimiento, identificadores publicitarios ni huellas de dispositivo.',
          'No instalamos cookies.',
          'No vendemos ni compartimos datos personales con intermediarios de datos ni anunciantes.',
        ],
      },
      {
        heading: '3. Cómo se procesa tu vídeo',
        paragraphs: [
          'Tu navegador abre el vídeo localmente y lo decodifica en tu propio dispositivo mediante el elemento de vídeo HTML5 y la API Canvas. Cuando exportas un GIF o un WebP animado, se descarga en tu navegador un módulo FFmpeg WebAssembly que se ejecuta localmente.',
          'En todos los casos, los datos del vídeo permanecen en la memoria de tu dispositivo y se liberan al cerrar o recargar la página. Nunca se sube nada a un servidor.',
        ],
      },
      {
        heading: '4. Información almacenada en tu dispositivo',
        paragraphs: [
          'Usamos el localStorage de tu navegador para recordar algunas preferencias. Estos datos nunca salen de tu dispositivo y puedes borrarlos en cualquier momento desde los ajustes del navegador.',
        ],
        bullets: [
          'vidtill-language — el idioma de interfaz que elegiste.',
          'pwa-install-dismissed — una marca de tiempo para no volver a mostrar el aviso de instalación durante 24 horas.',
          'vidtill-feedback-queue — una copia local de los comentarios que no pudieron enviarse, para que nada de lo que escribiste se pierda.',
          'Un service worker puede almacenar en caché los archivos de la aplicación para que Vidtill siga funcionando sin conexión.',
        ],
      },
      {
        heading: '5. Información que decides enviarnos',
        paragraphs: [
          'Si usas el formulario de comentarios, nos envías voluntariamente el mensaje que escribes y, opcionalmente, un correo electrónico para poder responderte. Para ayudarnos a diagnosticar problemas, el formulario adjunta también contexto técnico básico: la página en la que estabas, la URL, el idioma de la interfaz, el tamaño de la ventana, la hora de envío y la cadena User-Agent de tu navegador. Nunca se incluye ningún dato de vídeo, imagen o fotograma.',
          'Los comentarios llegan a nuestro buzón mediante un servicio externo de retransmisión de formularios (ver abajo). Solo los usamos para responderte y mejorar el producto.',
        ],
      },
      {
        heading: '6. Servicios de terceros',
        paragraphs: [
          'Vidtill carga un pequeño número de recursos de terceros. Estas solicitudes las realiza directamente tu navegador y se rigen por las políticas de privacidad de dichos proveedores.',
        ],
        bullets: [
          'Google Fonts (fonts.googleapis.com, fonts.gstatic.com) — sirve las fuentes web que usa la interfaz.',
          'unpkg (unpkg.com) — entrega el módulo FFmpeg WebAssembly, y solo cuando usas la exportación a GIF o WebP animado.',
          'FormSubmit (formsubmit.co) — retransmite los comentarios a nuestro buzón cuando envías el formulario.',
          'Web3Forms (api.web3forms.com) — un canal alternativo de retransmisión, usado solo si lo hemos configurado.',
          'Ninguno de estos servicios recibe tu vídeo ni los fotogramas extraídos.',
        ],
      },
      {
        heading: '7. Cookies, analítica y seguimiento',
        paragraphs: [
          'No usamos cookies ni ejecutamos ninguna tecnología de analítica, publicidad o seguimiento conductual. No hay banner de consentimiento porque no hay nada que consentir.',
        ],
      },
      {
        heading: '8. Conservación de datos',
        paragraphs: [
          'Los mensajes enviados por el formulario se conservan en nuestro buzón el tiempo necesario para atender tu solicitud y se eliminan si lo pides. Las preferencias del localStorage y los archivos en caché permanecen en tu dispositivo hasta que borres los datos del navegador.',
        ],
      },
      {
        heading: '9. Tus derechos',
        paragraphs: [
          'Según dónde residas, puedes tener derecho a acceder, rectificar, exportar o suprimir los datos personales que tengamos sobre ti, así como a oponerte a su tratamiento. Como apenas conservamos datos personales, en la mayoría de los casos no hay nada que recuperar ni borrar. Para ejercer cualquier derecho, contáctanos en la dirección indicada abajo.',
          'Si resides en el EEE o el Reino Unido, también tienes derecho a presentar una reclamación ante tu autoridad de control. Si resides en California, tienes derecho a no ser discriminado por ejercer tus derechos de privacidad.',
        ],
      },
      {
        heading: '10. Privacidad de los menores',
        paragraphs: [
          'Vidtill no está dirigido a menores de 13 años y no recopilamos conscientemente su información personal. Si crees que un menor nos ha enviado información personal, contáctanos y la eliminaremos.',
        ],
      },
      {
        heading: '11. Cambios en esta política',
        paragraphs: [
          'Si cambiamos la forma en que Vidtill trata los datos, actualizaremos esta página y revisaremos la fecha superior. Los cambios importantes se destacarán en el sitio.',
        ],
      },
    ],
    contactLabel: 'Contacto',
    contactText:
      'Para cualquier pregunta o solicitud sobre privacidad, escríbenos a la dirección de abajo y responderemos lo antes posible.',
    backHome: 'Volver a Vidtill',
    backBlog: 'Blog',
  },

  pt: {
    title: 'Política de Privacidade',
    lastUpdatedLabel: 'Última atualização',
    intro:
      'O Vidtill foi construído com a privacidade em primeiro lugar. Seus vídeos nunca saem do seu dispositivo, não usamos ferramentas de análise e não definimos cookies. Esta página explica exatamente o que isso significa.',
    sections: [
      {
        heading: '1. Nosso compromisso com a privacidade',
        paragraphs: [
          'O Vidtill é uma ferramenta de extração de quadros que funciona no navegador. Todo o produto foi projetado para que você nunca precise confiar seus arquivos a nós, porque nós nunca os recebemos.',
        ],
      },
      {
        heading: '2. Informações que não coletamos',
        bullets: [
          'Não coletamos, armazenamos nem transmitimos seus vídeos, imagens ou quadros extraídos.',
          'Não exigimos conta, e-mail ou qualquer tipo de cadastro.',
          'Não usamos análise, pixels de rastreamento, identificadores de publicidade ou impressão digital de dispositivo.',
          'Não definimos cookies.',
          'Não vendemos nem compartilhamos dados pessoais com corretores de dados ou anunciantes.',
        ],
      },
      {
        heading: '3. Como seu vídeo é processado',
        paragraphs: [
          'Seu vídeo é aberto localmente pelo navegador e decodificado no seu próprio dispositivo usando o elemento de vídeo HTML5 e a API Canvas. Ao exportar um GIF ou WebP animado, um módulo FFmpeg WebAssembly é baixado para o seu navegador e executado localmente.',
          'Em qualquer caso, os dados do vídeo permanecem na memória do seu dispositivo e são liberados quando você fecha ou recarrega a página. Nada é enviado a um servidor.',
        ],
      },
      {
        heading: '4. Informações armazenadas no seu dispositivo',
        paragraphs: [
          'Usamos o localStorage do navegador para lembrar algumas preferências. Esses dados nunca saem do seu dispositivo e você pode apagá-los a qualquer momento nas configurações do navegador.',
        ],
        bullets: [
          'vidtill-language — o idioma da interface que você escolheu.',
          'pwa-install-dismissed — um carimbo de data/hora para não mostrar o convite de instalação novamente por 24 horas.',
          'vidtill-feedback-queue — um backup local de feedbacks que não puderam ser enviados, para que nada do que você escreveu se perca.',
          'Um service worker pode armazenar em cache os arquivos do aplicativo para que o Vidtill continue funcionando offline.',
        ],
      },
      {
        heading: '5. Informações que você decide nos enviar',
        paragraphs: [
          'Se você usar o formulário de feedback, estará nos enviando voluntariamente a mensagem que escrever e, opcionalmente, um e-mail para que possamos responder. Para ajudar no diagnóstico de problemas, o formulário também anexa contexto técnico básico: a página em que você estava, a URL, o idioma da interface, o tamanho da janela, o horário do envio e a string User-Agent do navegador. Nenhum dado de vídeo, imagem ou quadro é incluído.',
          'O feedback chega à nossa caixa de entrada por meio de um serviço externo de retransmissão de formulários (veja abaixo). Usamos essas informações apenas para responder você e melhorar o produto.',
        ],
      },
      {
        heading: '6. Serviços de terceiros',
        paragraphs: [
          'O Vidtill carrega um pequeno número de recursos de terceiros. Essas requisições são feitas diretamente pelo seu navegador e seguem as políticas de privacidade desses fornecedores.',
        ],
        bullets: [
          'Google Fonts (fonts.googleapis.com, fonts.gstatic.com) — fornece as fontes web usadas na interface.',
          'unpkg (unpkg.com) — entrega o módulo FFmpeg WebAssembly, e somente quando você usa a exportação em GIF ou WebP animado.',
          'FormSubmit (formsubmit.co) — retransmite o feedback para a nossa caixa de entrada quando você envia o formulário.',
          'Web3Forms (api.web3forms.com) — um canal alternativo de retransmissão, usado apenas se o tivermos configurado.',
          'Nenhum desses serviços recebe seu vídeo ou os quadros extraídos.',
        ],
      },
      {
        heading: '7. Cookies, análise e rastreamento',
        paragraphs: [
          'Não usamos cookies e não executamos nenhuma tecnologia de análise, publicidade ou rastreamento comportamental. Não há banner de consentimento porque não há nada a consentir.',
        ],
      },
      {
        heading: '8. Retenção de dados',
        paragraphs: [
          'As mensagens enviadas pelo formulário são mantidas na nossa caixa de entrada pelo tempo necessário para atender sua solicitação e são excluídas a pedido. As preferências no localStorage e os arquivos em cache permanecem no seu dispositivo até que você limpe os dados do navegador.',
        ],
      },
      {
        heading: '9. Seus direitos',
        paragraphs: [
          'Dependendo de onde você mora, você pode ter o direito de acessar, corrigir, exportar ou excluir os dados pessoais que mantemos sobre você, além de se opor ao seu tratamento. Como mantemos pouquíssimos dados pessoais, na maioria dos casos não há nada a recuperar ou apagar. Para exercer qualquer direito, entre em contato pelo endereço abaixo.',
          'Se você estiver no EEE ou no Reino Unido, também tem o direito de apresentar reclamação à sua autoridade de controle. Se você reside na Califórnia, tem o direito de não ser discriminado por exercer seus direitos de privacidade.',
        ],
      },
      {
        heading: '10. Privacidade de crianças',
        paragraphs: [
          'O Vidtill não é destinado a crianças menores de 13 anos e não coletamos conscientemente informações pessoais delas. Se você acredita que uma criança nos enviou informações pessoais, entre em contato e nós as excluiremos.',
        ],
      },
      {
        heading: '11. Alterações nesta política',
        paragraphs: [
          'Se mudarmos a forma como o Vidtill trata os dados, atualizaremos esta página e revisaremos a data no topo. Alterações significativas serão destacadas no site.',
        ],
      },
    ],
    contactLabel: 'Fale conosco',
    contactText:
      'Para qualquer dúvida ou solicitação sobre privacidade, escreva para o endereço abaixo e responderemos o quanto antes.',
    backHome: 'Voltar ao Vidtill',
    backBlog: 'Blog',
  },

  it: {
    title: 'Informativa sulla privacy',
    lastUpdatedLabel: 'Ultimo aggiornamento',
    intro:
      "Vidtill è progettato mettendo la privacy al primo posto. I tuoi video non lasciano mai il tuo dispositivo, non usiamo strumenti di analisi e non impostiamo cookie. Questa pagina spiega esattamente cosa significa.",
    sections: [
      {
        heading: '1. Il nostro impegno per la privacy',
        paragraphs: [
          "Vidtill è uno strumento di estrazione di fotogrammi che funziona nel browser. L'intero prodotto è progettato perché tu non debba mai affidarci i tuoi file, semplicemente perché non li riceviamo mai.",
        ],
      },
      {
        heading: '2. Informazioni che non raccogliamo',
        bullets: [
          'Non raccogliamo, memorizziamo né trasmettiamo i tuoi video, le immagini o i fotogrammi estratti.',
          'Non richiediamo account, indirizzo e-mail o alcuna forma di registrazione.',
          "Non utilizziamo analisi, pixel di tracciamento, identificatori pubblicitari o fingerprinting del dispositivo.",
          'Non impostiamo cookie.',
          'Non vendiamo né condividiamo dati personali con intermediari di dati o inserzionisti.',
        ],
      },
      {
        heading: '3. Come viene elaborato il tuo video',
        paragraphs: [
          "Il video viene aperto localmente dal browser e decodificato sul tuo dispositivo tramite l'elemento video HTML5 e la Canvas API. Quando esporti un GIF o un WebP animato, un modulo FFmpeg WebAssembly viene scaricato nel browser ed eseguito localmente.",
          'In ogni caso i dati del video restano nella memoria del tuo dispositivo e vengono rilasciati quando chiudi o ricarichi la pagina. Nulla viene mai caricato su un server.',
        ],
      },
      {
        heading: '4. Informazioni memorizzate sul tuo dispositivo',
        paragraphs: [
          'Usiamo il localStorage del browser per ricordare alcune preferenze. Questi dati non lasciano mai il tuo dispositivo e puoi cancellarli in qualsiasi momento dalle impostazioni del browser.',
        ],
        bullets: [
          "vidtill-language — la lingua dell'interfaccia che hai scelto.",
          "pwa-install-dismissed — un timestamp per non mostrare di nuovo l'invito all'installazione per 24 ore.",
          'vidtill-feedback-queue — una copia locale dei feedback non inviati, così nulla di ciò che hai scritto va perso.',
          "Un service worker può memorizzare nella cache i file dell'applicazione perché Vidtill continui a funzionare offline.",
        ],
      },
      {
        heading: '5. Informazioni che scegli di inviarci',
        paragraphs: [
          "Se usi il modulo di feedback, ci stai inviando volontariamente il messaggio che scrivi e, facoltativamente, un indirizzo e-mail per poterti rispondere. Per aiutarci a diagnosticare i problemi, il modulo allega anche un contesto tecnico di base: la pagina in cui ti trovavi, l'URL, la lingua dell'interfaccia, le dimensioni della finestra, l'ora di invio e la stringa User-Agent del browser. Non viene mai incluso alcun dato di video, immagine o fotogramma.",
          'I feedback arrivano alla nostra casella tramite un servizio esterno di inoltro moduli (vedi sotto). Li usiamo solo per risponderti e migliorare il prodotto.',
        ],
      },
      {
        heading: '6. Servizi di terze parti',
        paragraphs: [
          'Vidtill carica un piccolo numero di risorse da terze parti. Queste richieste sono effettuate direttamente dal tuo browser e sono soggette alle informative sulla privacy di tali fornitori.',
        ],
        bullets: [
          "Google Fonts (fonts.googleapis.com, fonts.gstatic.com) — fornisce i webfont usati dall'interfaccia.",
          "unpkg (unpkg.com) — fornisce il modulo FFmpeg WebAssembly, e solo quando usi l'esportazione in GIF o WebP animato.",
          'FormSubmit (formsubmit.co) — inoltra i feedback alla nostra casella quando invii il modulo.',
          "Web3Forms (api.web3forms.com) — un canale di inoltro alternativo, usato solo se lo abbiamo configurato.",
          'Nessuno di questi servizi riceve il tuo video o i fotogrammi estratti.',
        ],
      },
      {
        heading: '7. Cookie, analisi e tracciamento',
        paragraphs: [
          'Non utilizziamo cookie e non eseguiamo alcuna tecnologia di analisi, pubblicità o tracciamento comportamentale. Non c’è un banner di consenso perché non c’è nulla a cui acconsentire.',
        ],
      },
      {
        heading: '8. Conservazione dei dati',
        paragraphs: [
          'I messaggi inviati tramite il modulo sono conservati nella nostra casella per il tempo necessario a gestire la tua richiesta e vengono eliminati su richiesta. Le preferenze nel localStorage e i file in cache restano sul tuo dispositivo finché non cancelli i dati del browser.',
        ],
      },
      {
        heading: '9. I tuoi diritti',
        paragraphs: [
          'A seconda di dove risiedi, potresti avere il diritto di accedere, rettificare, esportare o cancellare i dati personali che conserviamo su di te, nonché di opporti al loro trattamento. Poiché conserviamo pochissimi dati personali, nella maggior parte dei casi non c’è nulla da recuperare o cancellare. Per esercitare un diritto, contattaci all’indirizzo indicato sotto.',
          'Se risiedi nel SEE o nel Regno Unito hai anche il diritto di presentare reclamo alla tua autorità di controllo. Se risiedi in California, hai il diritto di non subire discriminazioni per aver esercitato i tuoi diritti sulla privacy.',
        ],
      },
      {
        heading: '10. Privacy dei minori',
        paragraphs: [
          'Vidtill non è rivolto a minori di 13 anni e non raccogliamo consapevolmente le loro informazioni personali. Se ritieni che un minore ci abbia inviato informazioni personali, contattaci e le cancelleremo.',
        ],
      },
      {
        heading: '11. Modifiche a questa informativa',
        paragraphs: [
          'Se modifichiamo il modo in cui Vidtill tratta i dati, aggiorneremo questa pagina e la data in alto. Le modifiche significative saranno evidenziate sul sito.',
        ],
      },
    ],
    contactLabel: 'Contattaci',
    contactText:
      'Per qualsiasi domanda o richiesta sulla privacy, scrivici all’indirizzo qui sotto e risponderemo il prima possibile.',
    backHome: 'Torna a Vidtill',
    backBlog: 'Blog',
  },
};

/** 取某语言的隐私政策，缺失时回退到英语 */
export function getPrivacyPolicy(lang: string): PolicyDoc {
  return privacyPolicy[lang] || privacyPolicy['en'];
}
