/**
 * 反馈提交服务
 *
 * 纯前端静态站无法直接发邮件，这里通过「第三方表单转发服务」把反馈投递到指定邮箱。
 *
 * 投递优先级：
 *   1. 自定义后端接口（VITE_FEEDBACK_ENDPOINT）—— 例如 https://vidtill.com/api/feedback
 *   2. Web3Forms（VITE_WEB3FORMS_KEY）—— 需在 web3forms.com 注册并拿到 access key
 *   3. FormSubmit.co —— 免注册，直接用邮箱地址；**首次提交会给收件邮箱发一封确认邮件**，
 *      点击确认后后续提交即正常投递
 *
 * 所有发送失败的反馈都会落到 localStorage 队列，绝不丢数据，并可通过邮件客户端兜底。
 */

export const FEEDBACK_EMAIL = 'tongboh@163.com';

/** FormSubmit 的 AJAX 端点（免注册方案） */
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${FEEDBACK_EMAIL}`;
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

const LOCAL_QUEUE_KEY = 'vidtill-feedback-queue';
const SUBMIT_TIMEOUT_MS = 15000;

export type FeedbackType = 'bug' | 'feature' | 'other';

export interface FeedbackMeta {
  page: string;
  url: string;
  userAgent: string;
  language: string;
  viewport: string;
  timestamp: string;
}

export interface FeedbackPayload {
  type: FeedbackType;
  message: string;
  /** 用户留的联系邮箱（可选，便于回复） */
  contactEmail?: string;
}

export interface SubmitResult {
  ok: boolean;
  /** 实际使用的投递通道 */
  via: 'endpoint' | 'web3forms' | 'formsubmit' | 'queued';
  /** 面向用户的补充说明（本地化文案由调用方决定是否显示） */
  detail?: string;
}

/** 单次通道尝试的结果。activationPending 用于识别表单服务尚未激活的一次性状态。 */
type AttemptResult =
  | { status: 'ok' }
  | { status: 'activation' }
  | { status: 'failed' };

interface QueuedFeedback extends FeedbackPayload {
  meta: FeedbackMeta;
  queuedAt: string;
}

/* ------------------------------------------------------------------ */
/* 元信息采集                                                          */
/* ------------------------------------------------------------------ */

/** 采集当前环境信息，方便定位问题（不含任何视频/帧数据） */
export function collectMeta(page = 'unknown'): FeedbackMeta {
  const nav = typeof navigator !== 'undefined' ? navigator : undefined;
  return {
    page,
    url: typeof location !== 'undefined' ? location.href : '',
    userAgent: nav?.userAgent ?? '',
    language: nav?.language ?? '',
    viewport:
      typeof window !== 'undefined' ? `${window.innerWidth}x${window.innerHeight}` : '',
    timestamp: new Date().toISOString(),
  };
}

/* ------------------------------------------------------------------ */
/* 本地队列（失败兜底）                                                */
/* ------------------------------------------------------------------ */

function readQueue(): QueuedFeedback[] {
  try {
    const raw = localStorage.getItem(LOCAL_QUEUE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeQueue(queue: QueuedFeedback[]): void {
  try {
    localStorage.setItem(LOCAL_QUEUE_KEY, JSON.stringify(queue));
  } catch {
    /* localStorage 不可用（隐私模式）时静默忽略 */
  }
}

function enqueue(payload: FeedbackPayload, meta: FeedbackMeta): void {
  const queue = readQueue();
  queue.push({ ...payload, meta, queuedAt: new Date().toISOString() });
  // 只保留最近 50 条，避免无限增长
  writeQueue(queue.slice(-50));
}

/** 读取本地积压的反馈（供调试 / 导出用） */
export function getQueuedFeedback(): QueuedFeedback[] {
  return readQueue();
}

/** 清空本地积压队列 */
export function clearQueuedFeedback(): void {
  writeQueue([]);
}

/* ------------------------------------------------------------------ */
/* 文本组装                                                            */
/* ------------------------------------------------------------------ */

const TYPE_LABEL: Record<FeedbackType, string> = {
  bug: 'Bug report',
  feature: 'Feature request',
  other: 'Other',
};

function buildSubject(payload: FeedbackPayload): string {
  const preview = payload.message.trim().slice(0, 40);
  return `[Vidtill ${TYPE_LABEL[payload.type]}] ${preview}`;
}

function buildBody(payload: FeedbackPayload, meta: FeedbackMeta): string {
  return [
    `Type: ${TYPE_LABEL[payload.type]}`,
    `Message:\n${payload.message.trim()}`,
    '',
    payload.contactEmail ? `Contact: ${payload.contactEmail}` : 'Contact: (not provided)',
    '',
    '--- Environment ---',
    `Page: ${meta.page}`,
    `URL: ${meta.url}`,
    `Language: ${meta.language}`,
    `Viewport: ${meta.viewport}`,
    `Time: ${meta.timestamp}`,
    `UserAgent: ${meta.userAgent}`,
  ].join('\n');
}

/* ------------------------------------------------------------------ */
/* 发送实现                                                            */
/* ------------------------------------------------------------------ */

async function postJson(url: string, body: unknown): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SUBMIT_TIMEOUT_MS);
  try {
    return await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

async function sendViaEndpoint(
  endpoint: string,
  payload: FeedbackPayload,
  meta: FeedbackMeta
): Promise<AttemptResult> {
  const res = await postJson(endpoint, {
    type: payload.type,
    message: payload.message,
    contactEmail: payload.contactEmail ?? '',
    meta,
  });
  return res.ok ? { status: 'ok' } : { status: 'failed' };
}

async function sendViaWeb3Forms(
  accessKey: string,
  payload: FeedbackPayload,
  meta: FeedbackMeta
): Promise<AttemptResult> {
  const res = await postJson(WEB3FORMS_ENDPOINT, {
    access_key: accessKey,
    subject: buildSubject(payload),
    from_name: 'Vidtill Feedback',
    // Web3Forms 用 email 字段做回复地址
    email: payload.contactEmail || 'noreply@vidtill.com',
    type: TYPE_LABEL[payload.type],
    message: buildBody(payload, meta),
  });
  if (!res.ok) return { status: 'failed' };
  const data = await res.json().catch(() => null);
  return data?.success ? { status: 'ok' } : { status: 'failed' };
}

async function sendViaFormSubmit(
  payload: FeedbackPayload,
  meta: FeedbackMeta
): Promise<AttemptResult> {
  const res = await postJson(FORMSUBMIT_ENDPOINT, {
    _subject: buildSubject(payload),
    _template: 'table',
    _captcha: 'false',
    type: TYPE_LABEL[payload.type],
    message: payload.message.trim(),
    contact: payload.contactEmail ?? '(not provided)',
    page: meta.page,
    url: meta.url,
    language: meta.language,
    viewport: meta.viewport,
    time: meta.timestamp,
    userAgent: meta.userAgent,
  });
  if (!res.ok) return { status: 'failed' };

  const data = await res.json().catch(() => null);
  // FormSubmit 返回 { success: "true", message: "..." }
  if (String(data?.success) === 'true') return { status: 'ok' };

  // 首次使用表单服务时，FormSubmit 会先给收件邮箱发一封激活邮件。
  // 这是一个一次性的配置状态，对终端用户不应呈现为「提交失败」。
  const message = String(data?.message ?? '');
  if (/activat/i.test(message)) {
    console.warn(
      `[Vidtill Feedback] FormSubmit form is not activated yet. ` +
        `An activation email has been sent to ${FEEDBACK_EMAIL}. ` +
        `Open it and click "Activate Form" once — afterwards all submissions are delivered normally.`
    );
    return { status: 'activation' };
  }
  return { status: 'failed' };
}

/* ------------------------------------------------------------------ */
/* 对外主入口                                                          */
/* ------------------------------------------------------------------ */

/**
 * 提交反馈。按配置选择通道，全部失败则写入本地队列并返回 ok:false，
 * 调用方可据此展示「改用邮件发送」的兜底入口。
 */
export async function submitFeedback(
  payload: FeedbackPayload,
  page = 'unknown'
): Promise<SubmitResult> {
  const meta = collectMeta(page);

  const endpoint = import.meta.env.VITE_FEEDBACK_ENDPOINT as string | undefined;
  const web3Key = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

  const attempts: Array<{
    via: SubmitResult['via'];
    run: () => Promise<AttemptResult>;
  }> = [];

  if (endpoint) {
    attempts.push({ via: 'endpoint', run: () => sendViaEndpoint(endpoint, payload, meta) });
  }
  if (web3Key) {
    attempts.push({ via: 'web3forms', run: () => sendViaWeb3Forms(web3Key, payload, meta) });
  }
  // 免注册兜底通道，始终可用
  attempts.push({ via: 'formsubmit', run: () => sendViaFormSubmit(payload, meta) });

  let sawActivation = false;

  for (const attempt of attempts) {
    try {
      const result = await attempt.run();
      if (result.status === 'ok') return { ok: true, via: attempt.via };
      if (result.status === 'activation') sawActivation = true;
    } catch {
      // 网络错误 / 超时 / CORS，继续尝试下一个通道
      continue;
    }
  }

  // 表单服务尚未激活：激活邮件已发出但尚未点击。
  // 此时提交不会被投递，必须如实告知用户并提供邮件兜底，否则会静默丢数据。
  if (sawActivation) {
    return { ok: false, via: 'formsubmit', detail: 'activation-pending' };
  }

  // 全部失败 → 本地留存
  enqueue(payload, meta);
  return { ok: false, via: 'queued' };
}

/** 生成 mailto 兜底链接（用户在自动投递失败时可一键改用邮件客户端） */
export function buildMailtoLink(payload: FeedbackPayload, page = 'unknown'): string {
  const meta = collectMeta(page);
  const subject = encodeURIComponent(buildSubject(payload));
  const body = encodeURIComponent(buildBody(payload, meta));
  return `mailto:${FEEDBACK_EMAIL}?subject=${subject}&body=${body}`;
}

export { buildSubject, buildBody };
