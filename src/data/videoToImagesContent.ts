/**
 * "/video-to-images" 落地页文案（10 语言）。
 *
 * 面向 SEO 的独立落地页，对应关键词：
 * video to images / video screenshot / mp4 to jpg / mp4 to png / video to jpg / video to png。
 * 与站点其余页面一致：默认 en 占根路径，其他语言用 ?lang=xx 切换。
 *
 * 事实基线（与实现保持一致）：
 * - MP4 / MOV / AVI / WebM 输入，PNG / JPG / WebP 导出，可 ZIP 批量
 * - 时间间隔 / 帧间隔 / 固定 FPS / 时间区间 / 精确时间点五种可用抽帧模式
 * - 纯本地处理，无上传、无注册、无水印
 */

export interface VideoToImagesItem {
  title: string;
  desc: string;
}

export interface VideoToImagesFaq {
  q: string;
  a: string;
}

export interface VideoToImagesContent {
  title: string;
  description: string;
  badge: string;
  h1: string;
  subtitle: string;
  ctaPrimary: string;
  ctaSecondary: string;
  proof: VideoToImagesItem[];
  introHeading: string;
  intro: string[];
  formatsHeading: string;
  formats: VideoToImagesItem[];
  usesHeading: string;
  uses: VideoToImagesItem[];
  stepsHeading: string;
  steps: VideoToImagesItem[];
  faqHeading: string;
  faqs: VideoToImagesFaq[];
  finalHeading: string;
  finalText: string;
  finalCta: string;
  nav: {
    home: string;
    app: string;
    blog: string;
    about: string;
    privacy: string;
  };
}

const en: VideoToImagesContent = {
  title: 'Video to Images Converter — Extract JPG, PNG & Screenshots | Vidtill',
  description:
    'Convert video to JPG, PNG or WebP images in your browser. Extract frames, take screenshots from video, and download stills or a ZIP — no upload, no watermark, no registration.',
  badge: 'Free · No upload · 100% local',
  h1: 'Turn video into images, right in your browser',
  subtitle:
    'Extract frames from MP4, MOV, AVI or WebM and download them as JPG, PNG or WebP. Take a screenshot from a video at an exact timestamp, or turn a clip into a batch of numbered images — nothing is ever uploaded.',
  ctaPrimary: 'Convert video to images',
  ctaSecondary: 'See how it works',
  proof: [
    { title: '100% local', desc: 'Your video never leaves your device — no server, no waiting, no account.' },
    { title: 'Three image formats', desc: 'JPG for small files, PNG for lossless stills, WebP for modern compression.' },
    { title: 'Batch export', desc: 'Select multiple frames and download them together as one numbered ZIP.' },
    { title: 'Exact timestamps', desc: 'Grab the precise frame you need, down to a single frame number.' },
  ],
  introHeading: 'A simpler way to get stills out of video',
  intro: [
    'Whether you came here looking for a video to JPG converter, an MP4 to PNG tool, or just a clean way to take a screenshot from a video, the job is the same: pick a moment and save it as an image. Vidtill does that locally in your browser, so there is no upload and no watermark on the result.',
    'Load a video, choose an extraction mode, preview the frames, and download the ones you want. It works just as well for a single video screenshot as it does for hundreds of numbered images from a long clip.',
  ],
  formatsHeading: 'Choose the image format you actually need',
  formats: [
    {
      title: 'JPG',
      desc: 'Best when file size matters. Adjustable quality from 10% to 100%; 92% is a good default for web thumbnails and social posts.',
    },
    {
      title: 'PNG',
      desc: 'Lossless output for design work, documentation, or whenever you need every pixel of the original frame.',
    },
    {
      title: 'WebP',
      desc: 'Modern compression with a quality slider. Usually smaller than JPG at comparable visual quality.',
    },
    {
      title: 'ZIP',
      desc: 'Not a format, but the fastest way to download all selected frames at once, named _001, _002 and so on.',
    },
  ],
  usesHeading: 'What people use video-to-image extraction for',
  uses: [
    { title: 'Thumbnails and cover images', desc: 'Pull the strongest frame from a clip and use it as a video thumbnail or a social cover.' },
    { title: 'Screenshots for documentation', desc: 'Capture a precise moment from a tutorial, demo or bug recording without a watermark.' },
    { title: 'Design and moodboards', desc: 'Collect reference frames from film, motion graphics or product footage.' },
    { title: 'AI and dataset prep', desc: 'Sample frames at fixed intervals or a fixed FPS to build image sets for training and review.' },
    { title: 'Storyboards and long images', desc: 'Turn a sequence of frames into a storyboard or a continuous long image.' },
  ],
  stepsHeading: 'Three steps from video to images',
  steps: [
    { title: '1. Open your video', desc: 'Drag in an MP4, MOV, AVI or WebM file. It stays on your device — nothing is uploaded.' },
    { title: '2. Pick an extraction mode', desc: 'Use a time interval, every Nth frame, a fixed FPS, a time range, or an exact timestamp.' },
    { title: '3. Download your images', desc: 'Select the frames you want and export them one by one, or as a ZIP in JPG, PNG or WebP.' },
  ],
  faqHeading: 'Frequently asked questions',
  faqs: [
    { q: 'How do I convert video to JPG or PNG for free?', a: 'Open Vidtill, load your video, choose an extraction mode and pick JPG or PNG in the download dialog. There is no sign-up, and the images are generated locally in your browser.' },
    { q: 'Can I take a screenshot from a video at an exact time?', a: 'Yes. Use the Precise mode to enter a timestamp or frame number. That exact frame is captured and can be saved as an image.' },
    { q: 'Will converting video to images reduce quality?', a: 'PNG keeps the frame lossless. JPG and WebP are adjustable, so you can raise the quality slider when details matter more than file size.' },
    { q: 'Can I extract multiple frames at once?', a: 'Yes. Choose a time interval, every Nth frame or a fixed FPS, then select the frames you want and download them as a ZIP.' },
    { q: 'Does my video get uploaded to a server?', a: 'No. Decoding, extraction and export all happen in your browser. Your video never leaves your device, and there is no watermark on the output.' },
    { q: 'Which video formats are supported?', a: 'MP4, MOV, AVI and WebM. For the most reliable results in the browser, use H.264 MP4 or WebM.' },
  ],
  finalHeading: 'Ready to turn your video into images?',
  finalText: 'Open the studio, drop in a video, and have your first stills in seconds. No upload, no account, no watermark.',
  finalCta: 'Open the video studio',
  nav: { home: 'Home', app: 'Video studio', blog: 'Blog', about: 'About', privacy: 'Privacy' },
};

