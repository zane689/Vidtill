import { useEffect, useState } from 'react';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  ChevronRight,
  Camera,
  Sparkles
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { createBlogT } from '../i18n/blogScope';
import { FeedbackDialog } from './FeedbackDialog';

interface BlogPageProps {
  onNavigate: (page: string, articleSlug?: string) => void;
}

interface Article {
  slug: string;
  title: Record<string, string>;
  excerpt: Record<string, string>;
  date: string;
  readTime: Record<string, string>;
  category: Record<string, string>;
  keywords: Record<string, string[]>;
}

const articles: Article[] = [
  {
    slug: 'how-to-extract-frames-from-video-free-2025',
    title: {
      'en': 'How to Extract Frames from Video for Free',
      'zh-CN': '如何免费从视频中提取帧',
      'zh-TW': '如何免費從視頻中提取幀',
      'ja': '動画を無料でフレーム抽出する方法',
      'ko': '동영상에서 프레임을 무료로 추출하는 방법',
      'fr': 'Comment extraire des images de vidéo gratuitement',
      'de': 'So extrahieren Sie Frames kostenlos aus Videos',
      'es': 'Cómo extraer fotogramas de video gratis',
      'pt': 'Como extrair quadros de vídeo gratuitamente',
      'it': 'Come estrarre fotogrammi da video gratuitamente'
    },
    excerpt: {
      'en': 'Learn the easiest ways to extract frames from any video without spending a dime. Discover free tools, step-by-step guides, and expert tips for 2026.',
      'zh-CN': '了解从任何视频中提取帧的最简单方法，无需花费一分钱。探索2026年的免费工具、分步指南和专家技巧。',
      'zh-TW': '了解從任何視頻中提取幀的最簡單方法，無需花費一分錢。探索2026年的免費工具、分步指南和專家技巧。',
      'ja': 'お金をかけずに任意の動画からフレームを抽出する最も簡単な方法を学びましょう。2026年の無料ツール、ステップバイステップガイド、専門家のヒントを発見してください。',
      'ko': '돈을 쓰지 않고도 모든 동영상에서 프레임을 추출하는 가장 쉬운 방법을 알아보세요. 2026년 무료 도구, 단계별 가이드, 전문가 팁을 발견하세요.',
      'fr': 'Apprenez les moyens les plus simples d\'extraire des images de n\'importe quelle vidéo sans dépenser un centime.',
      'de': 'Lernen Sie die einfachsten Methoden, Frames aus jedem Video kostenlos zu extrahieren.',
      'es': 'Aprende las formas más fáciles de extraer fotogramas de cualquier video sin gastar dinero.',
      'pt': 'Aprenda as maneiras mais fáceis de extrair quadros de qualquer vídeo sem gastar dinheiro.',
      'it': 'Impara i modi più semplici per estrarre fotogrammi da qualsiasi video senza spendere soldi.'
    },
    date: '2025-01-15',
    readTime: {
      'en': '8 min read',
      'zh-CN': '8 分钟阅读',
      'zh-TW': '8 分鐘閱讀',
      'ja': '8分で読める',
      'ko': '8분 소요',
      'fr': '8 min de lecture',
      'de': '8 Min. Lesezeit',
      'es': '8 min de lectura',
      'pt': '8 min de leitura',
      'it': '8 min di lettura'
    },
    category: {
      'en': 'Tutorial',
      'zh-CN': '教程',
      'zh-TW': '教程',
      'ja': 'チュートリアル',
      'ko': '튜토리얼',
      'fr': 'Tutoriel',
      'de': 'Anleitung',
      'es': 'Tutorial',
      'pt': 'Tutorial',
      'it': 'Tutorial'
    },
    keywords: {
      'en': ['video frame extraction', 'free tools', 'screenshots', 'video to images'],
      'zh-CN': ['视频帧提取', '免费工具', '截图', '视频转图片'],
      'zh-TW': ['視頻幀提取', '免費工具', '截圖', '視頻轉圖片'],
      'ja': ['動画フレーム抽出', '無料ツール', 'スクリーンショット', '動画を画像に'],
      'ko': ['동영상 프레임 추출', '무료 도구', '스크린샷', '동영상을 이미지로'],
      'fr': ['extraction de frames vidéo', 'outils gratuits', 'captures d\'écran', 'vidéo vers images'],
      'de': ['Video-Frame-Extraktion', 'kostenlose Tools', 'Screenshots', 'Video zu Bilder'],
      'es': ['extracción de fotogramas de video', 'herramientas gratuitas', 'capturas de pantalla', 'video a imágenes'],
      'pt': ['extração de quadros de vídeo', 'ferramentas gratuitas', 'capturas de tela', 'vídeo para imagens'],
      'it': ['estrazione fotogrammi video', 'strumenti gratuiti', 'screenshot', 'da video a immagini']
    }
  },
  {
    slug: 'best-free-video-frame-extractor-tools',
    title: {
      'en': 'Best Free Video Frame Extractor Tools',
      'zh-CN': '最佳免费视频帧提取工具',
      'zh-TW': '最佳免費視頻幀提取工具',
      'ja': '最高の無料動画フレーム抽出ツール',
      'ko': '최고의 무료 동영상 프레임 추출 도구',
      'fr': 'Meilleurs outils gratuits d\'extraction de frames',
      'de': 'Beste kostenlose Video-Frame-Extraktoren',
      'es': 'Mejores herramientas gratuitas de extracción de fotogramas',
      'pt': 'Melhores ferramentas gratuitas de extração de quadros',
      'it': 'Migliori strumenti gratuiti per l\'estrazione di fotogrammi'
    },
    excerpt: {
      'en': 'Compare the top free video frame extraction tools available in 2026. From browser-based solutions to desktop apps, find the perfect tool for your needs.',
      'zh-CN': '比较2026年可用的最佳免费视频帧提取工具。从基于浏览器的解决方案到桌面应用，找到适合您需求的完美工具。',
      'zh-TW': '比較2026年可用的最佳免費視頻幀提取工具。從基於瀏覽器的解決方案到桌面應用，找到適合您需求的完美工具。',
      'ja': '2026年利用可能な最高の無料動画フレーム抽出ツールを比較。ブラウザベースのソリューションからデスクトップアプリまで、ニーズに合った完璧なツールを見つけましょう。',
      'ko': '2026년 사용 가능한 최고의 무료 동영상 프레임 추출 도구를 비교하세요. 브라우저 기반 솔루션부터 데스크톱 앱까지, 필요에 맞는 완벽한 도구를 찾으세요.',
      'fr': 'Comparez les meilleurs outils gratuits d\'extraction de frames vidéo disponibles en 2026.',
      'de': 'Vergleichen Sie die besten kostenlosen Video-Frame-Extraktionstools von 2026.',
      'es': 'Compara las mejores herramientas gratuitas de extracción de fotogramas de video disponibles en 2026.',
      'pt': 'Compare as melhores ferramentas gratuitas de extração de quadros de vídeo disponíveis em 2026.',
      'it': 'Confronta i migliori strumenti gratuiti di estrazione fotogrammi video disponibili nel 2026.'
    },
    date: '2025-01-12',
    readTime: {
      'en': '10 min read',
      'zh-CN': '10 分钟阅读',
      'zh-TW': '10 分鐘閱讀',
      'ja': '10分で読める',
      'ko': '10분 소요',
      'fr': '10 min de lecture',
      'de': '10 Min. Lesezeit',
      'es': '10 min de lectura',
      'pt': '10 min de leitura',
      'it': '10 min di lettura'
    },
    category: {
      'en': 'Comparison',
      'zh-CN': '对比',
      'zh-TW': '對比',
      'ja': '比較',
      'ko': '비교',
      'fr': 'Comparaison',
      'de': 'Vergleich',
      'es': 'Comparación',
      'pt': 'Comparação',
      'it': 'Confronto'
    },
    keywords: {
      'en': ['frame extractor', 'video tools', 'free software', 'comparison'],
      'zh-CN': ['帧提取器', '视频工具', '免费软件', '对比'],
      'zh-TW': ['幀提取器', '視頻工具', '免費軟件', '對比'],
      'ja': ['フレーム抽出', '動画ツール', '無料ソフトウェア', '比較'],
      'ko': ['프레임 추출기', '동영상 도구', '무료 소프트웨어', '비교'],
      'fr': ['extracteur de frames', 'outils vidéo', 'logiciel gratuit', 'comparaison'],
      'de': ['Frame-Extraktor', 'Video-Tools', 'kostenlose Software', 'Vergleich'],
      'es': ['extractor de fotogramas', 'herramientas de video', 'software gratuito', 'comparación'],
      'pt': ['extrator de quadros', 'ferramentas de vídeo', 'software gratuito', 'comparação'],
      'it': ['estrattore di fotogrammi', 'strumenti video', 'software gratuito', 'confronto']
    }
  },
  {
    slug: 'how-to-use-vidtill-for-video-screenshots',
    title: {
      'en': 'How to Use Vidtill for Video Screenshots',
      'zh-CN': '如何使用 Vidtill 进行视频截图',
      'zh-TW': '如何使用 Vidtill 進行視頻截圖',
      'ja': 'Vidtillで動画スクリーンショットを使用する方法',
      'ko': 'Vidtill을 사용하여 동영상 스크린샷을 만드는 방법',
      'fr': 'Comment utiliser Vidtill pour les captures d\'écran vidéo',
      'de': 'So verwenden Sie Vidtill für Video-Screenshots',
      'es': 'Cómo usar Vidtill para capturas de pantalla de video',
      'pt': 'Como usar o Vidtill para capturas de tela de vídeo',
      'it': 'Come usare Vidtill per screenshot video'
    },
    excerpt: {
      'en': 'A comprehensive guide to using Vidtill for extracting high-quality frames from your videos. Learn all features, tips, and tricks for best results.',
      'zh-CN': '使用 Vidtill 从视频中提取高质量帧的综合指南。学习所有功能、技巧和诀窍，获得最佳效果。',
      'zh-TW': '使用 Vidtill 從視頻中提取高質量幀的綜合指南。學習所有功能、技巧和竅門，獲得最佳效果。',
      'ja': 'Vidtillで動画から高品質フレームを抽出するための総合ガイド。すべての機能、ヒント、テクニックを学びましょう。',
      'ko': 'Vidtill을 사용하여 동영상에서 고품질 프레임을 추출하는 종합 가이드입니다. 모든 기능, 팁, 요령을 알아보세요.',
      'fr': 'Un guide complet pour utiliser Vidtill afin d\'extraire des images de haute qualité de vos vidéos.',
      'de': 'Ein umfassender Leitfaden zur Verwendung von Vidtill für hochwertige Frames aus Ihren Videos.',
      'es': 'Una guía completa para usar Vidtill y extraer fotogramas de alta calidad de tus videos.',
      'pt': 'Um guia completo para usar o Vidtill para extrair quadros de alta qualidade dos seus vídeos.',
      'it': 'Una guida completa all\'uso di Vidtill per estrarre fotogrammi di alta qualità dai tuoi video.'
    },
    date: '2025-01-10',
    readTime: {
      'en': '6 min read',
      'zh-CN': '6 分钟阅读',
      'zh-TW': '6 分鐘閱讀',
      'ja': '6分で読める',
      'ko': '6분 소요',
      'fr': '6 min de lecture',
      'de': '6 Min. Lesezeit',
      'es': '6 min de lectura',
      'pt': '6 min de leitura',
      'it': '6 min di lettura'
    },
    category: {
      'en': 'Guide',
      'zh-CN': '指南',
      'zh-TW': '指南',
      'ja': 'ガイド',
      'ko': '가이드',
      'fr': 'Guide',
      'de': 'Anleitung',
      'es': 'Guía',
      'pt': 'Guia',
      'it': 'Guida'
    },
    keywords: {
      'en': ['Vidtill', 'video screenshots', 'tutorial', 'how-to'],
      'zh-CN': ['Vidtill', '视频截图', '教程', '使用方法'],
      'zh-TW': ['Vidtill', '視頻截圖', '教程', '使用方法'],
      'ja': ['Vidtill', '動画スクリーンショット', 'チュートリアル', '使い方'],
      'ko': ['Vidtill', '동영상 스크린샷', '튜토리얼', '사용법'],
      'fr': ['Vidtill', 'captures d\'écran vidéo', 'tutoriel', 'comment faire'],
      'de': ['Vidtill', 'Video-Screenshots', 'Tutorial', 'Anleitung'],
      'es': ['Vidtill', 'capturas de pantalla de video', 'tutorial', 'cómo hacer'],
      'pt': ['Vidtill', 'capturas de tela de vídeo', 'tutorial', 'como fazer'],
      'it': ['Vidtill', 'screenshot video', 'tutorial', 'come fare']
    }
  },
  {
    slug: 'why-local-processing-better-for-privacy',
    title: {
      'en': 'Why Local Processing Is Better for Privacy',
      'zh-CN': '为什么本地处理对隐私更好',
      'zh-TW': '為什麼本地處理對隱私更好',
      'ja': 'ローカル処理がプライバシーにより良い理由',
      'ko': '로컬 처리가 프라이버시에 더 나은 이유',
      'fr': 'Pourquoi le traitement local est meilleur pour la confidentialité',
      'de': 'Warum lokale Verarbeitung besser für die Privatsphäre ist',
      'es': 'Por qué el procesamiento local es mejor para la privacidad',
      'pt': 'Por que o processamento local é melhor para a privacidade',
      'it': 'Perché l\'elaborazione locale è migliore per la privacy'
    },
    excerpt: {
      'en': 'Discover why browser-based, local video processing protects your privacy better than cloud-based solutions. Keep your videos secure and private.',
      'zh-CN': '了解为什么基于浏览器的本地视频处理比云端解决方案更好地保护您的隐私。确保您的视频安全私密。',
      'zh-TW': '了解為什麼基於瀏覽器的本地視頻處理比雲端解決方案更好地保護您的隱私。確保您的視頻安全私密。',
      'ja': 'ブラウザベースのローカル動画処理がクラウドベースのソリューションよりもプライバシーをよりよく保護する理由を発見してください。',
      'ko': '브라우저 기반 로컬 동영상 처리가 클라우드 기반 솔루션보다 프라이버시를 더 잘 보호하는 이유를 알아보세요.',
      'fr': 'Découvrez pourquoi le traitement vidéo local basé sur le navigateur protège mieux votre vie privée.',
      'de': 'Entdecken Sie, warum browserbasierte lokale Videoverarbeitung Ihre Privatsphäre besser schützt.',
      'es': 'Descubra por qué el procesamiento de video local basado en navegador protege mejor su privacidad.',
      'pt': 'Descubra por que o processamento de vídeo local baseado em navegador protege melhor sua privacidade.',
      'it': 'Scopri perché l\'elaborazione video locale basata su browser protegge meglio la tua privacy.'
    },
    date: '2025-01-08',
    readTime: {
      'en': '7 min read',
      'zh-CN': '7 分钟阅读',
      'zh-TW': '7 分鐘閱讀',
      'ja': '7分で読める',
      'ko': '7분 소요',
      'fr': '7 min de lecture',
      'de': '7 Min. Lesezeit',
      'es': '7 min de lectura',
      'pt': '7 min de leitura',
      'it': '7 min di lettura'
    },
    category: {
      'en': 'Privacy',
      'zh-CN': '隐私',
      'zh-TW': '隱私',
      'ja': 'プライバシー',
      'ko': '프라이버시',
      'fr': 'Confidentialité',
      'de': 'Datenschutz',
      'es': 'Privacidad',
      'pt': 'Privacidade',
      'it': 'Privacy'
    },
    keywords: {
      'en': ['privacy', 'local processing', 'security', 'data protection'],
      'zh-CN': ['隐私', '本地处理', '安全', '数据保护'],
      'zh-TW': ['隱私', '本地處理', '安全', '數據保護'],
      'ja': ['プライバシー', 'ローカル処理', 'セキュリティ', 'データ保護'],
      'ko': ['프라이버시', '로컬 처리', '보안', '데이터 보호'],
      'fr': ['confidentialité', 'traitement local', 'sécurité', 'protection des données'],
      'de': ['Datenschutz', 'lokale Verarbeitung', 'Sicherheit', 'Datenschutz'],
      'es': ['privacidad', 'procesamiento local', 'seguridad', 'protección de datos'],
      'pt': ['privacidade', 'processamento local', 'segurança', 'proteção de dados'],
      'it': ['privacy', 'elaborazione locale', 'sicurezza', 'protezione dei dati']
    }
  },
  {
    slug: 'frame-extraction-for-ai-datasets-design',
    title: {
      'en': 'Frame Extraction for AI Datasets & Design',
      'zh-CN': '用于 AI 数据集和设计的帧提取',
      'zh-TW': '用於 AI 數據集和設計的幀提取',
      'ja': 'AIデータセットとデザインのフレーム抽出',
      'ko': 'AI 데이터셋 및 디자인을 위한 프레임 추출',
      'fr': 'Extraction de frames pour les datasets IA et le design',
      'de': 'Frame-Extraktion für KI-Datensätze & Design',
      'es': 'Extracción de fotogramas para conjuntos de datos de IA y diseño',
      'pt': 'Extração de quadros para conjuntos de dados de IA e design',
      'it': 'Estrazione di fotogrammi per dataset AI e design'
    },
    excerpt: {
      'en': 'Learn how to extract and prepare video frames for AI training datasets, design projects, and creative workflows. Professional techniques revealed.',
      'zh-CN': '了解如何为 AI 训练数据集、设计项目和创意工作流程提取和准备视频帧。专业技巧大公开。',
      'zh-TW': '了解如何為 AI 訓練數據集、設計項目和創意工作流程提取和準備視頻幀。專業技巧大公開。',
      'ja': 'AIトレーニングデータセット、デザインプロジェクト、クリエイティブワークフロー向けに動画フレームを抽出して準備する方法を学びましょう。',
      'ko': 'AI 교육 데이터셋, 디자인 프로젝트, 크리에이티브 워크플로우를 위해 동영상 프레임을 추출하고 준비하는 방법을 알아보세요.',
      'fr': 'Apprenez à extraire et préparer des frames vidéo pour les datasets d\'entraînement IA.',
      'de': 'Lernen Sie, wie Sie Video-Frames für KI-Trainingsdatensätze und Design-Projekte extrahieren.',
      'es': 'Aprende a extraer y preparar fotogramas de video para conjuntos de datos de entrenamiento de IA.',
      'pt': 'Aprenda a extrair e preparar quadros de vídeo para conjuntos de dados de treinamento de IA.',
      'it': 'Impara come estrarre e preparare fotogrammi video per dataset di training AI e progetti di design.'
    },
    date: '2025-01-05',
    readTime: {
      'en': '9 min read',
      'zh-CN': '9 分钟阅读',
      'zh-TW': '9 分鐘閱讀',
      'ja': '9分で読める',
      'ko': '9분 소요',
      'fr': '9 min de lecture',
      'de': '9 Min. Lesezeit',
      'es': '9 min de lectura',
      'pt': '9 min de leitura',
      'it': '9 min di lettura'
    },
    category: {
      'en': 'Professional',
      'zh-CN': '专业',
      'zh-TW': '專業',
      'ja': 'プロフェッショナル',
      'ko': '전문가',
      'fr': 'Professionnel',
      'de': 'Professionell',
      'es': 'Profesional',
      'pt': 'Profissional',
      'it': 'Professionale'
    },
    keywords: {
      'en': ['AI datasets', 'machine learning', 'design', 'frame extraction'],
      'zh-CN': ['AI数据集', '机器学习', '设计', '帧提取'],
      'zh-TW': ['AI數據集', '機器學習', '設計', '幀提取'],
      'ja': ['AIデータセット', '機械学習', 'デザイン', 'フレーム抽出'],
      'ko': ['AI 데이터셋', '머신 러닝', '디자인', '프레임 추출'],
      'fr': ['datasets IA', 'apprentissage automatique', 'design', 'extraction de frames'],
      'de': ['KI-Datensätze', 'maschinelles Lernen', 'Design', 'Frame-Extraktion'],
      'es': ['conjuntos de datos de IA', 'aprendizaje automático', 'diseño', 'extracción de fotogramas'],
      'pt': ['conjuntos de dados de IA', 'aprendizado de máquina', 'design', 'extração de quadros'],
      'it': ['dataset AI', 'machine learning', 'design', 'estrazione fotogrammi']
    }
  },
  {
    slug: 'how-to-convert-video-to-gif',
    title: {
      'zh-CN': '如何将视频转换为 GIF（完整指南 2026）',
      'zh-TW': '如何將視頻轉換為 GIF（完整指南 2026）',
      'en': 'How to Convert Video to GIF: The Complete Guide (2026)',
      'ja': '動画を GIF に変換する方法（完全ガイド 2026）',
      'ko': '동영상을 GIF로 변환하는 방법 (완전 가이드 2026)',
      'fr': 'Comment convertir une vidéo en GIF : guide complet (2026)',
      'de': 'Video in GIF konvertieren: Der vollständige Leitfaden (2026)',
      'es': 'Cómo convertir un video a GIF: guía completa (2026)',
      'pt': 'Como converter vídeo em GIF: guia completo (2026)',
      'it': 'Come convertire un video in GIF: guida completa (2026)',
    },
    excerpt: {
      'zh-CN': '把任意视频片段变成循环 GIF 的可靠方法：浏览器本地转换、FFmpeg 命令与桌面软件对比，附尺寸、帧率与体积优化技巧。',
      'zh-TW': '把任意視頻片段變成循環 GIF 的可靠方法：瀏覽器本地轉換、FFmpeg 命令與桌面軟體對比，附尺寸、幀率與體積優化技巧。',
      'en': 'Turn any video clip into a looping GIF. Compare browser-based conversion, FFmpeg, and desktop tools, with tips on size, frame rate, and quality.',
      'ja': '任意の動画クリップをループする GIF にする確実な方法。ブラウザでのローカル変換、FFmpeg、デスクトップツールを比較し、サイズやフレームレートの最適化も解説。',
      'ko': '어떤 동영상 클립이든 반복 재생되는 GIF로 만드는 방법. 브라우저 로컬 변환, FFmpeg, 데스크톱 도구를 비교하고 크기와 프레임률 최적화 팁을 소개합니다.',
      'fr': 'Transformez n’importe quel extrait vidéo en GIF en boucle. Comparez la conversion dans le navigateur, FFmpeg et les logiciels de bureau, avec des conseils sur la taille et la qualité.',
      'de': 'Verwandeln Sie jedes Videoclip in ein loopendes GIF. Vergleichen Sie Browser-Konvertierung, FFmpeg und Desktop-Tools – inklusive Tipps zu Größe, Bildrate und Qualität.',
      'es': 'Convierte cualquier clip en un GIF en bucle. Compara la conversión en el navegador, FFmpeg y las herramientas de escritorio, con consejos sobre tamaño y calidad.',
      'pt': 'Transforme qualquer clipe em um GIF em loop. Compare a conversão no navegador, o FFmpeg e ferramentas de desktop, com dicas de tamanho, taxa de quadros e qualidade.',
      'it': 'Trasforma qualsiasi clip in un GIF in loop. Confronta la conversione nel browser, FFmpeg e i programmi desktop, con consigli su dimensioni e qualità.',
    },
    date: '2026-12-18',
    readTime: {
      'zh-CN': '11 分钟阅读',
      'zh-TW': '11 分鐘閱讀',
      'en': '11 min read',
      'ja': '11分で読める',
      'ko': '11분 소요',
      'fr': '11 min de lecture',
      'de': '11 Min. Lesezeit',
      'es': '11 min de lectura',
      'pt': '11 min de leitura',
      'it': '11 min di lettura',
    },
    category: {
      'zh-CN': '教程',
      'zh-TW': '教程',
      'en': 'Tutorial',
      'ja': 'チュートリアル',
      'ko': '튜토리얼',
      'fr': 'Tutoriel',
      'de': 'Anleitung',
      'es': 'Tutorial',
      'pt': 'Tutorial',
      'it': 'Tutorial',
    },
    keywords: {
      'zh-CN': ['视频转 GIF', 'GIF 制作', 'MP4 转 GIF', '在线转换'],
      'zh-TW': ['視頻轉 GIF', 'GIF 製作', 'MP4 轉 GIF', '在線轉換'],
      'en': ['video to gif', 'convert video to gif', 'gif maker', 'mp4 to gif'],
      'ja': ['動画を GIF に', 'GIF 作成', 'MP4 を GIF に', 'オンライン変換'],
      'ko': ['동영상 GIF 변환', 'GIF 만들기', 'MP4 to GIF', '온라인 변환'],
      'fr': ['vidéo en GIF', 'créer un GIF', 'MP4 en GIF', 'conversion en ligne'],
      'de': ['Video zu GIF', 'GIF erstellen', 'MP4 zu GIF', 'online konvertieren'],
      'es': ['video a GIF', 'crear GIF', 'MP4 a GIF', 'convertir en línea'],
      'pt': ['vídeo em GIF', 'criar GIF', 'MP4 em GIF', 'converter online'],
      'it': ['video in GIF', 'creare GIF', 'MP4 in GIF', 'conversione online'],
    }
  },
  {
    slug: 'mp4-to-jpg-convert-video-frames-to-images',
    title: {
      'zh-CN': 'MP4 转 JPG：如何将视频帧转换为图片',
      'zh-TW': 'MP4 轉 JPG：如何將視頻幀轉換為圖片',
      'en': 'MP4 to JPG: How to Convert Video Frames to Images',
      'ja': 'MP4 を JPG に：動画フレームを画像に変換する方法',
      'ko': 'MP4를 JPG로: 동영상 프레임을 이미지로 변환하는 방법',
      'fr': 'MP4 en JPG : convertir des images de vidéo',
      'de': 'MP4 zu JPG: Videoframes in Bilder umwandeln',
      'es': 'MP4 a JPG: cómo convertir fotogramas de video a imágenes',
      'pt': 'MP4 para JPG: como converter quadros de vídeo em imagens',
      'it': 'MP4 in JPG: come convertire i fotogrammi video in immagini',
    },
    excerpt: {
      'zh-CN': '从视频中提取静态图片的完整方法：JPG、PNG、WebP 格式如何选择，浏览器、FFmpeg 与 VLC 三种转换方式，以及批量导出技巧。',
      'zh-TW': '從視頻中提取靜態圖片的完整方法：JPG、PNG、WebP 格式如何選擇，瀏覽器、FFmpeg 與 VLC 三種轉換方式，以及批量導出技巧。',
      'en': 'A complete guide to pulling still images from video: choose between JPG, PNG, and WebP, convert in your browser with FFmpeg or VLC, and export frames in bulk.',
      'ja': '動画から静止画を抽出する完全ガイド。JPG・PNG・WebP の選び方、ブラウザ・FFmpeg・VLC での変換、複数フレームの一括書き出しを解説。',
      'ko': '동영상에서 정지 이미지를 추출하는 완전 가이드. JPG·PNG·WebP 선택법, 브라우저·FFmpeg·VLC 변환, 여러 프레임 일괄 내보내기를 다룹니다.',
      'fr': 'Guide complet pour extraire des images d\'une vidéo : choisir entre JPG, PNG et WebP, convertir dans le navigateur avec FFmpeg ou VLC, et exporter en lot.',
      'de': 'Ein vollständiger Leitfaden zum Extrahieren von Standbildern aus Videos: JPG, PNG oder WebP wählen, im Browser mit FFmpeg oder VLC konvertieren und Frames stapelweise exportieren.',
      'es': 'Guía completa para extraer imágenes fijas de un video: elige entre JPG, PNG y WebP, convierte en el navegador con FFmpeg o VLC y exporta fotogramas en lote.',
      'pt': 'Guia completo para extrair imagens estáticas de um vídeo: escolha entre JPG, PNG e WebP, converta no navegador com FFmpeg ou VLC e exporte quadros em lote.',
      'it': 'Guida completa per estrarre immagini fisse da un video: scegli tra JPG, PNG e WebP, converti nel browser con FFmpeg o VLC ed esporta i fotogrammi in blocco.',
    },
    date: '2026-12-17',
    readTime: {
      'zh-CN': '9 分钟阅读',
      'zh-TW': '9 分鐘閱讀',
      'en': '9 min read',
      'ja': '9分で読める',
      'ko': '9분 소요',
      'fr': '9 min de lecture',
      'de': '9 Min. Lesezeit',
      'es': '9 min de lectura',
      'pt': '9 min de leitura',
      'it': '9 min di lettura',
    },
    category: {
      'zh-CN': '指南',
      'zh-TW': '指南',
      'en': 'Guide',
      'ja': 'ガイド',
      'ko': '가이드',
      'fr': 'Guide',
      'de': 'Ratgeber',
      'es': 'Guía',
      'pt': 'Guia',
      'it': 'Guida',
    },
    keywords: {
      'zh-CN': ['MP4 转 JPG', 'MP4 转 PNG', '视频转图片', '提取视频帧'],
      'zh-TW': ['MP4 轉 JPG', 'MP4 轉 PNG', '視頻轉圖片', '提取視頻幀'],
      'en': ['mp4 to jpg', 'mp4 to png', 'video to jpg', 'video to images'],
      'ja': ['MP4 を JPG に', 'MP4 を PNG に', '動画を画像に', 'フレーム抽出'],
      'ko': ['MP4를 JPG로', 'MP4를 PNG로', '동영상을 이미지로', '프레임 추출'],
      'fr': ['MP4 en JPG', 'MP4 en PNG', 'vidéo en image', 'extraire des frames'],
      'de': ['MP4 zu JPG', 'MP4 zu PNG', 'Video zu Bild', 'Frames extrahieren'],
      'es': ['MP4 a JPG', 'MP4 a PNG', 'video a imagen', 'extraer fotogramas'],
      'pt': ['MP4 para JPG', 'MP4 para PNG', 'vídeo para imagem', 'extrair quadros'],
      'it': ['MP4 in JPG', 'MP4 in PNG', 'video in immagine', 'estrarre fotogrammi'],
    }
  },
  {
    slug: 'how-to-create-a-video-storyboard',
    title: {
      'zh-CN': '如何从视频创建故事板',
      'zh-TW': '如何從視頻創建故事板',
      'en': 'How to Create a Video Storyboard from Any Video',
      'ja': '動画からストーリーボードを作成する方法',
      'ko': '동영상에서 스토리보드 만드는 방법',
      'fr': 'Créer un storyboard vidéo à partir de n\'importe quelle vidéo',
      'de': 'Aus jedem Video ein Storyboard erstellen',
      'es': 'Cómo crear un storyboard de video desde cualquier vídeo',
      'pt': 'Como criar um storyboard de vídeo a partir de qualquer vídeo',
      'it': 'Come creare uno storyboard video da qualsiasi video',
    },
    excerpt: {
      'zh-CN': '把视频变成一整张分镜网格图：浏览器本地生成故事板与 FFmpeg tile 命令对比，附列数、时间戳和背景等可读性设置技巧。',
      'zh-TW': '把視頻變成整張分鏡網格圖：瀏覽器本地生成故事板與 FFmpeg tile 命令對比，附列數、時間戳和背景等可讀性設置技巧。',
      'en': 'Turn a video into a single grid of frames. Compare browser-generated storyboards with the FFmpeg tile filter, plus tips on columns, timestamps, and readable backgrounds.',
      'ja': '動画をフレームのグリッドにまとめる方法。ブラウザ生成のストーリーボードと FFmpeg の tile フィルタを比較し、列数やタイムスタンプの設定も解説。',
      'ko': '동영상을 프레임 그리드로 만드는 방법. 브라우저 스토리보드와 FFmpeg tile 필터를 비교하고 열 개수, 타임스탬프 설정 팁을 소개합니다.',
      'fr': 'Réunissez les images d\'une vidéo dans une grille. Comparez les storyboards générés dans le navigateur au filtre tile de FFmpeg, avec des conseils sur les colonnes et les horodatages.',
      'de': 'Fassen Sie die Frames eines Videos in einer Übersicht zusammen. Vergleichen Sie browserbasierte Storyboards mit dem FFmpeg-Tile-Filter, inklusive Tipps zu Spalten und Zeitstempeln.',
      'es': 'Reúne los fotogramas de un vídeo en una cuadrícula. Compara los storyboards generados en el navegador con el filtro tile de FFmpeg y consejos sobre columnas y marcas de tiempo.',
      'pt': 'Reúna os quadros de um vídeo em uma grade. Compare storyboards gerados no navegador com o filtro tile do FFmpeg, além de dicas sobre colunas e carimbos de data/hora.',
      'it': 'Raggruppa i fotogrammi di un video in una griglia. Confronta gli storyboard generati nel browser con il filtro tile di FFmpeg e i consigli su colonne e timestamp.',
    },
    date: '2026-12-16',
    readTime: {
      'zh-CN': '8 分钟阅读',
      'zh-TW': '8 分鐘閱讀',
      'en': '8 min read',
      'ja': '8分で読める',
      'ko': '8분 소요',
      'fr': '8 min de lecture',
      'de': '8 Min. Lesezeit',
      'es': '8 min de lectura',
      'pt': '8 min de leitura',
      'it': '8 min di lettura',
    },
    category: {
      'zh-CN': '教程',
      'zh-TW': '教程',
      'en': 'Tutorial',
      'ja': 'チュートリアル',
      'ko': '튜토리얼',
      'fr': 'Tutoriel',
      'de': 'Anleitung',
      'es': 'Tutorial',
      'pt': 'Tutorial',
      'it': 'Tutorial',
    },
    keywords: {
      'zh-CN': ['视频故事板', '分镜表', '视频缩略图网格', '联系表'],
      'zh-TW': ['視頻故事板', '分鏡表', '視頻縮略圖網格', '聯繫表'],
      'en': ['video storyboard', 'storyboard maker', 'video contact sheet', 'film storyboard'],
      'ja': ['動画ストーリーボード', 'ストーリーボード作成', 'コンタクトシート', '絵コンテ'],
      'ko': ['동영상 스토리보드', '스토리보드 제작', '컨택트 시트', '필름 스토리보드'],
      'fr': ['storyboard vidéo', 'créer un storyboard', 'planche contact', 'storyboard film'],
      'de': ['Video-Storyboard', 'Storyboard erstellen', 'Kontaktbogen', 'Film-Storyboard'],
      'es': ['storyboard de video', 'crear storyboard', 'hoja de contactos', 'storyboard de película'],
      'pt': ['storyboard de vídeo', 'criar storyboard', 'folha de contato', 'storyboard de filme'],
      'it': ['storyboard video', 'creare storyboard', 'foglio di contatti', 'storyboard film'],
    }
  },
  {
    slug: 'jpeg-vs-png-vs-webp-video-frames',
    title: {
      'en': 'JPG vs PNG vs WebP for Video Frames: Measured File Sizes and When to Use Each',
      'zh-CN': '视频帧存 JPG、PNG 还是 WebP：实测体积与选择指南',
      'zh-TW': '影片影格存 JPG、PNG 還是 WebP：實測體積與選擇指南',
      'ja': '動画フレームは JPG・PNG・WebP のどれか：実測ファイルサイズと選び方',
      'ko': '동영상 프레임은 JPG, PNG, WebP 중 무엇으로 저장할까: 실측 크기와 선택 기준',
      'fr': 'JPG, PNG ou WebP pour les images vidéo : tailles mesurées et choix',
      'de': 'JPG, PNG oder WebP für Video-Frames: Gemessene Dateigrößen und Entscheidungshilfe',
      'es': 'JPG, PNG o WebP para fotogramas de vídeo: tamaños medidos y cuándo usar cada uno',
      'pt': 'JPG, PNG ou WebP para quadros de vídeo: tamanhos medidos e quando usar cada um',
      'it': 'JPG, PNG o WebP per i fotogrammi video: dimensioni misurate e quando sceglierli',
    },
    excerpt: {
      'en': 'A reproducible sips benchmark on a 1200×630 frame: JPEG q50 was 72,854 bytes while q100 hit 490,822. Real numbers, resolution crossover, and a format decision table.',
      'zh-CN': '用 sips 对 1200×630 帧做可复现实测：JPEG q50 仅 72,854 字节，q100 却达 490,822 字节。附分辨率交叉点、数据表与格式决策表。',
      'zh-TW': '以 sips 對 1200×630 影格做可重現實測：JPEG q50 僅 72,854 位元組，q100 卻達 490,822 位元組。附解析度交叉點、數據表與格式決策表。',
      'ja': '1200×630 のフレームを sips で再現可能なベンチマーク。JPEG q50 は 72,854 バイト、q100 は 490,822 バイト。解像度の分岐点と選択表つき。',
      'ko': '1200×630 프레임을 sips로 재현 가능하게 측정했습니다. JPEG q50은 72,854바이트, q100은 490,822바이트. 해상도 전환점과 포맷 선택표 포함.',
      'fr': 'Un banc d’essai reproductible avec sips sur une image 1200×630 : 72 854 octets en JPEG q50 contre 490 822 en q100. Seuil de résolution et tableau décisionnel.',
      'de': 'Ein reproduzierbarer sips-Test an einem 1200×630-Frame: JPEG q50 = 72.854 Bytes, q100 = 490.822 Bytes. Mit Auflösungs-Kipppunkt und Entscheidungstabelle.',
      'es': 'Una prueba reproducible con sips sobre un fotograma de 1200×630: JPEG q50 ocupa 72.854 bytes frente a 490.822 bytes en q100. Incluye tabla de decisión.',
      'pt': 'Um benchmark reproduzível com sips em um quadro 1200×630: JPEG q50 tem 72.854 bytes e q100 chega a 490.822 bytes. Inclui ponto de virada de resolução e tabela.',
      'it': 'Un test riproducibile con sips su un fotogramma 1200×630: JPEG q50 = 72.854 byte, q100 = 490.822 byte. Con soglia di risoluzione e tabella decisionale.',
    },
    date: '2026-12-27',
    readTime: {
      'zh-CN': '10 分钟阅读',
      'zh-TW': '10 分鐘閱讀',
      'en': '10 min read',
      'ja': '10分で読める',
      'ko': '10분 소요',
      'fr': '10 min de lecture',
      'de': '10 Min. Lesezeit',
      'es': '10 min de lectura',
      'pt': '10 min de leitura',
      'it': '10 min di lettura',
    },
    category: {
      'zh-CN': '实测',
      'zh-TW': '實測',
      'en': 'Benchmark',
      'ja': 'ベンチマーク',
      'ko': '벤치마크',
      'fr': 'Mesures',
      'de': 'Messung',
      'es': 'Pruebas',
      'pt': 'Testes',
      'it': 'Benchmark',
    },
    keywords: {
      'en': ['jpg vs png', 'video to jpg', 'mp4 to png', 'extract frames from video'],
      'zh-CN': ['jpg与png对比', '视频转jpg', 'mp4转png', '视频帧提取'],
      'zh-TW': ['jpg與png對比', '影片轉jpg', 'mp4轉png', '影片影格提取'],
      'ja': ['jpg vs png', '動画をjpgに', 'mp4をpngに', 'フレーム抽出'],
      'ko': ['jpg vs png', '동영상 jpg 변환', 'mp4 png 변환', '프레임 추출'],
      'fr': ['jpg vs png', 'vidéo vers jpg', 'mp4 vers png', 'extraction de frames'],
      'de': ['jpg vs png', 'Video zu JPG', 'MP4 zu PNG', 'Video-Frame-Extraktion'],
      'es': ['jpg vs png', 'video a jpg', 'mp4 a png', 'extracción de fotogramas'],
      'pt': ['jpg vs png', 'vídeo para jpg', 'mp4 para png', 'extração de quadros'],
      'it': ['jpg vs png', 'video in jpg', 'mp4 in png', 'estrazione fotogrammi'],
    },
  },
  {
    slug: 'why-video-to-gif-files-get-huge',
    title: {
      'en': 'Why Video-to-GIF Files Get Huge: A Measured Breakdown of Palette, Resolution, and Frame Rate',
      'zh-CN': '视频转 GIF 为什么体积爆炸：调色板、分辨率与帧率实测拆解',
      'zh-TW': '影片轉 GIF 為何體積爆量：調色板、解析度與幀率實測拆解',
      'ja': '動画から GIF を作ると巨大になる理由：パレット・解像度・フレームレートの実測',
      'ko': '동영상 GIF 파일이 커지는 이유: 팔레트·해상도·프레임레이트 실측 분석',
      'fr': 'Pourquoi les GIF vidéo sont énormes : palette, résolution et cadence mesurées',
      'de': 'Warum Video-GIFs so groß werden: Gemessene Palette, Auflösung und Bildrate',
      'es': 'Por qué los GIF de vídeo son tan grandes: paleta, resolución y fps medidos',
      'pt': 'Por que GIFs de vídeo ficam enormes: paleta, resolução e FPS medidos',
      'it': 'Perché i GIF da video diventano enormi: palette, risoluzione e fps misurati',
    },
    excerpt: {
      'en': 'Real GIF89a encoding tests: 960×540 weighed 2,038,918 bytes; 480×270 at 5 fps dropped to 303,865 (−85.1%). The structural reasons and the order to cut size.',
      'zh-CN': '真实 GIF89a 编码实测：960×540 达 2,038,918 字节，480×270 @5fps 降至 303,865（−85.1%）。拆解结构性原因与减体积的正确顺序。',
      'zh-TW': '真實 GIF89a 編碼實測：960×540 達 2,038,918 位元組，480×270 @5fps 降至 303,865（−85.1%）。拆解結構性原因與減肥順序。',
      'ja': '実際の GIF89a エンコード結果：960×540 は 2,038,918 バイト、480×270・5fps は 303,865 バイト（−85.1%）。構造的な理由と縮小手順を解説。',
      'ko': '실제 GIF89a 인코딩 테스트: 960×540은 2,038,918바이트, 480×270 5fps는 303,865바이트(−85.1%). 구조적 원인과 용량 줄이기 순서.',
      'fr': 'Encodages GIF89a réels : 2 038 918 octets en 960×540 contre 303 865 en 480×270 à 5 fps (−85,1 %). Causes structurelles et ordre des réglages.',
      'de': 'Echte GIF89a-Tests: 960×540 = 2.038.918 Bytes, 480×270 bei 5 fps = 303.865 Bytes (−85,1 %). Strukturelle Ursachen und die richtige Reihenfolge.',
      'es': 'Pruebas reales de codificación GIF89a: 2.038.918 bytes en 960×540 frente a 303.865 en 480×270 a 5 fps (−85,1 %). Causas y orden para reducirlos.',
      'pt': 'Testes reais de codificação GIF89a: 2.038.918 bytes em 960×540 contra 303.865 em 480×270 a 5 fps (−85,1%). Causas estruturais e ordem de redução.',
      'it': 'Test reali di codifica GIF89a: 2.038.918 byte a 960×540 contro 303.865 a 480×270 5 fps (−85,1%). Cause strutturali e ordine giusto per ridurli.',
    },
    date: '2026-12-26',
    readTime: {
      'zh-CN': '11 分钟阅读',
      'zh-TW': '11 分鐘閱讀',
      'en': '11 min read',
      'ja': '11分で読める',
      'ko': '11분 소요',
      'fr': '11 min de lecture',
      'de': '11 Min. Lesezeit',
      'es': '11 min de lectura',
      'pt': '11 min de leitura',
      'it': '11 min di lettura',
    },
    category: {
      'zh-CN': '实测',
      'zh-TW': '實測',
      'en': 'Benchmark',
      'ja': 'ベンチマーク',
      'ko': '벤치마크',
      'fr': 'Mesures',
      'de': 'Messung',
      'es': 'Pruebas',
      'pt': 'Testes',
      'it': 'Benchmark',
    },
    keywords: {
      'en': ['video to gif', 'gif file size', 'reduce gif size', 'mp4 to gif'],
      'zh-CN': ['视频转gif', 'gif体积', '减小gif大小', 'mp4转gif'],
      'zh-TW': ['影片轉gif', 'gif體積', '縮小gif', 'mp4轉gif'],
      'ja': ['動画をgifに', 'gif ファイルサイズ', 'gif 圧縮', 'mp4をgifに'],
      'ko': ['동영상 gif 변환', 'gif 용량', 'gif 크기 줄이기', 'mp4 gif'],
      'fr': ['vidéo vers gif', 'taille gif', 'réduire taille gif', 'mp4 vers gif'],
      'de': ['Video zu GIF', 'GIF-Dateigröße', 'GIF verkleinern', 'MP4 zu GIF'],
      'es': ['video a gif', 'tamaño gif', 'reducir tamaño gif', 'mp4 a gif'],
      'pt': ['vídeo para gif', 'tamanho do gif', 'reduzir gif', 'mp4 para gif'],
      'it': ['video in gif', 'dimensione gif', 'ridurre gif', 'mp4 in gif'],
    },
  },
  {
    slug: 'browser-local-video-frame-extraction-architecture',
    title: {
      'en': 'How Browser-Only Video Frame Extraction Works: WebCodecs, FFmpeg.wasm, and the COEP Trade-off',
      'zh-CN': '纯浏览器视频抽帧如何工作：WebCodecs、FFmpeg.wasm 与 COEP 取舍',
      'zh-TW': '純瀏覽器影片抽幀如何運作：WebCodecs、FFmpeg.wasm 與 COEP 取捨',
      'ja': 'ブラウザだけで動画フレームを抽出する仕組み：WebCodecs、FFmpeg.wasm、COEP のトレードオフ',
      'ko': '브라우저에서만 동영상 프레임을 추출하는 원리: WebCodecs, FFmpeg.wasm, COEP 트레이드오프',
      'fr': 'Comment fonctionne l’extraction de frames 100 % navigateur : WebCodecs, FFmpeg.wasm et le compromis COEP',
      'de': 'Wie Frame-Extraktion rein im Browser funktioniert: WebCodecs, FFmpeg.wasm und der COEP-Kompromiss',
      'es': 'Cómo funciona la extracción de fotogramas solo en el navegador: WebCodecs, FFmpeg.wasm y el compromiso COEP',
      'pt': 'Como funciona a extração de quadros só no navegador: WebCodecs, FFmpeg.wasm e o compromisso COEP',
      'it': 'Come funziona l’estrazione dei fotogrammi solo nel browser: WebCodecs, FFmpeg.wasm e il compromesso COEP',
    },
    excerpt: {
      'en': 'Inside a no-upload frame extractor: native decode vs WebCodecs vs FFmpeg.wasm, measured page sizes, and why COOP/COEP is scoped to /app instead of the whole site.',
      'zh-CN': '拆解不上传的抽帧架构：原生解码、WebCodecs 与 FFmpeg.wasm 对比，实测页面体积，以及为何 COOP/COEP 只加在 /app 而非全站。',
      'zh-TW': '拆解不上傳的抽幀架構：原生解碼、WebCodecs 與 FFmpeg.wasm 對比，實測頁面體積，以及為何 COOP/COEP 只套用在 /app。',
      'ja': 'アップロード不要のフレーム抽出アーキテクチャを解説。ネイティブ復号・WebCodecs・FFmpeg.wasm の比較、実測ページサイズ、COEP を /app に限定する理由。',
      'ko': '업로드 없는 추출 아키텍처: 네이티브 디코딩·WebCodecs·FFmpeg.wasm 비교, 실측 페이지 크기, COEP를 /app에만 적용하는 이유.',
      'fr': 'Architecture sans envoi de fichier : décodage natif, WebCodecs et FFmpeg.wasm, tailles de pages mesurées, et pourquoi COOP/COEP est limité à /app.',
      'de': 'Architektur ohne Upload: native Dekodierung, WebCodecs und FFmpeg.wasm, gemessene Seitengrößen und warum COOP/COEP nur auf /app gilt.',
      'es': 'Arquitectura sin subir archivos: decodificación nativa, WebCodecs y FFmpeg.wasm, tamaños medidos y por qué COOP/COEP se limita a /app.',
      'pt': 'Arquitetura sem upload: decodificação nativa, WebCodecs e FFmpeg.wasm, tamanhos medidos e por que COOP/COEP fica só em /app.',
      'it': 'Architettura senza upload: decodifica nativa, WebCodecs e FFmpeg.wasm, dimensioni misurate e perché COOP/COEP è limitato a /app.',
    },
    date: '2026-12-25',
    readTime: {
      'zh-CN': '12 分钟阅读',
      'zh-TW': '12 分鐘閱讀',
      'en': '12 min read',
      'ja': '12分で読める',
      'ko': '12분 소요',
      'fr': '12 min de lecture',
      'de': '12 Min. Lesezeit',
      'es': '12 min de lectura',
      'pt': '12 min de leitura',
      'it': '12 min di lettura',
    },
    category: {
      'zh-CN': '工程',
      'zh-TW': '工程',
      'en': 'Engineering',
      'ja': '技術',
      'ko': '기술',
      'fr': 'Ingénierie',
      'de': 'Technik',
      'es': 'Ingeniería',
      'pt': 'Engenharia',
      'it': 'Ingegneria',
    },
    keywords: {
      'en': ['local video processing', 'webcodecs', 'ffmpeg wasm', 'video frame extractor'],
      'zh-CN': ['本地视频处理', 'webcodecs', 'ffmpeg wasm', '视频帧提取器'],
      'zh-TW': ['本機影片處理', 'webcodecs', 'ffmpeg wasm', '影片影格提取器'],
      'ja': ['ローカル動画処理', 'WebCodecs', 'FFmpeg.wasm', 'フレーム抽出'],
      'ko': ['로컬 동영상 처리', 'WebCodecs', 'FFmpeg.wasm', '프레임 추출기'],
      'fr': ['traitement vidéo local', 'WebCodecs', 'FFmpeg.wasm', 'extracteur de frames'],
      'de': ['lokale Videoverarbeitung', 'WebCodecs', 'FFmpeg.wasm', 'Frame-Extraktor'],
      'es': ['procesamiento local de video', 'WebCodecs', 'FFmpeg.wasm', 'extractor de fotogramas'],
      'pt': ['processamento local de vídeo', 'WebCodecs', 'FFmpeg.wasm', 'extrator de quadros'],
      'it': ['elaborazione video locale', 'WebCodecs', 'FFmpeg.wasm', 'estrattore di fotogrammi'],
    },
  },
  {
    slug: 'ffmpeg-extract-frames-exact-timestamp',
    title: {
      'en': 'Extracting an Exact Frame from Video: Timestamps, GOPs, and Why -ss Placement Matters',
      'zh-CN': '精确提取视频某一帧：时间戳、GOP 与 -ss 位置的影响',
      'zh-TW': '精確擷取影片某一影格：時間戳、GOP 與 -ss 位置影響',
      'ja': '動画から正確な 1 フレームを取り出す：タイムスタンプ、GOP、-ss の位置',
      'ko': '동영상에서 정확한 프레임 추출: 타임스탬프, GOP, -ss 위치의 차이',
      'fr': 'Extraire une frame exacte d’une vidéo : horodatages, GOP et position de -ss',
      'de': 'Ein exaktes Video-Frame extrahieren: Zeitstempel, GOPs und die Position von -ss',
      'es': 'Extraer un fotograma exacto de un vídeo: marcas de tiempo, GOP y la posición de -ss',
      'pt': 'Extrair um quadro exato de vídeo: timestamps, GOPs e a posição de -ss',
      'it': 'Estrarre un fotogramma esatto da un video: timestamp, GOP e la posizione di -ss',
    },
    excerpt: {
      'en': 'PTS vs DTS, keyframe seeking, -ss before or after -i, select=eq(n,...) and -vsync 0 — reproducible FFmpeg commands plus a symptom-to-fix checklist.',
      'zh-CN': 'PTS 与 DTS、关键帧定位、-ss 放在 -i 前后、select=eq(n,...) 与 -vsync 0：可复现 FFmpeg 命令与症状排查表。',
      'zh-TW': 'PTS 與 DTS、關鍵影格定位、-ss 置於 -i 前後、select=eq(n,...) 與 -vsync 0：可重現指令與症狀排查表。',
      'ja': 'PTS と DTS、キーフレームシーク、-ss の配置、select=eq(n,...) と -vsync 0。再現可能な FFmpeg コマンドと対処表。',
      'ko': 'PTS vs DTS, 키프레임 탐색, -ss 위치, select=eq(n,...) 및 -vsync 0. 재현 가능한 FFmpeg 명령과 증상별 해결표.',
      'fr': 'PTS vs DTS, recherche par image clé, -ss avant ou après -i, select=eq(n,...) et -vsync 0 : commandes FFmpeg reproductibles et tableau de dépannage.',
      'de': 'PTS vs. DTS, Keyframe-Suche, -ss vor oder nach -i, select=eq(n,...) und -vsync 0 — reproduzierbare FFmpeg-Befehle und Fehlercheckliste.',
      'es': 'PTS frente a DTS, búsqueda por keyframe, -ss antes o después de -i, select=eq(n,...) y -vsync 0: comandos FFmpeg reproducibles y tabla de soluciones.',
      'pt': 'PTS vs DTS, busca por keyframe, -ss antes ou depois de -i, select=eq(n,...) e -vsync 0: comandos reproduzíveis e tabela de correções.',
      'it': 'PTS vs DTS, ricerca sui keyframe, -ss prima o dopo -i, select=eq(n,...) e -vsync 0: comandi FFmpeg riproducibili e tabella dei sintomi.',
    },
    date: '2026-12-24',
    readTime: {
      'zh-CN': '10 分钟阅读',
      'zh-TW': '10 分鐘閱讀',
      'en': '10 min read',
      'ja': '10分で読める',
      'ko': '10분 소요',
      'fr': '10 min de lecture',
      'de': '10 Min. Lesezeit',
      'es': '10 min de lectura',
      'pt': '10 min de leitura',
      'it': '10 min di lettura',
    },
    category: {
      'zh-CN': '技术指南',
      'zh-TW': '技術指南',
      'en': 'Technical Guide',
      'ja': '技術ガイド',
      'ko': '기술 가이드',
      'fr': 'Guide technique',
      'de': 'Technischer Leitfaden',
      'es': 'Guía técnica',
      'pt': 'Guia técnico',
      'it': 'Guida tecnica',
    },
    keywords: {
      'en': ['ffmpeg extract frame', 'extract frame video', 'video frame extraction', 'exact timestamp'],
      'zh-CN': ['ffmpeg提取帧', '提取视频帧', '精确时间戳', '视频帧提取'],
      'zh-TW': ['ffmpeg擷取影格', '擷取影片影格', '精確時間戳', '影格提取'],
      'ja': ['ffmpeg フレーム抽出', '動画フレーム抽出', '正確なタイムスタンプ'],
      'ko': ['ffmpeg 프레임 추출', '동영상 프레임 추출', '정확한 타임스탬프'],
      'fr': ['ffmpeg extraire frame', 'extraire image vidéo', 'horodatage exact'],
      'de': ['ffmpeg Frame extrahieren', 'Video-Frame extrahieren', 'genauer Zeitstempel'],
      'es': ['ffmpeg extraer fotograma', 'extraer frame de video', 'marca de tiempo exacta'],
      'pt': ['ffmpeg extrair quadro', 'extrair frame de vídeo', 'timestamp exato'],
      'it': ['ffmpeg estrarre fotogramma', 'estrarre frame video', 'timestamp esatto'],
    },
  },
  {
    slug: 'video-screenshot-vs-frame-extraction',
    title: {
      'en': 'Video Screenshot vs. Frame Extraction: What Actually Differs and Which One to Use',
      'zh-CN': '视频截图与提取帧有什么区别？该用哪一个',
      'zh-TW': '影片截圖與擷取影格有什麼區別？該用哪一個',
      'ja': '動画のスクリーンショットとフレーム抽出の違い、使い分け',
      'ko': '동영상 캡처와 프레임 추출의 차이, 언제 무엇을 쓸까',
      'fr': 'Capture d’écran vidéo ou extraction de frame : quelle différence et que choisir',
      'de': 'Video-Screenshot oder Frame-Extraktion: Was ist der Unterschied und wann wofür?',
      'es': 'Captura de pantalla vs. extracción de fotogramas: diferencias reales y cuándo usar cada una',
      'pt': 'Captura de tela vs. extração de quadro: o que muda e quando usar cada uma',
      'it': 'Screenshot video o estrazione di fotogramma: differenze reali e quando scegliere',
    },
    excerpt: {
      'en': 'A screenshot captures the composited screen; frame extraction decodes the native bitstream. Compare resolution, overlays, color pipeline, DRM, and the decision rules.',
      'zh-CN': '截图捕获的是合成后的屏幕，抽帧解码的是原始码流。逐项对比分辨率、播放器控件、色彩管线、DRM 与适用场景。',
      'zh-TW': '截圖擷取的是合成後的畫面，抽幀解碼的是原始碼流。逐項對比解析度、播放器介面、色彩管線、DRM 與適用場景。',
      'ja': 'スクショは合成後の画面、フレーム抽出は元のビットストリームを復号します。解像度・UI・色管理・DRM を比較して選び方を解説。',
      'ko': '캡처는 합성된 화면을, 프레임 추출은 원본 비트스트림을 디코딩합니다. 해상도·UI·색상 파이프라인·DRM을 비교해 선택 기준을 제시합니다.',
      'fr': 'La capture lit le buffer composité, l’extraction décode le flux natif. Comparaison résolution, overlays, couleur, DRM et cas d’usage.',
      'de': 'Ein Screenshot erfasst den zusammengesetzten Bildschirm, die Extraktion dekodiert den Originalstrom. Vergleich von Auflösung, Overlays, Farbe, DRM.',
      'es': 'La captura lee el buffer compuesto; la extracción decodifica el flujo original. Comparativa de resolución, controles, color, DRM y casos de uso.',
      'pt': 'A captura lê o buffer composto; a extração decodifica o fluxo original. Comparação de resolução, sobreposições, cor, DRM e casos de uso.',
      'it': 'Lo screenshot cattura il buffer composto, l’estrazione decodifica il flusso originale. Confronto su risoluzione, overlay, colore, DRM e usi.',
    },
    date: '2026-12-23',
    readTime: {
      'zh-CN': '9 分钟阅读',
      'zh-TW': '9 分鐘閱讀',
      'en': '9 min read',
      'ja': '9分で読める',
      'ko': '9분 소요',
      'fr': '9 min de lecture',
      'de': '9 Min. Lesezeit',
      'es': '9 min de lectura',
      'pt': '9 min de leitura',
      'it': '9 min di lettura',
    },
    category: {
      'zh-CN': '指南',
      'zh-TW': '指南',
      'en': 'Guide',
      'ja': 'ガイド',
      'ko': '가이드',
      'fr': 'Guide',
      'de': 'Leitfaden',
      'es': 'Guía',
      'pt': 'Guia',
      'it': 'Guida',
    },
    keywords: {
      'en': ['video screenshot', 'extract frame from video', 'screen capture', 'video frame extractor'],
      'zh-CN': ['视频截图', '提取视频帧', '屏幕捕获', '视频帧提取器'],
      'zh-TW': ['影片截圖', '擷取影片影格', '螢幕擷取', '影格提取器'],
      'ja': ['動画スクリーンショット', '動画フレーム抽出', '画面キャプチャ'],
      'ko': ['동영상 스크린샷', '동영상 프레임 추출', '화면 캡처'],
      'fr': ['capture vidéo', 'extraire image vidéo', 'capture d’écran'],
      'de': ['Video-Screenshot', 'Frame aus Video extrahieren', 'Bildschirmaufnahme'],
      'es': ['captura de video', 'extraer fotograma de video', 'captura de pantalla'],
      'pt': ['captura de vídeo', 'extrair quadro de vídeo', 'captura de tela'],
      'it': ['screenshot video', 'estrarre fotogramma da video', 'cattura schermo'],
    },
  },
];

