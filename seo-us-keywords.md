# Vidtill 美国市场关键词清单（2026-12）

筛选口径：美国区月搜索量 > 500；必须对应产品**实际可用的功能**，而不是仅靠宣传文案沾边。数据来源为 seodata.dev 公开关键词接口（底层为 Google Ads 数据，缓存时间 2026-08 ~ 2026-09），CPC 为美元。同义词族的量级相近，不应相加。

---

## S 级：核心抽帧词（首页主攻，完全匹配）

| 关键词 | 美国月搜索量 | CPC | 对应功能 |
|---|---:|---:|---|
| video frame extractor | 1,900 | $4.66 | 6 种抽帧模式（首页 H1 已在用） |
| extract frames from video | 1,900 | $4.66 | 时间间隔 / 帧间隔 / 固定 FPS / 精确时间点 |
| extract frames from a video | 1,900 | $4.66 | 同上 |
| frame extractor from video | 1,900 | $9.35 | 同上（商业意图很强） |
| video frame extract | 1,900 | $4.66 | 同上 |
| video frame extraction | 1,300 | $3.77 | 同上 |
| extracting frames from video | 1,300 | $2.12 | 同上 |
| frame extraction from video | 1,300 | $3.77 | 同上 |
| video extract frames | 1,300 | $3.77 | 同上 |
| extract frame video | 1,300 | — | 同上 |
| video frames extractor | 1,300 | — | 同上 |

**落地建议**：首页只锁 `video frame extractor` + `extract frames from video` 两个主词，其余作为同义词自然出现在 H2 / FAQ / meta 中，不要为每组近义词单独建页（会自我竞争）。

## A 级：截图 / 图片导出词（产品能力等价，转化意图明确）

| 关键词 | 美国月搜索量 | CPC | 匹配说明 |
|---|---:|---:|---|
| frames of video | 2,900 | $1.02 | 抽帧结果本身就是视频帧图片，偏信息型 |
| video screenshot / video screenshots | 2,400 | $4.38 | 抽帧=高清截图，支持 PNG/JPG/WebP |
| screenshot from video / screenshot video | 1,300 | $5.97 | 同上，商业意图很强 |
| mp4 to jpg | 1,600 | $0.18 | MP4 输入 + JPEG 导出 + ZIP 批量，完全匹配 |
| mp4 to png | 1,600 | $0 | 同上，PNG 无损导出 |
| mp4 to pngs | 1,300 | $0 | 批量导出场景，完全匹配 |
| how to take a screenshot from a video | 880 | $5.42 | 教程型，适合博客承接 |
| video to image converter | 880 | $3.19 | 与"视频转图片"能力一致 |
| video to jpg | 880 | $2.21 | JPG 导出 |
| video to png | 720 | $0.84 | PNG 导出 |
| how to get images from a video | 590 | $0.93 | 教程型 |
| video into pictures / video to pictures | 590–1,000 | $0.96–4.59 | 转图片意图 |

**落地建议**：这是最容易被低估的一组。`mp4 to jpg` / `mp4 to png` 类词的产品匹配度甚至高于部分泛词，可为 `/app` 做独立落地页或 FAQ 区块；`how to...` 类用博客文章承接，正文自然引导回工具页。

---

## B 级：GIF / WebP 动画（流量极大，但属于"流程匹配"，不是一键匹配）

| 关键词 | 美国月搜索量 | CPC | 匹配度判断 |
|---|---:|---:|---|
| video to gif / video gif / video a gif / video to animated gif | 约 90,500（同一词簇，不可相加） | $0.60–1.22 | 部分匹配：需先抽帧→选≥2帧→生成，且首次约 30MB wasm、宽度≤720 |
| video to gif converter | 14,800 | $1.26 | 用户期待直接上传视频出 GIF，流程不同 |
| convert video to gif / make (a) gif from video | 9,900 | $1.23–1.46 | 同上 |
| gif maker from video | 5,400 | $1.42 | 同上 |
| how to make gif from video / how to turn a video into a gif | 5,400 | $1.10–1.14 | 教程型，可用真实操作步骤承接 |
| convert to gif | 5,400 | $1.17 | 过泛，意图混杂，不建议主攻 |

**判断**：量最大的一组，但 SERP 上都是成熟的直接转换器，产品的"抽帧后制作"路径会造成跳出。若要吃这部分流量，必须单独建页并把流程、限制（≥2 帧、最大 720px、首次下载 wasm）写在首屏，不要放在首页主关键词里。

---

## C 级：故事板 / 分镜（只取窄词，避开泛词）

| 关键词 | 美国月搜索量 | CPC | 判断 |
|---|---:|---:|---|
| storyboard / storyboards / storyboarding | 49,500（词簇） | $4.62 | ❌ 不匹配：绝大多数是影视前期策划、分镜脚本软件 |
| storyboard ai / ai storyboard generator | 1,600–2,400 | $4.69–6.30 | ❌ 不匹配：产品没有"文字生成分镜"能力 |
| storyboard creator / storyboard maker | 1,000–1,300 | $3.80–4.61 | ⚠️ 意图混杂，仅部分相关 |
| **video storyboard** | **720** | $6.84 | ✅ 强匹配："从视频帧生成分镜图"，正是产品功能 |

**判断**：只建议把 `video storyboard` 作为主词，其他故事板词通过博客长文顺带覆盖，别做独立 landing page 去硬抢。

---

## 明确排除（有量但不匹配）

- `thumbnail maker` 9,900、`youtube thumbnail maker` 6,600、`download youtube thumbnail` 4,400、`thumbnail creator` 1,600：用户要的是封面设计/模板/下载工具，产品只有"从视频里抽一帧"，没有编辑器，硬做会严重跳出。适合做内容角度（"如何从视频截取一张封面图"），不适合做主关键词。
- `frame grabber` 880：主流意图是硬件采集卡/软件驱动，与网页抽帧工具混淆。
- `video frame extractor online` / `free video frame extractor` / `video screenshot tool` / `extract frames from video online free`：在该数据源下美国量 <500 或为 0。"免费/本地/无上传"应作为转化卖点写进文案，不要当流量关键词。

---

## 执行优先级

1. **首页主词**：`video frame extractor` + `extract frames from video`（现英文 H1 已是前者，标题/描述/FAQ 补后者及词簇变体）。
2. **第二页**：`mp4 to jpg` / `mp4 to png` / `video screenshot` 做一个"视频转图片/截图"落地页，功能上完全能兑现。
3. **第三页**：`video to gif` 单独落地页，首屏写清"先抽帧再合成"和 720px/30MB 限制，承接教程型长尾。
4. **博客**：`how to take a screenshot from a video`、`how to get images from a video`、`how to make gif from video`，正文嵌入工具入口。
5. **故事板**：只在功能页/博客中用 `video storyboard`，不投泛 storyboard 词。

---

## 数据来源与口径

- 美国区月搜索量与 CPC：seodata.dev 公开关键词接口（`country=us`），数据缓存于 2026-08～09，属 Google 搜索量派生估算，非精确值。
- 交叉验证：竞品 frame-extractor.com 的公开流量报告显示 `video frame extractor` 全球月搜索约 2.2 万、`frame extractor` 约 9,000、`video to frames` 约 1.5 万，与本次美国区量级比例合理。
- 同义词/变体按词簇看待，搜索量不可相加；`video a gif` 等疑似拼写变体需谨慎解读。
- 正式投放或大规模内容投入前，建议再用 Google Keyword Planner / Ahrefs 复核一次最新数值。