const zhCN: VideoToImagesContent = {
  title: '视频转图片工具 — 提取 JPG、PNG 与视频截图 | Vidtill',
  description: '在浏览器里把视频转成 JPG、PNG 或 WebP 图片：抽取视频帧、截取视频画面、批量下载 ZIP。不上传、无水印、无需注册。',
  badge: '免费 · 不上传 · 100% 本地',
  h1: '在浏览器里，把视频变成图片',
  subtitle: '支持 MP4、MOV、AVI、WebM，抽取视频帧并导出为 JPG、PNG 或 WebP。可以截任意时间点的画面，也可以批量导出带序号的图片，视频全程不上传。',
  ctaPrimary: '开始视频转图片',
  ctaSecondary: '了解使用方法',
  proof: [
    { title: '100% 本地', desc: '视频不离开设备：没有服务器、没有等待、没有账号。' },
    { title: '三种图片格式', desc: 'JPG 体积小、PNG 无损、WebP 压缩更现代。' },
    { title: '批量导出', desc: '选中多帧后一次性下载带序号的 ZIP 包。' },
    { title: '精确时间点', desc: '可以定位到具体时间点，甚至具体帧号。' },
  ],
  introHeading: '把视频里的画面存成图片，本来就该很简单',
  intro: [
    '不管你是在找视频转 JPG、MP4 转 PNG，还是只想给视频截一张干净无水印的图，本质都是同一件事：选定一个瞬间，把它保存成图片。Vidtill 在浏览器本地完成这一切，视频不上传，导出图片也没有水印。',
    '载入视频、选择抽帧模式、预览帧、下载需要的图片。截一张视频截图可以，从长视频里批量导出上百张带序号的图片也可以。',
  ],
  formatsHeading: '按需选择合适的图片格式',
  formats: [
    { title: 'JPG', desc: '更看重体积时选它。质量可在 10%–100% 调整，网页缩略图和社交配图用 92% 通常就够了。' },
    { title: 'PNG', desc: '无损输出，适合设计、文档，或需要保留原帧每个像素的场景。' },
    { title: 'WebP', desc: '带质量滑块的新一代压缩，同等观感下通常比 JPG 更小。' },
    { title: 'ZIP', desc: '不是格式，但它是把所有选中帧一次性打包下载最快的方式，文件名按 _001、_002 编号。' },
  ],
  usesHeading: '大家用视频转图片做什么',
  uses: [
    { title: '缩略图与封面', desc: '从片段里挑出最有代表性的一帧，做成视频封面或社媒配图。' },
    { title: '文档截图', desc: '从教程、演示或录屏里截取精确的画面，且不带水印。' },
    { title: '设计与灵感板', desc: '从影片、动态图形或产品素材里收集参考帧。' },
    { title: 'AI 与数据集准备', desc: '按固定间隔或固定 FPS 采样帧，构建训练或审核用的图片集。' },
    { title: '故事板与长图', desc: '把连续的帧拼成分镜故事板，或一张连续长图。' },
  ],
  stepsHeading: '从视频到图片，只需三步',
  steps: [
    { title: '1. 打开视频', desc: '拖入 MP4、MOV、AVI 或 WebM 文件。视频留在本地，不会上传。' },
    { title: '2. 选择抽帧模式', desc: '可按时间间隔、每 N 帧、固定 FPS、时间区间，或指定精确时间点。' },
    { title: '3. 下载图片', desc: '选中需要的帧，逐张导出，或以 JPG / PNG / WebP 打包成 ZIP。' },
  ],
  faqHeading: '常见问题',
  faqs: [
    { q: '怎么免费把视频转成 JPG 或 PNG？', a: '打开 Vidtill，载入视频，选择抽帧模式，在下载弹窗里选 JPG 或 PNG。无需注册，图片全部在浏览器本地生成。' },
    { q: '能截取视频里某个精确时间的画面吗？', a: '可以。用精确模式输入时间点或帧号，即可捕获那一帧并保存为图片。' },
    { q: '视频转图片会损失画质吗？', a: 'PNG 无损保留原始帧。JPG 和 WebP 可调质量，更在意细节时把质量滑块调高即可。' },
    { q: '能一次抽取多张图片吗？', a: '可以。选择时间间隔、每 N 帧或固定 FPS，然后选中需要的帧打包成 ZIP 下载。' },
    { q: '视频会上传到服务器吗？', a: '不会。解码、抽帧、导出都在浏览器内完成，视频不离开设备，导出图片也没有水印。' },
    { q: '支持哪些视频格式？', a: 'MP4、MOV、AVI 和 WebM。在浏览器里最稳妥的是 H.264 编码的 MP4 或 WebM。' },
  ],
  finalHeading: '准备好把视频变成图片了吗？',
  finalText: '打开工作台，拖入视频，几秒钟内就能拿到第一批静态图。不上传、不注册、无水印。',
  finalCta: '打开视频工作台',
  nav: { home: '首页', app: '视频工作台', blog: '博客', about: '关于', privacy: '隐私政策' },
};

const zhTW: VideoToImagesContent = {
  title: '影片轉圖片工具 — 擷取 JPG、PNG 與影片截圖 | Vidtill',
  description: '在瀏覽器裡把影片轉成 JPG、PNG 或 WebP 圖片：擷取影格、截取畫面、批次下載 ZIP。不上傳、無浮水印、無需註冊。',
  badge: '免費 · 不上傳 · 100% 本機',
  h1: '在瀏覽器裡，把影片變成圖片',
  subtitle: '支援 MP4、MOV、AVI、WebM，擷取影片影格並匯出為 JPG、PNG 或 WebP。可截取任意時間點畫面，也可批次匯出有序號的圖片，影片全程不上傳。',
  ctaPrimary: '開始影片轉圖片',
  ctaSecondary: '了解使用方法',
  proof: [
    { title: '100% 本機', desc: '影片不離開裝置：沒有伺服器、沒有等待、沒有帳號。' },
    { title: '三種圖片格式', desc: 'JPG 體積小、PNG 無損、WebP 壓縮更現代。' },
    { title: '批次匯出', desc: '選取多幀後一次下載有序號的 ZIP 檔。' },
    { title: '精確時間點', desc: '可定位到具體時間點，甚至具體幀號。' },
  ],
  introHeading: '把影片裡的畫面存成圖片，本來就該很簡單',
  intro: [
    '不管你是在找影片轉 JPG、MP4 轉 PNG，還是只想替影片截一張乾淨無浮水印的圖，本質都是同一件事：選定一個瞬間，把它存成圖片。Vidtill 在瀏覽器本機完成這一切，影片不上傳，匯出圖片也沒有浮水印。',
    '載入影片、選擇擷取模式、預覽影格、下載需要的圖片。截一張影片截圖可以，從長影片裡批次匯出上百張有序號的圖片也可以。',
  ],
  formatsHeading: '依需求選擇合適的圖片格式',
  formats: [
    { title: 'JPG', desc: '更重視體積時選它。品質可在 10%–100% 調整，網頁縮圖與社群配圖用 92% 通常就夠了。' },
    { title: 'PNG', desc: '無損輸出，適合設計、文件，或需要保留原幀每個像素的場景。' },
    { title: 'WebP', desc: '帶品質滑桿的新一代壓縮，同等觀感下通常比 JPG 更小。' },
    { title: 'ZIP', desc: '不是格式，但它是把所有選取影格一次打包下載最快的方式，檔名按 _001、_002 編號。' },
  ],
  usesHeading: '大家用影片轉圖片做什麼',
  uses: [
    { title: '縮圖與封面', desc: '從片段裡挑出最有代表性的一幀，做成影片封面或社群配圖。' },
    { title: '文件截圖', desc: '從教學、示範或錄影裡截取精確畫面，且不含浮水印。' },
    { title: '設計與情緒板', desc: '從影片、動態圖形或產品素材裡收集參考影格。' },
    { title: 'AI 與資料集準備', desc: '按固定間隔或固定 FPS 取樣影格，建立訓練或審核用的圖片集。' },
    { title: '故事板與長圖', desc: '把連續的影格拼成分鏡故事板，或一張連續長圖。' },
  ],
  stepsHeading: '從影片到圖片，只要三步',
  steps: [
    { title: '1. 開啟影片', desc: '拖入 MP4、MOV、AVI 或 WebM 檔案。影片留在本地，不會上傳。' },
    { title: '2. 選擇擷取模式', desc: '可依時間間隔、每 N 幀、固定 FPS、時間區間，或指定精確時間點。' },
    { title: '3. 下載圖片', desc: '選取需要的影格，逐張匯出，或以 JPG / PNG / WebP 打包成 ZIP。' },
  ],
  faqHeading: '常見問題',
  faqs: [
    { q: '怎麼免費把影片轉成 JPG 或 PNG？', a: '開啟 Vidtill，載入影片，選擇擷取模式，在下載對話框選 JPG 或 PNG。無需註冊，圖片全部在瀏覽器本機產生。' },
    { q: '能截取影片裡某個精確時間的畫面嗎？', a: '可以。用精確模式輸入時間點或幀號，即可擷取那一幀並存成圖片。' },
    { q: '影片轉圖片會損失畫質嗎？', a: 'PNG 無損保留原始影格。JPG 和 WebP 可調品質，更在意細節時把品質滑桿調高即可。' },
    { q: '能一次擷取多張圖片嗎？', a: '可以。選擇時間間隔、每 N 幀或固定 FPS，然後選取需要的影格打包成 ZIP 下載。' },
    { q: '影片會上傳到伺服器嗎？', a: '不會。解碼、擷取、匯出都在瀏覽器內完成，影片不離開裝置，匯出圖片也沒有浮水印。' },
    { q: '支援哪些影片格式？', a: 'MP4、MOV、AVI 和 WebM。在瀏覽器裡最穩妥的是 H.264 編碼的 MP4 或 WebM。' },
  ],
  finalHeading: '準備好把影片變成圖片了嗎？',
  finalText: '開啟工作台，拖入影片，幾秒內就能取得第一批靜態圖。不上傳、不註冊、無浮水印。',
  finalCta: '開啟影片工作台',
  nav: { home: '首頁', app: '影片工作台', blog: '部落格', about: '關於', privacy: '隱私權政策' },
};