export function BlogPage({ onNavigate }: BlogPageProps) {
  const { currentLanguage, applyPageSEO } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);

  const t = createBlogT(currentLanguage);

  useEffect(() => {
    setIsVisible(true);
    window.scrollTo(0, 0);
  }, []);

  // 页面级 SEO：独立的 title/description/canonical/hreflang + Blog 结构化数据
  useEffect(() => {
    const isZh = currentLanguage.startsWith('zh');
    applyPageSEO({
      path: '/blog',
      title: isZh
        ? '视频取帧教程与工具评测 | Vidtill 博客'
        : 'Video Frame Extraction Guides & Tool Reviews | Vidtill Blog',
      description: isZh
        ? 'Vidtill 博客：视频抽帧教程、免费工具横评、隐私与本地处理解析、AI 数据集取帧实践。'
        : 'Vidtill blog: video frame extraction tutorials, free tool comparisons, local-processing privacy explainers, and frame extraction workflows for AI datasets and design.',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'Vidtill Blog',
          url: 'https://vidtill.com/blog',
          inLanguage: currentLanguage,
          blogPost: articles.map((a) => ({
            '@type': 'BlogPosting',
            headline: a.title[currentLanguage] || a.title['en'],
            description: a.excerpt[currentLanguage] || a.excerpt['en'],
            url: `https://vidtill.com/blog/${a.slug}`,
            datePublished: a.date,
          })),
        },
      ],
    });
  }, [currentLanguage, applyPageSEO]);

  const handleArticleClick = (slug: string) => {
    onNavigate('article', slug);
  };

  const handleBackToHome = () => {
    onNavigate('app');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div 
          className="absolute w-[600px] h-[600px] rounded-full opacity-20 blur-[150px]"
          style={{
            background: 'radial-gradient(circle, rgba(245,158,11,0.4) 0%, transparent 70%)',
            top: '10%',
            left: '-10%',
          }}
        />
        <div 
          className="absolute w-[500px] h-[500px] rounded-full opacity-15 blur-[120px]"
          style={{
            background: 'radial-gradient(circle, rgba(249,115,22,0.4) 0%, transparent 70%)',
            bottom: '10%',
            right: '-5%',
          }}
        />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0f]/80 backdrop-blur-2xl border-b border-amber-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            <button 
              onClick={handleBackToHome}
              className="flex items-center gap-2 text-zinc-400 hover:text-amber-400 transition-colors group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="text-sm font-medium">{t('backToHome')}</span>
            </button>

            <div className="flex items-center gap-2">
              <div className="relative p-2 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-lg border border-amber-400/40">
                <Camera className="w-5 h-5 text-amber-400" />
              </div>
              <span className="text-xl font-bold">
                <span className="bg-gradient-to-r from-amber-300 to-orange-300 bg-clip-text text-transparent">Vid</span>
                <span className="text-zinc-500">till</span>
                <span className="text-zinc-600 ml-2">Blog</span>
              </span>
            </div>

            <div className="hidden sm:block w-24" /> {/* Spacer for centering */}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 sm:pt-32 pb-12 sm:pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div 
            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500/20 to-orange-500/20 backdrop-blur-xl rounded-full border border-amber-400/40 mb-6 shadow-lg shadow-amber-500/10">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span className="text-sm font-bold text-amber-200">{t('subtitle')}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4 leading-tight">
              <span className="bg-gradient-to-r from-amber-300 via-orange-300 to-rose-300 bg-clip-text text-transparent">
                {t('title')}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              {t('description')}
            </p>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="relative pb-16 sm:pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, index) => (
              <a
                key={article.slug}
                href={`/blog/${article.slug}`}
                onClick={(e) => {
                  // 保留真实 href 供爬虫抓取；正常点击走 SPA 导航
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                  e.preventDefault();
                  handleArticleClick(article.slug);
                }}
                className={`group relative block bg-gradient-to-br from-zinc-900/90 to-zinc-900/50 backdrop-blur-xl rounded-2xl border border-zinc-700 hover:border-amber-500/50 transition-all duration-500 hover:scale-[1.02] overflow-hidden shadow-2xl shadow-black/50 cursor-pointer ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative p-6">
                  {/* Category Badge */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 rounded-full border border-amber-500/20 mb-4">
                    <span className="text-xs font-semibold text-amber-400">{article.category[currentLanguage] || article.category['en']}</span>
                  </div>

                  {/* Title */}
                  <h2 className="text-lg font-bold mb-3 text-white group-hover:text-amber-300 transition-colors line-clamp-2">
                    {article.title[currentLanguage] || article.title['en']}
                  </h2>

                  {/* Excerpt */}
                  <p className="text-sm text-zinc-400 leading-relaxed mb-4 line-clamp-3">
                    {article.excerpt[currentLanguage] || article.excerpt['en']}
                  </p>

                  {/* Meta Info */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-500 mb-4">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{article.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{article.readTime[currentLanguage] || article.readTime['en']}</span>
                    </div>
                  </div>

                  {/* Keywords */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {(article.keywords[currentLanguage] || article.keywords['en']).slice(0, 3).map((keyword) => (
                      <span 
                        key={keyword}
                        className="px-2 py-1 bg-zinc-800/80 rounded text-xs text-zinc-400"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>

                  {/* Read More Link */}
                  <div className="flex items-center gap-2 text-amber-400 group-hover:text-amber-300 transition-colors">
                    <span className="text-sm font-semibold">{t('readArticle')}</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-12 sm:py-16 border-t border-zinc-800/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-white">
            {t('ctaTitle')}
          </h2>
          <p className="text-zinc-400 mb-6 max-w-xl mx-auto">
            {t('ctaDescription')}
          </p>
          <a
            href="/app"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
              e.preventDefault();
              handleBackToHome();
            }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-xl hover:from-amber-400 hover:to-orange-400 transition-all duration-300 hover:scale-105 shadow-xl shadow-amber-500/30"
          >
            <Camera className="w-5 h-5" />
            <span>{t('startExtracting')}</span>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-zinc-800/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-lg border border-amber-400/40">
                <Camera className="w-5 h-5 text-amber-400" />
              </div>
              <span className="text-lg font-bold">
                <span className="bg-gradient-to-r from-amber-300 to-orange-300 bg-clip-text text-transparent">Vid</span>
                <span className="text-zinc-500">till</span>
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              <a
                href="/video-to-images"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                  e.preventDefault();
                  onNavigate('videoToImages');
                }}
                className="text-sm text-zinc-400 hover:text-amber-400 transition-colors"
              >
                Video to Images
              </a>
              <a
                href="/about"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                  e.preventDefault();
                  onNavigate('about');
                }}
                className="text-sm text-zinc-400 hover:text-amber-400 transition-colors"
              >
                {t('footer.about') as string}
              </a>
              <a
                href="/privacy"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                  e.preventDefault();
                  onNavigate('privacy');
                }}
                className="text-sm text-zinc-400 hover:text-amber-400 transition-colors"
              >
                {t('footer.privacy') as string}
              </a>
              <button
                onClick={() => setFeedbackOpen(true)}
                className="text-sm text-zinc-400 hover:text-amber-400 transition-colors cursor-pointer"
              >
                {t('footer.feedback') as string}
              </button>
            </div>
          </div>

          <p className="mt-6 text-sm text-zinc-500 text-center border-t border-zinc-800/50 pt-6">
            © 2026 Vidtill. {t('footer.copyright') as string}
          </p>
        </div>
      </footer>

      <FeedbackDialog
        isOpen={feedbackOpen}
        onClose={() => setFeedbackOpen(false)}
        page="blog"
      />
    </div>
  );
}
