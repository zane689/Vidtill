/**
 * 「关于我们」页面内容（10 语言）
 *
 * 与 privacyPolicy.ts 同样需要与实现保持一致。当前事实基线：
 * - 纯前端、无后端（视频相关）；静态文件部署
 * - 视频在浏览器本地用 HTML5 video + Canvas 解码；GIF/WebP 用本地 FFmpeg WebAssembly
 * - 免费、无水印、无账号、无分析
 */

export const ABOUT_CONTACT_EMAIL = 'tongboh@163.com';

export interface AboutSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface AboutDoc {
  title: string;
  intro: string;
  sections: AboutSection[];
  contactLabel: string;
  contactText: string;
  backHome: string;
  backBlog: string;
}

export const aboutContent: Record<string, AboutDoc> = {
  en: {
    title: 'About Vidtill',
    intro:
      'Vidtill is a free, browser-based video frame extractor built on a simple belief: your files are yours, and you should not have to upload them somewhere just to get work done.',
    sections: [
      {
        heading: 'What Vidtill is',
        paragraphs: [
          'Vidtill extracts frames from video directly in your browser. Open a file, choose an extraction mode, pick the frames you want, and export them as PNG, JPG or WebP — or turn them into a storyboard, a long image, or a GIF. Everything runs on your own device.',
        ],
      },
      {
        heading: 'Why we built it',
        paragraphs: [
          'Most online video tools ask you to upload your file to a server first. That is a strange requirement for something as simple as grabbing a still frame. It means waiting for an upload, trusting an unknown operator with your footage, and often running into a paywall or a watermark at the end.',
          'We wanted the opposite: open the page, get your frames, close the tab. Nothing to sign up for, nothing to install, nothing sent anywhere.',
        ],
      },
      {
        heading: 'How it works',
        paragraphs: [
          "Vidtill uses the browser's own HTML5 video element and the Canvas API to decode your video and capture frames. For GIF and animated WebP export it downloads an FFmpeg WebAssembly module and runs it locally on your machine.",
          'There is no backend that touches your video, because there is no video backend at all. The site itself is a set of static files.',
        ],
      },
      {
        heading: 'What we deliberately do not do',
        bullets: [
          'No accounts, no sign-up, no email required.',
          'No uploading of your videos.',
          'No watermarks on your exports.',
          'No analytics or tracking pixels.',
          'No selling of personal data — we hold almost none to begin with.',
        ],
      },
      {
        heading: 'Who it is for',
        paragraphs: [
          'Vidtill is used by video editors pulling reference stills, designers building mood boards and contact sheets, researchers and engineers preparing image datasets for machine learning, teachers producing visual material, and anyone who simply wants a clean frame out of a clip.',
        ],
      },
      {
        heading: 'How it stays free',
        paragraphs: [
          'Vidtill is free. It is an independent project maintained alongside other work. If it saves you time, the most useful thing you can do is tell someone about it — or send us a note about what you would like to see next.',
        ],
      },
      {
        heading: 'Who built Vidtill',
        paragraphs: [
          'Vidtill is designed and maintained by Zeng Xianbo (曾宪波), an independent developer who built it to solve a simple problem: getting clean frames out of a video without uploading the file anywhere.',
          'You can reach the author directly at tongboh@163.com for bug reports, feature requests, or anything else about the project.',
        ],
      },
    ],
    contactLabel: 'Get in touch',
    contactText:
      'Questions, bug reports and feature requests are all welcome. We read everything that arrives.',
    backHome: 'Back to Vidtill',
    backBlog: 'Blog',
  },

  'zh-CN': {
    title: '关于 Vidtill',
    intro:
      'Vidtill 是一个免费的浏览器端视频抽帧工具，基于一个朴素的信念：你的文件属于你自己，不应该为了完成工作而先把它们上传到某个地方。',
    sections: [
      {
        heading: 'Vidtill 是什么',
        paragraphs: [
          'Vidtill 直接在你的浏览器里从视频中提取帧。打开文件、选择抽帧模式、挑出想要的帧，然后导出为 PNG、JPG 或 WebP —— 也可以拼成故事板、长图或 GIF。全部运算都在你自己的设备上完成。',
        ],
      },
      {
        heading: '为什么要做它',
        paragraphs: [
          '大多数在线视频工具都要求你先把文件上传到服务器。对于"取一帧画面"这么简单的事来说，这个要求很奇怪：你得等上传完成，得信任一个陌生的运营方保管你的素材，最后往往还会撞上付费墙或水印。',
          '我们想反其道而行：打开页面，拿到帧，关掉标签页。不用注册，不用安装，什么都不用上传。',
        ],
      },
      {
        heading: '它是如何工作的',
        paragraphs: [
          'Vidtill 使用浏览器自带的 HTML5 video 元素与 Canvas API 解码视频并抓取画面。导出 GIF 或动态 WebP 时，会下载一个 FFmpeg WebAssembly 模块，并在你的机器上本地运行。',
          '不存在接触你视频的后端 —— 因为根本没有视频后端。这个网站本身就是一堆静态文件。',
        ],
      },
      {
        heading: '我们刻意不做的事',
        bullets: [
          '不要账号，不要注册，不需要邮箱。',
          '不上传你的视频。',
          '不在导出结果上加任何水印。',
          '不使用统计分析或追踪像素。',
          '不出售个人信息 —— 我们本来也几乎没有这类数据。',
        ],
      },
      {
        heading: '谁在用',
        paragraphs: [
          '用 Vidtill 的有：需要拉参考帧的剪辑师、制作情绪板与接触印张的设计师、为机器学习准备图像数据集的研究与工程人员、制作视觉素材的老师，以及任何只想从一段视频里取出一帧干净画面的人。',
        ],
      },
      {
        heading: '为什么它能一直免费',
        paragraphs: [
          'Vidtill 完全免费。它是一个独立项目，与其他工作并行维护。如果它帮你省下了时间，最有用的回报就是把它告诉你身边的人 —— 或者写信告诉我们你希望接下来看到什么。',
        ],
      },
      {
        heading: '关于作者',
        paragraphs: [
          'Vidtill 由独立开发者曾宪波（Zeng Xianbo）设计并维护。最初做这个工具，是为了解决一个很具体的问题：不上传文件，也能干净地从视频里取出想要的帧。',
          '如果你遇到 Bug、有功能建议，或想聊聊这个项目，可以直接发邮件到 tongboh@163.com 联系作者。',
        ],
      },
    ],
    contactLabel: '联系我们',
    contactText: '欢迎提问、报 bug 或提功能建议，每一封我们都会看。',
    backHome: '返回 Vidtill',
    backBlog: '博客',
  },

  'zh-TW': {
    title: '關於 Vidtill',
    intro:
      'Vidtill 是一個免費的瀏覽器端影片擷取影格工具，基於一個樸素的信念：你的檔案屬於你自己，不應該為了完成工作而先把它們上傳到某個地方。',
    sections: [
      {
        heading: 'Vidtill 是什麼',
        paragraphs: [
          'Vidtill 直接在你的瀏覽器裡從影片中擷取影格。開啟檔案、選擇擷取模式、挑出想要的影格，然後匯出為 PNG、JPG 或 WebP —— 也可以拼成故事板、長圖或 GIF。全部運算都在你自己的裝置上完成。',
        ],
      },
      {
        heading: '為什麼要做它',
        paragraphs: [
          '大多數線上影片工具都要求你先把檔案上傳到伺服器。對於「取一格畫面」這麼簡單的事來說，這個要求很奇怪：你得等上傳完成，得信任一個陌生的營運方保管你的素材，最後往往還會撞上付費牆或浮水印。',
          '我們想反其道而行：開啟頁面，拿到影格，關掉分頁。不用註冊，不用安裝，什麼都不用上傳。',
        ],
      },
      {
        heading: '它是如何運作的',
        paragraphs: [
          'Vidtill 使用瀏覽器內建的 HTML5 video 元素與 Canvas API 解碼影片並擷取畫面。匯出 GIF 或動態 WebP 時，會下載一個 FFmpeg WebAssembly 模組，並在你的機器上本機執行。',
          '不存在接觸你影片的後端 —— 因為根本沒有影片後端。這個網站本身就是一堆靜態檔案。',
        ],
      },
      {
        heading: '我們刻意不做的事',
        bullets: [
          '不要帳號，不要註冊，不需要信箱。',
          '不上傳你的影片。',
          '不在匯出結果上加任何浮水印。',
          '不使用統計分析或追蹤像素。',
          '不出售個人資訊 —— 我們本來也幾乎沒有這類資料。',
        ],
      },
      {
        heading: '誰在用',
        paragraphs: [
          '用 Vidtill 的有：需要拉參考影格的剪輯師、製作情緒板與接觸印張的設計師、為機器學習準備圖像資料集的研究與工程人員、製作視覺素材的老師，以及任何只想從一段影片裡取出一格乾淨畫面的人。',
        ],
      },
      {
        heading: '為什麼它能一直免費',
        paragraphs: [
          'Vidtill 完全免費。它是一個獨立專案，與其他工作並行維護。如果它幫你省下了時間，最有用的回報就是把它告訴你身邊的人 —— 或者寫信告訴我們你希望接下來看到什麼。',
        ],
      },
      {
        heading: '關於作者',
        paragraphs: [
          'Vidtill 由獨立開發者曾憲波（Zeng Xianbo）設計並維護。最初做這個工具，是為了解決一個很具體的問題：不上傳檔案，也能乾淨地從影片中取出想要的影格。',
          '如果你遇到 Bug、有功能建議，或想聊聊這個專案，可以直接寄信到 tongboh@163.com 聯絡作者。',
        ],
      },
    ],
    contactLabel: '聯絡我們',
    contactText: '歡迎提問、回報問題或提出功能建議，每一封我們都會看。',
    backHome: '返回 Vidtill',
    backBlog: '部落格',
  },

  ja: {
    title: 'Vidtill について',
    intro:
      'Vidtill は、ひとつの素朴な考えから作られた無料のブラウザベース動画フレーム抽出ツールです。ファイルはあなたのものであり、作業のためにどこかへアップロードする必要はないはずです。',
    sections: [
      {
        heading: 'Vidtill とは',
        paragraphs: [
          'Vidtill はブラウザ上で直接、動画からフレームを抽出します。ファイルを開き、抽出モードを選び、必要なフレームを選んで PNG・JPG・WebP で書き出すだけ。ストーリーボードや長い画像、GIF にすることもできます。処理はすべてお使いのデバイス上で完結します。',
        ],
      },
      {
        heading: 'なぜ作ったのか',
        paragraphs: [
          '多くのオンライン動画ツールは、まずファイルをサーバーへアップロードするよう求めます。1 コマ切り出すだけの作業にしては奇妙な要求です。アップロードを待ち、見知らぬ運営者に映像を預け、最後には課金の壁やウォーターマークにぶつかることもあります。',
          '私たちは逆を目指しました。ページを開き、フレームを取得し、タブを閉じる。登録もインストールも、どこかへ送信することもありません。',
        ],
      },
      {
        heading: '仕組み',
        paragraphs: [
          'Vidtill はブラウザ標準の HTML5 video 要素と Canvas API を使って動画をデコードし、フレームを取り出します。GIF やアニメーション WebP の書き出し時は、FFmpeg の WebAssembly モジュールをダウンロードし、お使いのマシン上でローカルに実行します。',
          '動画に触れるバックエンドは存在しません。そもそも動画用のバックエンドがないのです。サイト自体が静的なファイルの集まりです。',
        ],
      },
      {
        heading: 'あえてやらないこと',
        bullets: [
          'アカウント登録もメールアドレスも不要。',
          '動画のアップロードは行いません。',
          '書き出し結果にウォーターマークを付けません。',
          'アクセス解析・トラッキングを使用しません。',
          '個人データを販売しません（そもそもほとんど保有していません）。',
        ],
      },
      {
        heading: '利用シーン',
        paragraphs: [
          '映像編集者が参照用のスチルを切り出すため、デザイナーがムードボードやコンタクトシートを作るため、研究者やエンジニアが機械学習用の画像データセットを整えるため、教師が教材を作るため、そして動画からきれいな 1 コマが欲しいだけの方に使われています。',
        ],
      },
      {
        heading: '無料で続けられる理由',
        paragraphs: [
          'Vidtill は無料です。他の仕事と並行して維持している個人プロジェクトです。時間の節約になったら、身近な人に紹介していただくのが一番の支えになります。次に欲しい機能をメールで教えていただくのも歓迎です。',
        ],
      },
      {
        heading: '制作者について',
        paragraphs: [
          'Vidtill は独立開発者 Zeng Xianbo（曾憲波）が設計・保守しています。ファイルをアップロードせずに動画からきれいなフレームを取り出したい、という自身の課題を解決するために作られました。',
          '不具合の報告や機能リクエストなどは、tongboh@163.com まで直接ご連絡ください。',
        ],
      },
    ],
    contactLabel: 'お問い合わせ',
    contactText: 'ご質問、不具合報告、機能のご要望を歓迎します。届いたものはすべて目を通します。',
    backHome: 'Vidtill に戻る',
    backBlog: 'ブログ',
  },

  ko: {
    title: 'Vidtill 소개',
    intro:
      'Vidtill은 하나의 소박한 믿음으로 만든 무료 브라우저 기반 동영상 프레임 추출 도구입니다. 파일은 당신의 것이며, 작업을 위해 어딘가에 업로드할 필요는 없어야 합니다.',
    sections: [
      {
        heading: 'Vidtill이란',
        paragraphs: [
          'Vidtill은 브라우저에서 곧바로 동영상 프레임을 추출합니다. 파일을 열고 추출 모드를 고르고 원하는 프레임을 선택해 PNG, JPG, WebP로 내보내면 됩니다. 스토리보드나 롱 이미지, GIF로 만들 수도 있습니다. 모든 처리는 사용자의 기기에서 이루어집니다.',
        ],
      },
      {
        heading: '왜 만들었나',
        paragraphs: [
          '대부분의 온라인 동영상 도구는 먼저 파일을 서버에 업로드하라고 요구합니다. 한 장면을 따내는 일치고는 이상한 요구입니다. 업로드를 기다리고, 낯선 운영자에게 영상을 맡기고, 끝에는 결제 장벽이나 워터마크를 만나게 됩니다.',
          '우리는 반대를 택했습니다. 페이지를 열고, 프레임을 얻고, 탭을 닫습니다. 가입도 설치도, 어디로도 전송하지 않습니다.',
        ],
      },
      {
        heading: '동작 방식',
        paragraphs: [
          'Vidtill은 브라우저 내장 HTML5 video 요소와 Canvas API로 동영상을 디코딩해 프레임을 캡처합니다. GIF나 애니메이션 WebP를 내보낼 때는 FFmpeg WebAssembly 모듈을 내려받아 사용자의 기기에서 로컬로 실행합니다.',
          '동영상을 다루는 백엔드는 없습니다. 동영상용 백엔드 자체가 없기 때문입니다. 사이트 자체가 정적 파일 모음입니다.',
        ],
      },
      {
        heading: '의도적으로 하지 않는 것',
        bullets: [
          '계정과 가입, 이메일이 필요 없습니다.',
          '동영상을 업로드하지 않습니다.',
          '내보낸 결과에 워터마크를 넣지 않습니다.',
          '분석, 추적을 사용하지 않습니다.',
          '개인정보를 판매하지 않습니다(애초에 거의 보관하지 않습니다).',
        ],
      },
      {
        heading: '누가 쓰나',
        paragraphs: [
          '참조 스틸을 뽑는 영상 편집자, 무드보드와 콘택트 시트를 만드는 디자이너, 머신러닝용 이미지 데이터셋을 준비하는 연구자와 엔지니어, 시각 자료를 만드는 교사, 그리고 영상에서 깔끔한 한 프레임을 원하는 모든 분이 사용합니다.',
        ],
      },
      {
        heading: '무료로 유지되는 이유',
        paragraphs: [
          'Vidtill은 무료입니다. 다른 일과 병행해 유지하는 개인 프로젝트입니다. 시간을 아껴 주었다면 주변에 알려주시는 것이 가장 큰 도움이 됩니다. 다음에 보고 싶은 기능을 메일로 보내주셔도 좋습니다.',
        ],
      },
      {
        heading: '제작자 소개',
        paragraphs: [
          'Vidtill은 독립 개발자 Zeng Xianbo(曾宪波)가 설계하고 유지 관리합니다. 파일을 업로드하지 않고도 동영상에서 깨끗한 프레임을 추출하고 싶다는 문제를 해결하기 위해 만들었습니다.',
          '버그 제보나 기능 제안은 tongboh@163.com으로 직접 연락해 주세요.',
        ],
      },
    ],
    contactLabel: '문의하기',
    contactText: '질문, 버그 신고, 기능 제안 모두 환영합니다. 들어온 메시지는 전부 읽습니다.',
    backHome: 'Vidtill로 돌아가기',
    backBlog: '블로그',
  },

  fr: {
    title: 'À propos de Vidtill',
    intro:
      "Vidtill est un extracteur d'images vidéo gratuit qui fonctionne dans le navigateur, fondé sur une idée simple : vos fichiers vous appartiennent, et vous ne devriez pas avoir à les téléverser quelque part pour travailler.",
    sections: [
      {
        heading: "Ce qu'est Vidtill",
        paragraphs: [
          "Vidtill extrait des images d'une vidéo directement dans votre navigateur. Ouvrez un fichier, choisissez un mode d'extraction, sélectionnez les images voulues et exportez-les en PNG, JPG ou WebP — ou transformez-les en storyboard, en image longue ou en GIF. Tout s'exécute sur votre appareil.",
        ],
      },
      {
        heading: "Pourquoi nous l'avons créé",
        paragraphs: [
          "La plupart des outils vidéo en ligne vous demandent d'abord de téléverser votre fichier sur un serveur. C'est une exigence étrange pour une opération aussi simple que capturer une image fixe. Cela implique d'attendre le téléversement, de confier vos rushes à un opérateur inconnu, et souvent de buter sur un paiement ou un filigrane à la fin.",
          "Nous voulions l'inverse : ouvrir la page, obtenir ses images, fermer l'onglet. Rien à créer comme compte, rien à installer, rien à envoyer.",
        ],
      },
      {
        heading: 'Comment ça fonctionne',
        paragraphs: [
          "Vidtill utilise l'élément vidéo HTML5 du navigateur et l'API Canvas pour décoder votre vidéo et capturer les images. Pour l'export GIF et WebP animé, il télécharge un module FFmpeg WebAssembly et l'exécute localement sur votre machine.",
          "Aucun serveur ne touche à votre vidéo, puisqu'il n'existe aucun serveur vidéo. Le site lui-même n'est qu'un ensemble de fichiers statiques.",
        ],
      },
      {
        heading: 'Ce que nous ne faisons délibérément pas',
        bullets: [
          'Aucun compte, aucune inscription, aucun e-mail requis.',
          'Aucun téléversement de vos vidéos.',
          'Aucun filigrane sur vos exports.',
          "Aucune analyse d'audience, aucun pixel de suivi.",
          'Aucune vente de données personnelles — nous n’en détenons presque aucune.',
        ],
      },
      {
        heading: 'À qui cela s’adresse',
        paragraphs: [
          "Vidtill est utilisé par des monteurs qui extraient des images de référence, des designers qui composent des moodboards et des planches contact, des chercheurs et ingénieurs qui préparent des jeux d'images pour l'apprentissage automatique, des enseignants qui produisent des supports visuels, et toute personne qui veut simplement une image nette tirée d'un clip.",
        ],
      },
      {
        heading: 'Pourquoi cela reste gratuit',
        paragraphs: [
          "Vidtill est gratuit. C’est un projet indépendant, maintenu en parallèle d'autres activités. S'il vous fait gagner du temps, le plus utile est d'en parler autour de vous — ou de nous écrire ce que vous aimeriez voir ensuite.",
        ],
      },
      {
        heading: 'Qui a créé Vidtill',
        paragraphs: [
          'Vidtill est conçu et maintenu par Zeng Xianbo (曾宪波), développeur indépendant. Il l’a créé pour résoudre un problème concret : extraire des images propres d’une vidéo sans jamais téléverser le fichier.',
          'Pour signaler un bug, proposer une fonctionnalité ou discuter du projet, écrivez directement à tongboh@163.com.',
        ],
      },
    ],
    contactLabel: 'Nous contacter',
    contactText:
      'Questions, rapports de bugs et demandes de fonctionnalités sont les bienvenus. Nous lisons tout ce qui nous parvient.',
    backHome: 'Retour à Vidtill',
    backBlog: 'Blog',
  },

  de: {
    title: 'Über Vidtill',
    intro:
      'Vidtill ist ein kostenloser, browserbasierter Video-Frame-Extraktor, der auf einer einfachen Überzeugung beruht: Ihre Dateien gehören Ihnen, und Sie sollten sie nicht erst irgendwohin hochladen müssen, um Arbeit zu erledigen.',
    sections: [
      {
        heading: 'Was Vidtill ist',
        paragraphs: [
          'Vidtill extrahiert Frames direkt im Browser aus einem Video. Datei öffnen, Extraktionsmodus wählen, gewünschte Frames auswählen und als PNG, JPG oder WebP exportieren — oder daraus ein Storyboard, ein langes Bild oder ein GIF machen. Alles läuft auf Ihrem eigenen Gerät.',
        ],
      },
      {
        heading: 'Warum wir es gebaut haben',
        paragraphs: [
          'Die meisten Online-Videotools verlangen zuerst einen Upload auf einen Server. Für etwas so Einfaches wie das Herausnehmen eines Standbilds ist das eine seltsame Anforderung: Man wartet auf den Upload, vertraut unbekannten Betreibern sein Material an und landet am Ende oft bei einer Bezahlschranke oder einem Wasserzeichen.',
          'Wir wollten das Gegenteil: Seite öffnen, Frames bekommen, Tab schließen. Keine Anmeldung, keine Installation, nichts wird irgendwohin gesendet.',
        ],
      },
      {
        heading: 'Wie es funktioniert',
        paragraphs: [
          'Vidtill nutzt das HTML5-Video-Element des Browsers und die Canvas-API, um Ihr Video zu dekodieren und Frames zu erfassen. Für den Export als GIF oder animiertes WebP wird ein FFmpeg-WebAssembly-Modul heruntergeladen und lokal auf Ihrem Rechner ausgeführt.',
          'Es gibt kein Backend, das Ihr Video berührt — denn es gibt überhaupt kein Video-Backend. Die Website selbst besteht aus statischen Dateien.',
        ],
      },
      {
        heading: 'Was wir bewusst nicht tun',
        bullets: [
          'Keine Konten, keine Registrierung, keine E-Mail nötig.',
          'Kein Hochladen Ihrer Videos.',
          'Keine Wasserzeichen auf Ihren Exporten.',
          'Keine Analyse-Tools oder Tracking-Pixel.',
          'Kein Verkauf personenbezogener Daten — wir besitzen ohnehin kaum welche.',
        ],
      },
      {
        heading: 'Für wen es gedacht ist',
        paragraphs: [
          'Vidtill wird genutzt von Cutterinnen und cuttern für Referenzbilder, von Designern für Moodboards und Kontaktbögen, von Forschenden und Entwicklern, die Bilddatensätze für maschinelles Lernen vorbereiten, von Lehrkräften für visuelles Material — und von allen, die einfach ein sauberes Standbild aus einem Clip möchten.',
        ],
      },
      {
        heading: 'Warum es kostenlos bleibt',
        paragraphs: [
          'Vidtill ist kostenlos. Es ist ein unabhängiges Projekt, das neben anderer Arbeit gepflegt wird. Wenn es Ihnen Zeit spart, hilft am meisten, es weiterzuempfehlen — oder uns zu schreiben, was Sie als Nächstes sehen möchten.',
        ],
      },
      {
        heading: 'Wer Vidtill entwickelt',
        paragraphs: [
          'Vidtill wird von Zeng Xianbo (曾宪波), einem unabhängigen Entwickler, entworfen und gepflegt. Entstanden ist es aus einem konkreten Bedürfnis: saubere Frames aus einem Video zu holen, ohne die Datei hochzuladen.',
          'Für Fehlerberichte, Funktionswünsche oder Fragen zum Projekt schreiben Sie bitte direkt an tongboh@163.com.',
        ],
      },
    ],
    contactLabel: 'Kontakt',
    contactText:
      'Fragen, Fehlerberichte und Funktionswünsche sind willkommen. Wir lesen alles, was ankommt.',
    backHome: 'Zurück zu Vidtill',
    backBlog: 'Blog',
  },

  es: {
    title: 'Acerca de Vidtill',
    intro:
      'Vidtill es un extractor de fotogramas gratuito que funciona en el navegador, construido sobre una idea sencilla: tus archivos son tuyos y no deberías tener que subirlos a ningún sitio solo para trabajar.',
    sections: [
      {
        heading: 'Qué es Vidtill',
        paragraphs: [
          'Vidtill extrae fotogramas de un vídeo directamente en tu navegador. Abre un archivo, elige un modo de extracción, selecciona los fotogramas que quieras y expórtalos como PNG, JPG o WebP, o conviértelos en un storyboard, una imagen larga o un GIF. Todo se ejecuta en tu propio dispositivo.',
        ],
      },
      {
        heading: 'Por qué lo creamos',
        paragraphs: [
          'La mayoría de las herramientas de vídeo en línea te piden primero subir el archivo a un servidor. Es un requisito extraño para algo tan simple como capturar un fotograma: significa esperar la subida, confiar tus grabaciones a un operador desconocido y, a menudo, acabar en un muro de pago o con una marca de agua.',
          'Queríamos lo contrario: abrir la página, obtener tus fotogramas, cerrar la pestaña. Sin registro, sin instalación, sin enviar nada a ninguna parte.',
        ],
      },
      {
        heading: 'Cómo funciona',
        paragraphs: [
          'Vidtill usa el elemento de vídeo HTML5 del navegador y la API Canvas para decodificar tu vídeo y capturar fotogramas. Para exportar GIF o WebP animado descarga un módulo FFmpeg WebAssembly y lo ejecuta localmente en tu equipo.',
          'No hay ningún servidor que toque tu vídeo, porque no existe un backend de vídeo. El sitio en sí es un conjunto de archivos estáticos.',
        ],
      },
      {
        heading: 'Lo que deliberadamente no hacemos',
        bullets: [
          'Sin cuentas, sin registro, sin correo electrónico.',
          'No subimos tus vídeos.',
          'Sin marcas de agua en tus exportaciones.',
          'Sin analítica, píxeles de seguimiento ni publicidad.',
          'No vendemos datos personales: apenas tenemos alguno.',
        ],
      },
      {
        heading: 'Para quién es',
        paragraphs: [
          'Vidtill lo usan montadores que extraen fotogramas de referencia, diseñadores que arman moodboards y hojas de contacto, investigadores e ingenieros que preparan conjuntos de imágenes para aprendizaje automático, docentes que producen material visual y cualquiera que simplemente quiera un fotograma limpio de un clip.',
        ],
      },
      {
        heading: 'Por qué sigue siendo gratis',
        paragraphs: [
          'Vidtill es gratuito. Es un proyecto independiente que se mantiene junto a otros trabajos. Si te ahorra tiempo, lo más útil es recomendarlo, o escribirnos qué te gustaría ver después.',
        ],
      },
      {
        heading: 'Quién creó Vidtill',
        paragraphs: [
          'Vidtill está diseñado y mantenido por Zeng Xianbo (曾宪波), un desarrollador independiente, para resolver una necesidad concreta: obtener fotogramas limpios de un vídeo sin subir el archivo a ningún servidor.',
          'Para informar de errores, sugerir mejoras o hablar del proyecto, escríbele directamente a tongboh@163.com.',
        ],
      },
    ],
    contactLabel: 'Contacto',
    contactText:
      'Preguntas, informes de errores y sugerencias son bienvenidos. Leemos todo lo que llega.',
    backHome: 'Volver a Vidtill',
    backBlog: 'Blog',
  },

  pt: {
    title: 'Sobre o Vidtill',
    intro:
      'O Vidtill é um extrator de quadros gratuito que roda no navegador, construído sobre uma ideia simples: seus arquivos são seus, e você não deveria precisar enviá-los a algum lugar só para trabalhar.',
    sections: [
      {
        heading: 'O que é o Vidtill',
        paragraphs: [
          'O Vidtill extrai quadros de um vídeo diretamente no navegador. Abra um arquivo, escolha um modo de extração, selecione os quadros desejados e exporte em PNG, JPG ou WebP — ou transforme-os em storyboard, imagem longa ou GIF. Tudo roda no seu próprio dispositivo.',
        ],
      },
      {
        heading: 'Por que o criamos',
        paragraphs: [
          'A maioria das ferramentas de vídeo online pede primeiro que você envie o arquivo para um servidor. É uma exigência estranha para algo tão simples quanto capturar um quadro: significa esperar o upload, confiar seu material a um operador desconhecido e, muitas vezes, esbarrar em cobrança ou marca d’água no final.',
          'Queríamos o oposto: abrir a página, obter os quadros, fechar a aba. Sem cadastro, sem instalação, sem enviar nada a lugar nenhum.',
        ],
      },
      {
        heading: 'Como funciona',
        paragraphs: [
          'O Vidtill usa o elemento de vídeo HTML5 do navegador e a API Canvas para decodificar seu vídeo e capturar quadros. Para exportar GIF ou WebP animado, baixa um módulo FFmpeg WebAssembly e o executa localmente na sua máquina.',
          'Não existe backend que toque no seu vídeo, porque não existe backend de vídeo algum. O site em si é um conjunto de arquivos estáticos.',
        ],
      },
      {
        heading: 'O que deliberadamente não fazemos',
        bullets: [
          'Sem contas, sem cadastro, sem e-mail.',
          'Não enviamos seus vídeos para servidor.',
          'Sem marca d’água nas exportações.',
          'Sem análise, pixels de rastreamento ou publicidade.',
          'Não vendemos dados pessoais — quase não temos nenhum.',
        ],
      },
      {
        heading: 'Para quem é',
        paragraphs: [
          'O Vidtill é usado por editores que extraem quadros de referência, designers que montam moodboards e folhas de contato, pesquisadores e engenheiros que preparam conjuntos de imagens para aprendizado de máquina, professores que produzem material visual e qualquer pessoa que só queira um quadro limpo de um clipe.',
        ],
      },
      {
        heading: 'Por que continua gratuito',
        paragraphs: [
          'O Vidtill é gratuito. É um projeto independente, mantido em paralelo a outros trabalhos. Se ele economiza seu tempo, o mais útil é indicá-lo a alguém — ou escrever contando o que você gostaria de ver em seguida.',
        ],
      },
      {
        heading: 'Quem criou o Vidtill',
        paragraphs: [
          'O Vidtill foi projetado e é mantido por Zeng Xianbo (曾宪波), um desenvolvedor independente, para resolver um problema específico: extrair quadros nítidos de um vídeo sem enviar o arquivo para lugar algum.',
          'Para relatar bugs, sugerir recursos ou falar sobre o projeto, escreva diretamente para tongboh@163.com.',
        ],
      },
    ],
    contactLabel: 'Fale conosco',
    contactText:
      'Dúvidas, relatos de bugs e sugestões de recursos são bem-vindos. Lemos tudo o que chega.',
    backHome: 'Voltar ao Vidtill',
    backBlog: 'Blog',
  },

  it: {
    title: 'Informazioni su Vidtill',
    intro:
      'Vidtill è un estrattore di fotogrammi gratuito che funziona nel browser, costruito su un’idea semplice: i tuoi file sono tuoi e non dovresti doverli caricare da qualche parte solo per lavorare.',
    sections: [
      {
        heading: 'Che cos’è Vidtill',
        paragraphs: [
          'Vidtill estrae fotogrammi da un video direttamente nel browser. Apri un file, scegli una modalità di estrazione, seleziona i fotogrammi che ti servono ed esportali in PNG, JPG o WebP — oppure trasformali in uno storyboard, un’immagine lunga o una GIF. Tutto viene eseguito sul tuo dispositivo.',
        ],
      },
      {
        heading: 'Perché l’abbiamo creato',
        paragraphs: [
          'La maggior parte degli strumenti video online ti chiede prima di caricare il file su un server. È una richiesta strana per qualcosa di semplice come catturare un fotogramma: significa aspettare il caricamento, affidare il tuo materiale a un operatore sconosciuto e spesso incappare in un paywall o in una filigrana.',
          'Volevamo l’opposto: aprire la pagina, ottenere i fotogrammi, chiudere la scheda. Nessuna registrazione, nessuna installazione, nulla inviato da nessuna parte.',
        ],
      },
      {
        heading: 'Come funziona',
        paragraphs: [
          'Vidtill usa l’elemento video HTML5 del browser e la Canvas API per decodificare il video e catturare i fotogrammi. Per l’esportazione GIF e WebP animato scarica un modulo FFmpeg WebAssembly e lo esegue localmente sulla tua macchina.',
          'Non esiste alcun backend che tocchi il tuo video, perché non esiste alcun backend video. Il sito stesso è un insieme di file statici.',
        ],
      },
      {
        heading: 'Cosa deliberatamente non facciamo',
        bullets: [
          'Nessun account, nessuna registrazione, nessuna email richiesta.',
          'Nessun caricamento dei tuoi video.',
          'Nessuna filigrana sulle esportazioni.',
          'Nessuna analisi o pixel di tracciamento.',
          'Nessuna vendita di dati personali — non ne conserviamo quasi nessuno.',
        ],
      },
      {
        heading: 'A chi è rivolto',
        paragraphs: [
          'Vidtill è usato da montatori che estraggono fotogrammi di riferimento, designer che compongono moodboard e fogli di contatto, ricercatori e ingegneri che preparano dataset di immagini per il machine learning, insegnanti che producono materiale visivo e chiunque voglia semplicemente un fotogramma pulito da una clip.',
        ],
      },
      {
        heading: 'Perché resta gratuito',
        paragraphs: [
          'Vidtill è gratuito. È un progetto indipendente, mantenuto accanto ad altri lavori. Se ti fa risparmiare tempo, la cosa più utile è parlarne in giro — oppure scriverci cosa vorresti vedere in seguito.',
        ],
      },
      {
        heading: 'Chi ha creato Vidtill',
        paragraphs: [
          'Vidtill è progettato e mantenuto da Zeng Xianbo (曾宪波), uno sviluppatore indipendente, per risolvere un problema concreto: ottenere fotogrammi nitidi da un video senza caricare il file su alcun server.',
          'Per segnalare bug, proporre funzionalità o parlare del progetto, scrivi direttamente a tongboh@163.com.',
        ],
      },
    ],
    contactLabel: 'Contattaci',
    contactText:
      'Domande, segnalazioni di bug e richieste di funzionalità sono benvenute. Leggiamo tutto ciò che arriva.',
    backHome: 'Torna a Vidtill',
    backBlog: 'Blog',
  },
};

/** 取某语言的关于页内容，缺失时回退到英语 */
export function getAboutContent(lang: string): AboutDoc {
  return aboutContent[lang] || aboutContent['en'];
}