const ja: VideoToImagesContent = {
  title: '動画を画像に変換 — JPG・PNG・スクリーンショットを抽出 | Vidtill',
  description: 'ブラウザで動画を JPG、PNG、WebP 画像に変換。フレームを抽出し、動画からスクリーンショットを撮って、静止画や ZIP をダウンロード。アップロード不要、透かしなし、登録不要。',
  badge: '無料 · アップロード不要 · 100% ローカル',
  h1: 'ブラウザで動画を画像に変換',
  subtitle: 'MP4、MOV、AVI、WebM からフレームを抽出し、JPG、PNG、WebP で保存。正確なタイムスタンプでスクリーンショットも撮れます。動画は一切アップロードされません。',
  ctaPrimary: '動画を画像に変換',
  ctaSecondary: '使い方を見る',
  proof: [
    { title: '100% ローカル', desc: '動画は端末から出ません。サーバーも待ち時間もアカウントも不要です。' },
    { title: '3 つの画像形式', desc: '小さめの JPG、無損の PNG、モダンな圧縮の WebP。' },
    { title: '一括書き出し', desc: '複数フレームを選んで、番号付き ZIP にまとめてダウンロード。' },
    { title: '正確な時間指定', desc: '必要なフレームを 1 フレーム単位で取得できます。' },
  ],
  introHeading: '動画から静止画を取り出す、もっと簡単な方法',
  intro: [
    '動画を JPG に変換したい、MP4 を PNG にしたい、あるいは動画のスクリーンショットをきれいに撮りたい——目的は同じです。瞬間を選んで画像として保存すること。Vidtill はそれをブラウザ内で行うため、アップロードも透かしもありません。',
    '動画を読み込み、抽出モードを選び、フレームをプレビューして、必要なものをダウンロード。1 枚のスクリーンショットでも、長い動画から数百枚の番号付き画像でも対応できます。',
  ],
  formatsHeading: '必要な画像形式を選ぶ',
  formats: [
    { title: 'JPG', desc: 'ファイルサイズを重視する場合に。品質は 10%～100% で調整可能。Web サムネイルや SNS 投稿なら 92% が目安です。' },
    { title: 'PNG', desc: 'デザインやドキュメント向けの無損出力。元フレームのピクセルをそのまま残します。' },
    { title: 'WebP', desc: '品質スライダー付きの新しい圧縮形式。同じ見た目でも JPG より小さくなります。' },
    { title: 'ZIP', desc: '形式ではありませんが、選択したフレームを一括ダウンロードする最速の方法です。_001、_002 のように番号が付きます。' },
  ],
  usesHeading: '動画を画像にする主な用途',
  uses: [
    { title: 'サムネイルとカバー画像', desc: '動画から一番良いフレームを抜き出し、サムネイルや SNS のカバーに。' },
    { title: 'ドキュメント用スクリーンショット', desc: 'チュートリアルやデモ、バグ録画から正確な瞬間を透かしなしで保存。' },
    { title: 'デザインとムードボード', desc: '映画、モーショングラフィックス、製品映像から参考フレームを集める。' },
    { title: 'AI とデータセット作成', desc: '一定間隔や固定 FPS でフレームを抽出し、学習・レビュー用の画像セットを作る。' },
    { title: 'ストーリーボードと長尺画像', desc: '連続フレームをストーリーボードや 1 枚の長い画像にまとめる。' },
  ],
  stepsHeading: '動画から画像まで 3 ステップ',
  steps: [
    { title: '1. 動画を開く', desc: 'MP4、MOV、AVI、WebM をドラッグ＆ドロップ。ファイルは端末内に留まり、アップロードされません。' },
    { title: '2. 抽出モードを選ぶ', desc: '時間間隔、N フレームごと、固定 FPS、時間範囲、正確なタイムスタンプから選択。' },
    { title: '3. 画像をダウンロード', desc: '必要なフレームを選び、1 枚ずつ、または JPG / PNG / WebP の ZIP で書き出す。' },
  ],
  faqHeading: 'よくある質問',
  faqs: [
    { q: '動画を無料で JPG や PNG に変換するには？', a: 'Vidtill を開いて動画を読み込み、抽出モードを選び、ダウンロード画面で JPG または PNG を指定。登録は不要で、画像はブラウザ内で生成されます。' },
    { q: '動画の正確な時間の画面を撮れますか？', a: 'はい。正確モードでタイムスタンプやフレーム番号を入力すると、そのフレームを画像として保存できます。' },
    { q: '動画を画像にすると画質は落ちますか？', a: 'PNG は無損です。JPG と WebP は品質を調整できるので、サイズより詳細を重視するならスライダーを上げてください。' },
    { q: '複数のフレームを一度に抽出できますか？', a: 'はい。時間間隔、N フレームごと、固定 FPS を選び、必要なフレームを選んで ZIP でダウンロードできます。' },
    { q: '動画はサーバーにアップロードされますか？', a: 'いいえ。デコードも抽出も書き出しもブラウザ内で行われ、動画は端末から出ません。出力に透かしもありません。' },
    { q: '対応している動画形式は？', a: 'MP4、MOV、AVI、WebM です。ブラウザで最も安定するのは H.264 の MP4 または WebM です。' },
  ],
  finalHeading: '動画を画像に変換してみませんか？',
  finalText: 'スタジオを開いて動画をドロップするだけで、数秒で最初の静止画が手に入ります。アップロードも登録も透かしもありません。',
  finalCta: '動画スタジオを開く',
  nav: { home: 'ホーム', app: '動画スタジオ', blog: 'ブログ', about: '概要', privacy: 'プライバシー' },
};

const ko: VideoToImagesContent = {
  title: '동영상 to 이미지 변환기 — JPG, PNG, 스크린샷 추출 | Vidtill',
  description: '브라우저에서 동영상을 JPG, PNG, WebP 이미지로 변환하세요. 프레임을 추출하고 동영상 스크린샷을 찍어 이미지나 ZIP으로 다운로드. 업로드 없음, 워터마크 없음, 가입 불필요.',
  badge: '무료 · 업로드 없음 · 100% 로컬',
  h1: '브라우저에서 동영상을 이미지로 변환',
  subtitle: 'MP4, MOV, AVI, WebM에서 프레임을 추출해 JPG, PNG, WebP로 저장하세요. 정확한 시간 지점의 스크린샷도 찍을 수 있고, 동영상은 절대 업로드되지 않습니다.',
  ctaPrimary: '동영상을 이미지로 변환',
  ctaSecondary: '사용 방법 보기',
  proof: [
    { title: '100% 로컬', desc: '동영상이 기기를 떠나지 않습니다. 서버, 대기, 계정이 모두 필요 없습니다.' },
    { title: '세 가지 이미지 형식', desc: '작은 파일은 JPG, 무손실은 PNG, 최신 압축은 WebP.' },
    { title: '일괄 내보내기', desc: '여러 프레임을 선택해 번호가 붙은 ZIP으로 한 번에 다운로드.' },
    { title: '정확한 시간 지정', desc: '필요한 프레임을 한 프레임 단위로 정확히 가져옵니다.' },
  ],
  introHeading: '동영상에서 정지 이미지를 얻는 더 쉬운 방법',
  intro: [
    '동영상을 JPG로 바꾸려는 분이든, MP4를 PNG로 만들려는 분이든, 동영상 스크린샷을 깔끔하게 찍으려는 분이든 작업은 같습니다. 순간을 골라 이미지로 저장하는 것. Vidtill은 이를 브라우저에서 처리하므로 업로드도 워터마크도 없습니다.',
    '동영상을 열고 추출 모드를 선택한 뒤 프레임을 미리 보고 필요한 것을 다운로드하세요. 스크린샷 한 장부터 긴 동영상에서 수백 장의 번호 붙은 이미지까지 모두 가능합니다.',
  ],
  formatsHeading: '실제로 필요한 이미지 형식 선택',
  formats: [
    { title: 'JPG', desc: '파일 크기가 중요할 때 적합합니다. 품질을 10%~100%로 조절할 수 있으며 웹 썸네일과 SNS 게시물은 92%면 충분합니다.' },
    { title: 'PNG', desc: '디자인과 문서에 적합한 무손실 출력. 원본 프레임의 픽셀을 그대로 보존합니다.' },
    { title: 'WebP', desc: '품질 슬라이더가 있는 최신 압축 형식. 비슷한 화질에서 JPG보다 보통 작습니다.' },
    { title: 'ZIP', desc: '형식은 아니지만 선택한 프레임을 한 번에 받는 가장 빠른 방법입니다. _001, _002처럼 번호가 붙습니다.' },
  ],
  usesHeading: '동영상 이미지 추출 활용 예시',
  uses: [
    { title: '썸네일과 커버 이미지', desc: '클립에서 가장 좋은 프레임을 골라 동영상 썸네일이나 SNS 커버로 사용.' },
    { title: '문서용 스크린샷', desc: '튜토리얼, 데모, 버그 녹화에서 정확한 순간을 워터마크 없이 캡처.' },
    { title: '디자인과 무드보드', desc: '영화, 모션 그래픽, 제품 영상에서 참고 프레임을 모으기.' },
    { title: 'AI 및 데이터셋 준비', desc: '일정 간격이나 고정 FPS로 프레임을 추출해 학습·검토용 이미지 세트 만들기.' },
    { title: '스토리보드와 긴 이미지', desc: '연속 프레임을 스토리보드나 하나의 긴 이미지로 합치기.' },
  ],
  stepsHeading: '동영상에서 이미지까지 3단계',
  steps: [
    { title: '1. 동영상 열기', desc: 'MP4, MOV, AVI, WebM을 끌어다 놓으세요. 파일은 기기에 남고 업로드되지 않습니다.' },
    { title: '2. 추출 모드 선택', desc: '시간 간격, N번째 프레임, 고정 FPS, 시간 범위, 정확한 타임스탬프 중 선택.' },
    { title: '3. 이미지 다운로드', desc: '원하는 프레임을 골라 개별 저장하거나 JPG / PNG / WebP ZIP으로 내보내기.' },
  ],
  faqHeading: '자주 묻는 질문',
  faqs: [
    { q: '동영상을 무료로 JPG나 PNG로 변환하려면?', a: 'Vidtill을 열고 동영상을 불러온 뒤 추출 모드를 선택하고 다운로드 창에서 JPG 또는 PNG를 고르세요. 가입은 필요 없고 이미지는 브라우저에서 생성됩니다.' },
    { q: '동영상에서 정확한 시간의 화면을 캡처할 수 있나요?', a: '네. 정확 모드에 타임스탬프나 프레임 번호를 입력하면 해당 프레임을 이미지로 저장할 수 있습니다.' },
    { q: '동영상을 이미지로 변환하면 화질이 떨어지나요?', a: 'PNG는 무손실입니다. JPG와 WebP는 품질 조절이 가능하므로 파일 크기보다 디테일이 중요하면 슬라이더를 높이세요.' },
    { q: '여러 프레임을 한 번에 추출할 수 있나요?', a: '네. 시간 간격, N번째 프레임, 고정 FPS를 선택한 뒤 원하는 프레임을 골라 ZIP으로 다운로드하면 됩니다.' },
    { q: '동영상이 서버에 업로드되나요?', a: '아니요. 디코딩, 추출, 내보내기가 모두 브라우저에서 이루어져 동영상이 기기를 떠나지 않으며 결과물에 워터마크도 없습니다.' },
    { q: '지원하는 동영상 형식은?', a: 'MP4, MOV, AVI, WebM입니다. 브라우저에서 가장 안정적인 것은 H.264 MP4 또는 WebM입니다.' },
  ],
  finalHeading: '동영상을 이미지로 변환할 준비가 되셨나요?',
  finalText: '스튜디오를 열고 동영상을 넣으면 몇 초 만에 첫 정지 이미지를 얻을 수 있습니다. 업로드, 가입, 워터마크가 없습니다.',
  finalCta: '동영상 스튜디오 열기',
  nav: { home: '홈', app: '동영상 스튜디오', blog: '블로그', about: '소개', privacy: '개인정보' },
};

const fr: VideoToImagesContent = {
  title: "Convertisseur vidéo en images — Extraire JPG, PNG et captures | Vidtill",
  description: "Convertissez une vidéo en images JPG, PNG ou WebP dans votre navigateur. Extrayez des images, capturez des écrans de vidéo et téléchargez des fichiers ou un ZIP — sans envoi, sans filigrane, sans inscription.",
  badge: "Gratuit · Sans envoi · 100 % local",
  h1: "Transformez vos vidéos en images, dans le navigateur",
  subtitle: "Extrayez des images de MP4, MOV, AVI ou WebM et téléchargez-les en JPG, PNG ou WebP. Prenez une capture à un instant précis ou convertissez un clip en une série d'images numérotées — rien n'est envoyé en ligne.",
  ctaPrimary: "Convertir la vidéo en images",
  ctaSecondary: "Voir comment ça marche",
  proof: [
    { title: "100 % local", desc: "Votre vidéo ne quitte jamais votre appareil : aucun serveur, aucune attente, aucun compte." },
    { title: "Trois formats d'image", desc: "JPG pour la taille, PNG pour la qualité sans perte, WebP pour une compression moderne." },
    { title: "Export par lot", desc: "Sélectionnez plusieurs images et téléchargez-les dans un seul ZIP numéroté." },
    { title: "Instants précis", desc: "Récupérez exactement l'image voulue, jusqu'au numéro de trame." },
  ],
  introHeading: "Une façon plus simple d'extraire des images d'une vidéo",
  intro: [
    "Vous cherchez un convertisseur vidéo en JPG, un outil MP4 en PNG ou simplement une capture propre sans filigrane ? La tâche reste la même : choisir un instant et l'enregistrer en image. Vidtill le fait localement dans votre navigateur, sans envoi ni filigrane.",
    "Chargez une vidéo, choisissez un mode d'extraction, prévisualisez les images et téléchargez celles qui vous intéressent. Une seule capture ou des centaines d'images numérotées : cela fonctionne pareil.",
  ],
  formatsHeading: "Choisissez le format dont vous avez vraiment besoin",
  formats: [
    { title: "JPG", desc: "Idéal quand la taille compte. Qualité réglable de 10 % à 100 % ; 92 % convient aux miniatures web et aux réseaux sociaux." },
    { title: "PNG", desc: "Sortie sans perte pour le design, la documentation ou lorsque chaque pixel de la trame d'origine compte." },
    { title: "WebP", desc: "Compression moderne avec curseur de qualité. Souvent plus léger que le JPG à qualité visuelle équivalente." },
    { title: "ZIP", desc: "Pas un format, mais le moyen le plus rapide de récupérer toutes les images sélectionnées, nommées _001, _002, etc." },
  ],
  usesHeading: "Ce qu'on fait de l'extraction d'images vidéo",
  uses: [
    { title: "Miniatures et couvertures", desc: "Choisissez la meilleure trame d'un clip pour en faire une vignette ou une couverture sociale." },
    { title: "Captures pour la documentation", desc: "Capturez un instant précis d'un tutoriel, d'une démo ou d'un rapport de bug, sans filigrane." },
    { title: "Design et moodboards", desc: "Rassemblez des trames de référence tirées de films, de motion design ou de vidéos produit." },
    { title: "IA et préparation de jeux de données", desc: "Échantillonnez des trames à intervalle fixe ou en FPS constant pour créer des ensembles d'images." },
    { title: "Storyboards et images longues", desc: "Transformez une suite de trames en storyboard ou en une longue image continue." },
  ],
  stepsHeading: "Trois étapes de la vidéo aux images",
  steps: [
    { title: "1. Ouvrez votre vidéo", desc: "Glissez un MP4, MOV, AVI ou WebM. Le fichier reste sur votre appareil, rien n'est envoyé." },
    { title: "2. Choisissez le mode", desc: "Intervalle de temps, toutes les N trames, FPS fixe, plage temporelle ou horodatage précis." },
    { title: "3. Téléchargez vos images", desc: "Sélectionnez les trames voulues et exportez-les une par une ou en ZIP JPG, PNG ou WebP." },
  ],
  faqHeading: "Questions fréquentes",
  faqs: [
    { q: "Comment convertir gratuitement une vidéo en JPG ou PNG ?", a: "Ouvrez Vidtill, chargez votre vidéo, choisissez un mode d'extraction puis JPG ou PNG dans la fenêtre de téléchargement. Aucune inscription : les images sont générées dans votre navigateur." },
    { q: "Puis-je capturer un instant précis de la vidéo ?", a: "Oui. Le mode Précis permet de saisir un horodatage ou un numéro de trame. Cette trame est alors capturée et enregistrable en image." },
    { q: "La conversion réduit-elle la qualité ?", a: "Le PNG conserve la trame sans perte. JPG et WebP sont réglables : augmentez la qualité quand le détail prime sur la taille." },
    { q: "Puis-je extraire plusieurs trames à la fois ?", a: "Oui. Choisissez un intervalle, toutes les N trames ou un FPS fixe, sélectionnez les trames voulues et téléchargez-les en ZIP." },
    { q: "Ma vidéo est-elle envoyée à un serveur ?", a: "Non. Le décodage, l'extraction et l'export ont lieu dans le navigateur. Votre vidéo ne quitte pas l'appareil et le résultat n'a pas de filigrane." },
    { q: "Quels formats vidéo sont pris en charge ?", a: "MP4, MOV, AVI et WebM. Pour plus de fiabilité dans le navigateur, utilisez un MP4 H.264 ou un WebM." },
  ],
  finalHeading: "Prêt à transformer votre vidéo en images ?",
  finalText: "Ouvrez l'atelier, déposez une vidéo et obtenez vos premières images en quelques secondes. Sans envoi, sans compte, sans filigrane.",
  finalCta: "Ouvrir l'atelier vidéo",
  nav: { home: "Accueil", app: "Atelier vidéo", blog: "Blog", about: "À propos", privacy: "Confidentialité" },
};

const de: VideoToImagesContent = {
  title: "Video zu Bildern Konverter — JPG, PNG & Screenshots extrahieren | Vidtill",
  description: "Konvertiere Videos im Browser in JPG-, PNG- oder WebP-Bilder. Extrahiere Frames, mache Screenshots vom Video und lade Einzelbilder oder ein ZIP herunter — ohne Upload, ohne Wasserzeichen, ohne Registrierung.",
  badge: "Kostenlos · Kein Upload · 100 % lokal",
  h1: "Videos im Browser in Bilder verwandeln",
  subtitle: "Extrahiere Frames aus MP4, MOV, AVI oder WebM und speichere sie als JPG, PNG oder WebP. Mache einen Screenshot an einem exakten Zeitpunkt oder verwandle ein Video in eine Reihe nummerierter Bilder — nichts wird hochgeladen.",
  ctaPrimary: "Video in Bilder konvertieren",
  ctaSecondary: "So funktioniert es",
  proof: [
    { title: "100 % lokal", desc: "Dein Video verlässt das Gerät nie — kein Server, kein Warten, kein Konto." },
    { title: "Drei Bildformate", desc: "JPG für kleine Dateien, PNG verlustfrei, WebP für moderne Kompression." },
    { title: "Stapel-Export", desc: "Mehrere Frames auswählen und gemeinsam als nummeriertes ZIP herunterladen." },
    { title: "Exakte Zeitpunkte", desc: "Hol dir genau das Frame, das du brauchst, bis auf die einzelne Framenummer." },
  ],
  introHeading: "Ein einfacher Weg, Standbilder aus Videos zu machen",
  intro: [
    "Ob du einen Video-zu-JPG-Konverter, ein MP4-zu-PNG-Tool oder einfach einen sauberen Screenshot ohne Wasserzeichen suchst: Die Aufgabe ist dieselbe. Einen Moment auswählen und als Bild speichern. Vidtill macht das lokal im Browser — ohne Upload und ohne Wasserzeichen.",
    "Lade ein Video, wähle einen Extraktionsmodus, sieh dir die Frames an und lade die gewünschten herunter. Das funktioniert für einen einzelnen Screenshot genauso wie für hunderte nummerierter Bilder aus einem langen Clip.",
  ],
  formatsHeading: "Wähle das Bildformat, das du wirklich brauchst",
  formats: [
    { title: "JPG", desc: "Ideal, wenn Dateigröße zählt. Qualität von 10 % bis 100 % einstellbar; 92 % genügt für Web-Thumbnails und Social Posts." },
    { title: "PNG", desc: "Verlustfreie Ausgabe für Design, Dokumentation oder wenn jedes Pixel des Originalframes zählt." },
    { title: "WebP", desc: "Moderne Kompression mit Qualitätsregler. Meist kleiner als JPG bei vergleichbarer Bildqualität." },
    { title: "ZIP", desc: "Kein Format, aber der schnellste Weg, alle ausgewählten Frames auf einmal zu laden — benannt _001, _002 und so weiter." },
  ],
  usesHeading: "Wofür Video-zu-Bild-Extraktion genutzt wird",
  uses: [
    { title: "Thumbnails und Cover", desc: "Das stärkste Frame eines Clips auswählen und als Video-Thumbnail oder Social Cover nutzen." },
    { title: "Screenshots für Dokumentationen", desc: "Exakten Moment aus Tutorials, Demos oder Fehleraufzeichnungen ohne Wasserzeichen festhalten." },
    { title: "Design und Moodboards", desc: "Referenzframes aus Film, Motion Graphics oder Produktvideos sammeln." },
    { title: "KI und Datensätze", desc: "Frames in festen Intervallen oder mit fester FPS sampeln, um Bildsätze für Training und Prüfung zu bauen." },
    { title: "Storyboards und Lange Bilder", desc: "Eine Frame-Folge zu einem Storyboard oder einem durchgehenden Langbild zusammenfügen." },
  ],
  stepsHeading: "In drei Schritten vom Video zum Bild",
  steps: [
    { title: "1. Video öffnen", desc: "MP4, MOV, AVI oder WebM hineinziehen. Die Datei bleibt auf dem Gerät, nichts wird hochgeladen." },
    { title: "2. Extraktionsmodus wählen", desc: "Zeitintervall, jedes N-te Frame, feste FPS, Zeitbereich oder exakter Zeitstempel." },
    { title: "3. Bilder herunterladen", desc: "Gewünschte Frames auswählen und einzeln oder als ZIP in JPG, PNG oder WebP exportieren." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [
    { q: "Wie konvertiere ich ein Video kostenlos in JPG oder PNG?", a: "Vidtill öffnen, Video laden, Extraktionsmodus wählen und im Download-Dialog JPG oder PNG auswählen. Keine Anmeldung — die Bilder entstehen lokal im Browser." },
    { q: "Kann ich einen exakten Zeitpunkt aus dem Video screenshotten?", a: "Ja. Im Modus „Exakt“ Zeitstempel oder Framenummer eingeben. Dieses Frame wird erfasst und kann als Bild gespeichert werden." },
    { q: "Verliert die Konvertierung an Qualität?", a: "PNG bleibt verlustfrei. JPG und WebP sind einstellbar — erhöhe die Qualität, wenn Details wichtiger sind als Dateigröße." },
    { q: "Kann ich mehrere Frames gleichzeitig extrahieren?", a: "Ja. Zeitintervall, jedes N-te Frame oder feste FPS wählen, dann die gewünschten Frames markieren und als ZIP laden." },
    { q: "Wird mein Video auf einen Server hochgeladen?", a: "Nein. Dekodierung, Extraktion und Export laufen im Browser. Dein Video verlässt das Gerät nicht, und die Ausgabe hat kein Wasserzeichen." },
    { q: "Welche Videoformate werden unterstützt?", a: "MP4, MOV, AVI und WebM. Für die beste Browser-Kompatibilität H.264-MP4 oder WebM verwenden." },
  ],
  finalHeading: "Bereit, dein Video in Bilder zu verwandeln?",
  finalText: "Öffne das Studio, lege ein Video hinein und erhalte in Sekunden deine ersten Standbilder. Kein Upload, kein Konto, kein Wasserzeichen.",
  finalCta: "Video-Studio öffnen",
  nav: { home: "Start", app: "Video-Studio", blog: "Blog", about: "Über uns", privacy: "Datenschutz" },
};

const es: VideoToImagesContent = {
  title: "Convertidor de vídeo a imágenes — Extrae JPG, PNG y capturas | Vidtill",
  description: "Convierte vídeos a imágenes JPG, PNG o WebP en tu navegador. Extrae fotogramas, captura pantallas del vídeo y descarga imágenes o un ZIP — sin subir nada, sin marca de agua, sin registro.",
  badge: "Gratis · Sin subir · 100 % local",
  h1: "Convierte vídeos en imágenes, en tu navegador",
  subtitle: "Extrae fotogramas de MP4, MOV, AVI o WebM y descárgalos en JPG, PNG o WebP. Captura una imagen en un instante exacto o convierte un clip en una serie de imágenes numeradas: nada se sube a ningún servidor.",
  ctaPrimary: "Convertir vídeo a imágenes",
  ctaSecondary: "Ver cómo funciona",
  proof: [
    { title: "100 % local", desc: "Tu vídeo nunca sale del dispositivo: sin servidor, sin esperas, sin cuenta." },
    { title: "Tres formatos de imagen", desc: "JPG para tamaño reducido, PNG sin pérdida, WebP para compresión moderna." },
    { title: "Exportación por lotes", desc: "Selecciona varios fotogramas y descárgalos juntos en un ZIP numerado." },
    { title: "Instantes exactos", desc: "Consigue justo el fotograma que necesitas, incluso por número de fotograma." },
  ],
  introHeading: "Una forma más sencilla de sacar imágenes de un vídeo",
  intro: [
    "Ya sea que busques un convertidor de vídeo a JPG, una herramienta de MP4 a PNG o simplemente una captura limpia y sin marca de agua, la tarea es la misma: elegir un momento y guardarlo como imagen. Vidtill lo hace en tu navegador, sin subida y sin marca de agua.",
    "Carga un vídeo, elige un modo de extracción, previsualiza los fotogramas y descarga los que quieras. Funciona igual para una sola captura que para cientos de imágenes numeradas de un clip largo.",
  ],
  formatsHeading: "Elige el formato de imagen que realmente necesitas",
  formats: [
    { title: "JPG", desc: "Ideal cuando importa el tamaño. Calidad ajustable del 10 % al 100 %; el 92 % suele bastar para miniaturas web y redes sociales." },
    { title: "PNG", desc: "Salida sin pérdida para diseño, documentación o cuando necesitas cada píxel del fotograma original." },
    { title: "WebP", desc: "Compresión moderna con control de calidad. Normalmente más pequeño que JPG con calidad visual similar." },
    { title: "ZIP", desc: "No es un formato, pero es la forma más rápida de descargar todos los fotogramas elegidos, con nombres _001, _002, etc." },
  ],
  usesHeading: "Para qué se usa la extracción de imágenes de vídeo",
  uses: [
    { title: "Miniaturas e imágenes de portada", desc: "Toma el mejor fotograma de un clip y úsalo como miniatura o portada social." },
    { title: "Capturas para documentación", desc: "Captura un momento exacto de un tutorial, demo o grabación de errores sin marca de agua." },
    { title: "Diseño y moodboards", desc: "Recopila fotogramas de referencia de películas, motion graphics o vídeos de producto." },
    { title: "IA y preparación de datasets", desc: "Muestrea fotogramas a intervalos fijos o con FPS constante para crear conjuntos de imágenes." },
    { title: "Storyboards e imágenes largas", desc: "Convierte una secuencia de fotogramas en un storyboard o en una imagen continua." },
  ],
  stepsHeading: "Tres pasos del vídeo a las imágenes",
  steps: [
    { title: "1. Abre tu vídeo", desc: "Arrastra un MP4, MOV, AVI o WebM. El archivo se queda en tu dispositivo y no se sube." },
    { title: "2. Elige el modo de extracción", desc: "Intervalo de tiempo, cada N fotogramas, FPS fijo, rango temporal o marca de tiempo exacta." },
    { title: "3. Descarga tus imágenes", desc: "Selecciona los fotogramas y expórtalos uno a uno o en ZIP JPG, PNG o WebP." },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [
    { q: "¿Cómo convierto un vídeo a JPG o PNG gratis?", a: "Abre Vidtill, carga el vídeo, elige un modo de extracción y selecciona JPG o PNG en el diálogo de descarga. No hay registro: las imágenes se generan en tu navegador." },
    { q: "¿Puedo capturar un instante exacto del vídeo?", a: "Sí. Usa el modo Preciso e introduce una marca de tiempo o un número de fotograma. Ese fotograma se captura y se guarda como imagen." },
    { q: "¿La conversión reduce la calidad?", a: "PNG conserva el fotograma sin pérdida. JPG y WebP son ajustables: sube la calidad cuando el detalle importe más que el tamaño." },
    { q: "¿Puedo extraer varios fotogramas a la vez?", a: "Sí. Elige intervalo de tiempo, cada N fotogramas o FPS fijo, selecciona los que quieras y descárgalos en ZIP." },
    { q: "¿Mi vídeo se sube a un servidor?", a: "No. La decodificación, extracción y exportación ocurren en el navegador. Tu vídeo no sale del dispositivo y la salida no tiene marca de agua." },
    { q: "¿Qué formatos de vídeo se admiten?", a: "MP4, MOV, AVI y WebM. Para mayor fiabilidad en el navegador, usa MP4 H.264 o WebM." },
  ],
  finalHeading: "¿Listo para convertir tu vídeo en imágenes?",
  finalText: "Abre el estudio, arrastra un vídeo y obtén tus primeras imágenes en segundos. Sin subida, sin cuenta, sin marca de agua.",
  finalCta: "Abrir el estudio de vídeo",
  nav: { home: "Inicio", app: "Estudio de vídeo", blog: "Blog", about: "Acerca de", privacy: "Privacidad" },
};

const pt: VideoToImagesContent = {
  title: "Conversor de vídeo em imagens — Extraia JPG, PNG e capturas | Vidtill",
  description: "Converta vídeo em imagens JPG, PNG ou WebP no navegador. Extraia quadros, capture telas do vídeo e baixe imagens ou um ZIP — sem upload, sem marca d'água, sem cadastro.",
  badge: "Grátis · Sem upload · 100% local",
  h1: "Transforme vídeo em imagens, no seu navegador",
  subtitle: "Extraia quadros de MP4, MOV, AVI ou WebM e baixe em JPG, PNG ou WebP. Capture uma tela em um instante exato ou transforme um clipe em várias imagens numeradas — nada é enviado para um servidor.",
  ctaPrimary: "Converter vídeo em imagens",
  ctaSecondary: "Ver como funciona",
  proof: [
    { title: "100% local", desc: "Seu vídeo nunca sai do dispositivo — sem servidor, sem espera, sem conta." },
    { title: "Três formatos de imagem", desc: "JPG para arquivos menores, PNG sem perdas, WebP para compressão moderna." },
    { title: "Exportação em lote", desc: "Selecione vários quadros e baixe todos juntos em um ZIP numerado." },
    { title: "Instantes exatos", desc: "Pegue exatamente o quadro necessário, até pelo número do quadro." },
  ],
  introHeading: "Um jeito mais simples de tirar imagens de um vídeo",
  intro: [
    "Se você chegou procurando um conversor de vídeo para JPG, uma ferramenta de MP4 para PNG ou apenas uma captura limpa sem marca d'água, a tarefa é a mesma: escolher um momento e salvá-lo como imagem. O Vidtill faz isso no navegador, sem upload e sem marca d'água.",
    "Carregue um vídeo, escolha o modo de extração, visualize os quadros e baixe os que quiser. Funciona tanto para uma única captura quanto para centenas de imagens numeradas de um clipe longo.",
  ],
  formatsHeading: "Escolha o formato de imagem de que você realmente precisa",
  formats: [
    { title: "JPG", desc: "Melhor quando o tamanho importa. Qualidade ajustável de 10% a 100%; 92% costuma bastar para miniaturas e postagens em redes sociais." },
    { title: "PNG", desc: "Saída sem perdas para design, documentação ou quando cada pixel do quadro original importa." },
    { title: "WebP", desc: "Compressão moderna com controle de qualidade. Geralmente menor que o JPG com qualidade visual parecida." },
    { title: "ZIP", desc: "Não é um formato, mas é a forma mais rápida de baixar todos os quadros selecionados, nomeados _001, _002 e assim por diante." },
  ],
  usesHeading: "Para que serve a extração de imagens de vídeo",
  uses: [
    { title: "Miniaturas e capas", desc: "Escolha o melhor quadro de um clipe e use como miniatura ou capa de rede social." },
    { title: "Capturas para documentação", desc: "Capture um momento exato de um tutorial, demonstração ou gravação de bug sem marca d'água." },
    { title: "Design e moodboards", desc: "Colete quadros de referência de filmes, motion graphics ou vídeos de produto." },
    { title: "IA e preparação de datasets", desc: "Amostre quadros em intervalos fixos ou FPS constante para montar conjuntos de imagens." },
    { title: "Storyboards e imagens longas", desc: "Transforme uma sequência de quadros em um storyboard ou em uma imagem contínua." },
  ],
  stepsHeading: "Três passos do vídeo às imagens",
  steps: [
    { title: "1. Abra seu vídeo", desc: "Arraste um MP4, MOV, AVI ou WebM. O arquivo fica no dispositivo e não é enviado." },
    { title: "2. Escolha o modo de extração", desc: "Intervalo de tempo, a cada N quadros, FPS fixo, faixa de tempo ou timestamp exato." },
    { title: "3. Baixe suas imagens", desc: "Selecione os quadros desejados e exporte um a um ou em ZIP JPG, PNG ou WebP." },
  ],
  faqHeading: "Perguntas frequentes",
  faqs: [
    { q: "Como converter vídeo em JPG ou PNG grátis?", a: "Abra o Vidtill, carregue o vídeo, escolha um modo de extração e selecione JPG ou PNG na janela de download. Não há cadastro: as imagens são geradas no navegador." },
    { q: "Posso capturar um instante exato do vídeo?", a: "Sim. Use o modo Preciso e informe um timestamp ou número de quadro. Esse quadro é capturado e pode ser salvo como imagem." },
    { q: "Converter vídeo em imagem perde qualidade?", a: "O PNG mantém o quadro sem perdas. JPG e WebP são ajustáveis: aumente a qualidade quando o detalhe importar mais que o tamanho." },
    { q: "Posso extrair vários quadros de uma vez?", a: "Sim. Escolha intervalo de tempo, a cada N quadros ou FPS fixo, selecione os quadros e baixe em ZIP." },
    { q: "Meu vídeo é enviado a um servidor?", a: "Não. Decodificação, extração e exportação acontecem no navegador. Seu vídeo não sai do dispositivo e a saída não tem marca d'água." },
    { q: "Quais formatos de vídeo são suportados?", a: "MP4, MOV, AVI e WebM. Para maior compatibilidade no navegador, use MP4 H.264 ou WebM." },
  ],
  finalHeading: "Pronto para transformar seu vídeo em imagens?",
  finalText: "Abra o estúdio, solte um vídeo e tenha suas primeiras imagens em segundos. Sem upload, sem conta, sem marca d'água.",
  finalCta: "Abrir o estúdio de vídeo",
  nav: { home: "Início", app: "Estúdio de vídeo", blog: "Blog", about: "Sobre", privacy: "Privacidade" },
};

const it: VideoToImagesContent = {
  title: "Convertitore video in immagini — Estrai JPG, PNG e screenshot | Vidtill",
  description: "Converti un video in immagini JPG, PNG o WebP nel browser. Estrai fotogrammi, cattura schermate dal video e scarica immagini o un ZIP — senza upload, senza filigrana, senza registrazione.",
  badge: "Gratis · Nessun upload · 100% locale",
  h1: "Trasforma i video in immagini, nel browser",
  subtitle: "Estrai fotogrammi da MP4, MOV, AVI o WebM e salvali come JPG, PNG o WebP. Cattura una schermata in un istante preciso oppure trasforma un clip in una serie di immagini numerate: nulla viene caricato online.",
  ctaPrimary: "Converti video in immagini",
  ctaSecondary: "Scopri come funziona",
  proof: [
    { title: "100% locale", desc: "Il tuo video non lascia mai il dispositivo: nessun server, nessuna attesa, nessun account." },
    { title: "Tre formati immagine", desc: "JPG per file piccoli, PNG senza perdita, WebP per compressione moderna." },
    { title: "Esportazione in blocco", desc: "Seleziona più fotogrammi e scaricali insieme in uno ZIP numerato." },
    { title: "Istanti esatti", desc: "Prendi esattamente il fotogramma che ti serve, fino al numero di fotogramma." },
  ],
  introHeading: "Un modo più semplice per ottenere immagini da un video",
  intro: [
    "Che tu sia alla ricerca di un convertitore video in JPG, di uno strumento MP4 in PNG o semplicemente di uno screenshot pulito senza filigrana, il compito è lo stesso: scegliere un momento e salvarlo come immagine. Vidtill lo fa nel browser, senza upload e senza filigrana.",
    "Carica un video, scegli una modalità di estrazione, visualizza i fotogrammi e scarica quelli che vuoi. Funziona sia per una singola schermata sia per centinaia di immagini numerate da un clip lungo.",
  ],
  formatsHeading: "Scegli il formato immagine che ti serve davvero",
  formats: [
    { title: "JPG", desc: "Ideale quando conta la dimensione. Qualità regolabile dal 10% al 100%; il 92% è un buon valore per miniature web e social." },
    { title: "PNG", desc: "Uscita senza perdita per design, documentazione o quando serve ogni pixel del fotogramma originale." },
    { title: "WebP", desc: "Compressione moderna con cursore di qualità. Di solito più piccolo del JPG a qualità visiva simile." },
    { title: "ZIP", desc: "Non è un formato, ma il modo più rapido per scaricare tutti i fotogrammi selezionati, denominati _001, _002 e così via." },
  ],
  usesHeading: "A cosa serve l'estrazione di immagini da video",
  uses: [
    { title: "Miniature e copertine", desc: "Prendi il fotogramma migliore di un clip e usalo come miniatura o copertina social." },
    { title: "Screenshot per documentazione", desc: "Cattura un momento preciso da tutorial, demo o registrazioni di bug senza filigrana." },
    { title: "Design e moodboard", desc: "Raccogli fotogrammi di riferimento da film, motion graphics o video di prodotto." },
    { title: "IA e preparazione di dataset", desc: "Campiona i fotogrammi a intervalli fissi o a FPS costante per creare insiemi di immagini." },
    { title: "Storyboard e immagini lunghe", desc: "Trasforma una sequenza di fotogrammi in uno storyboard o in un'unica immagine continua." },
  ],
  stepsHeading: "Tre passi dal video alle immagini",
  steps: [
    { title: "1. Apri il video", desc: "Trascina un MP4, MOV, AVI o WebM. Il file resta sul dispositivo e non viene caricato." },
    { title: "2. Scegli la modalità", desc: "Intervallo di tempo, ogni N fotogrammi, FPS fisso, intervallo temporale o timestamp esatto." },
    { title: "3. Scarica le immagini", desc: "Seleziona i fotogrammi voluti ed esportali singolarmente o in ZIP JPG, PNG o WebP." },
  ],
  faqHeading: "Domande frequenti",
  faqs: [
    { q: "Come convertire gratis un video in JPG o PNG?", a: "Apri Vidtill, carica il video, scegli una modalità di estrazione e seleziona JPG o PNG nella finestra di download. Nessuna registrazione: le immagini vengono generate nel browser." },
    { q: "Posso catturare un istante esatto del video?", a: "Sì. Usa la modalità Preciso e inserisci un timestamp o un numero di fotogramma. Quel fotogramma viene catturato e salvato come immagine." },
    { q: "La conversione riduce la qualità?", a: "Il PNG conserva il fotogramma senza perdita. JPG e WebP sono regolabili: alza la qualità quando i dettagli contano più della dimensione." },
    { q: "Posso estrarre più fotogrammi insieme?", a: "Sì. Scegli intervallo di tempo, ogni N fotogrammi o FPS fisso, seleziona i fotogrammi e scaricali in ZIP." },
    { q: "Il mio video viene caricato su un server?", a: "No. Decodifica, estrazione ed esportazione avvengono nel browser. Il video non lascia il dispositivo e l'output non ha filigrana." },
    { q: "Quali formati video sono supportati?", a: "MP4, MOV, AVI e WebM. Per la massima affidabilità nel browser, usa MP4 H.264 o WebM." },
  ],
  finalHeading: "Pronto a trasformare il tuo video in immagini?",
  finalText: "Apri lo studio, trascina un video e ottieni le prime immagini in pochi secondi. Nessun upload, nessun account, nessuna filigrana.",
  finalCta: "Apri lo studio video",
  nav: { home: "Home", app: "Studio video", blog: "Blog", about: "Chi siamo", privacy: "Privacy" },
};

export const videoToImagesContent: Record<string, VideoToImagesContent> = {
  en,
  'zh-CN': zhCN,
  'zh-TW': zhTW,
  ja,
  ko,
  fr,
  de,
  es,
  pt,
  it,
};

/** 缺失语言回退到英文，避免页面出现字面量键名 */
export function getVideoToImagesContent(lang: string): VideoToImagesContent {
  return videoToImagesContent[lang] ?? en;
}
