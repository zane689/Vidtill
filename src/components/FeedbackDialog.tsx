import { useEffect, useRef, useState } from 'react';
import {
  MessageSquare,
  X,
  Bug,
  Lightbulb,
  MessageCircle,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Mail,
  ChevronDown,
  Send,
} from 'lucide-react';
import { Portal } from './Portal';
import { useLanguage } from '../i18n/LanguageContext';
import {
  submitFeedback,
  buildMailtoLink,
  collectMeta,
  FEEDBACK_EMAIL,
  type FeedbackType,
} from '../utils/feedbackService';

interface FeedbackDialogProps {
  isOpen: boolean;
  onClose: () => void;
  /** 当前页面标识，便于定位问题来源（如 'landing' / 'app' / 'blog'） */
  page?: string;
}

const TYPE_OPTIONS: Array<{ value: FeedbackType; icon: typeof Bug; labelKey: string }> = [
  { value: 'bug', icon: Bug, labelKey: 'feedback.typeBug' },
  { value: 'feature', icon: Lightbulb, labelKey: 'feedback.typeFeature' },
  { value: 'other', icon: MessageCircle, labelKey: 'feedback.typeOther' },
];

const MAX_MESSAGE_LENGTH = 2000;

type Stage = 'form' | 'sending' | 'success' | 'error';

export function FeedbackDialog({ isOpen, onClose, page = 'unknown' }: FeedbackDialogProps) {
  const { t } = useLanguage();
  const [type, setType] = useState<FeedbackType>('bug');
  const [message, setMessage] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [showMeta, setShowMeta] = useState(false);
  const [stage, setStage] = useState<Stage>('form');
  const [validationError, setValidationError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // 每次打开重置表单
  useEffect(() => {
    if (isOpen) {
      setType('bug');
      setMessage('');
      setContactEmail('');
      setShowMeta(false);
      setStage('form');
      setValidationError(null);
      // 稍后聚焦，避免与入场动画打架
      const timer = setTimeout(() => textareaRef.current?.focus(), 120);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Esc 关闭
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && stage !== 'sending') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen, onClose, stage]);

  if (!isOpen) return null;

  const meta = collectMeta(page);

  const handleSubmit = async () => {
    const trimmed = message.trim();
    if (trimmed.length < 5) {
      setValidationError(t('feedback.requiredError') as string);
      textareaRef.current?.focus();
      return;
    }
    setValidationError(null);
    setStage('sending');
    const result = await submitFeedback(
      { type, message: trimmed, contactEmail: contactEmail.trim() || undefined },
      page
    );
    setStage(result.ok ? 'success' : 'error');
  };

  const handleMailtoFallback = () => {
    const link = buildMailtoLink(
      { type, message: message.trim(), contactEmail: contactEmail.trim() || undefined },
      page
    );
    window.location.href = link;
  };

  const characterCount = message.length;
  const isOverLimit = characterCount > MAX_MESSAGE_LENGTH;

  return (
    <Portal>
      <div
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-2 sm:p-4"
        onClick={() => stage !== 'sending' && onClose()}
      >
        <div
          className="relative w-full max-w-lg max-h-[90vh] bg-zinc-900 rounded-2xl border border-zinc-800 shadow-2xl overflow-hidden flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-zinc-800 shrink-0">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-amber-400" />
              {t('feedback.title') as string}
            </h2>
            <button
              onClick={onClose}
              disabled={stage === 'sending'}
              className="p-2 hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              aria-label="Close"
            >
              <X className="w-5 h-5 text-zinc-400" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 sm:py-5">
            {stage === 'success' ? (
              <div className="text-center py-8 space-y-3">
                <div className="inline-flex p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400" />
                </div>
                <h3 className="text-lg font-bold text-white">{t('feedback.successTitle') as string}</h3>
                <p className="text-sm text-zinc-400 max-w-sm mx-auto">
                  {t('feedback.successDesc') as string}
                </p>
              </div>
            ) : stage === 'error' ? (
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                  <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-red-200">
                      {t('feedback.errorTitle') as string}
                    </p>
                    <p className="text-xs text-red-300/70 mt-1">
                      {t('feedback.errorDesc') as string}
                    </p>
                  </div>
                </div>

                <div className="p-3 bg-zinc-800/50 rounded-xl border border-zinc-700/50">
                  <p className="text-xs text-zinc-400 mb-2">
                    {t('feedback.errorHint') as string}
                  </p>
                  <p className="text-xs font-mono text-amber-300 break-all">{FEEDBACK_EMAIL}</p>
                </div>

                <button
                  onClick={handleMailtoFallback}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 rounded-xl transition-all cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  {t('feedback.mailtoFallback') as string}
                </button>

                <button
                  onClick={() => setStage('form')}
                  className="w-full text-xs text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer py-1"
                >
                  {t('feedback.retry') as string}
                </button>
              </div>
            ) : (
              <div className="space-y-5">
                <p className="text-sm text-zinc-400">{t('feedback.subtitle') as string}</p>

                {/* 反馈类型 */}
                <div>
                  <label className="text-xs font-medium text-zinc-300 mb-2 block">
                    {t('feedback.typeLabel') as string}
                  </label>
                  <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                    {TYPE_OPTIONS.map((opt) => {
                      const Icon = opt.icon;
                      const active = type === opt.value;
                      return (
                        <button
                          key={opt.value}
                          onClick={() => setType(opt.value)}
                          className={`
                            flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-2 py-2.5 text-[11px] sm:text-xs font-semibold rounded-xl border transition-all cursor-pointer
                            ${active
                              ? 'bg-amber-500/15 border-amber-500/40 text-amber-200'
                              : 'bg-zinc-800/50 border-zinc-700 text-zinc-400 hover:text-zinc-200 hover:border-zinc-600'
                            }
                          `}
                        >
                          <Icon className="w-4 h-4 shrink-0" />
                          <span className="truncate">{t(opt.labelKey) as string}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 反馈内容 */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-medium text-zinc-300">
                      {t('feedback.messageLabel') as string}
                    </label>
                    <span className={`text-[10px] font-mono ${isOverLimit ? 'text-red-400' : 'text-zinc-600'}`}>
                      {characterCount}/{MAX_MESSAGE_LENGTH}
                    </span>
                  </div>
                  <textarea
                    ref={textareaRef}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (validationError) setValidationError(null);
                    }}
                    rows={5}
                    maxLength={MAX_MESSAGE_LENGTH + 200}
                    placeholder={t('feedback.messagePlaceholder') as string}
                    className={`
                      w-full px-3 py-2.5 bg-zinc-800 border rounded-xl text-sm text-white
                      placeholder:text-zinc-600 resize-y min-h-[110px]
                      focus:outline-none transition-colors
                      ${validationError
                        ? 'border-red-500/60 focus:border-red-500'
                        : 'border-zinc-700 focus:border-amber-500'
                      }
                    `}
                  />
                  {validationError && (
                    <p className="text-xs text-red-400 mt-1.5">{validationError}</p>
                  )}
                </div>

                {/* 联系邮箱（可选） */}
                <div>
                  <label className="text-xs font-medium text-zinc-300 mb-2 block">
                    {t('feedback.contactLabel') as string}
                  </label>
                  <input
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder={t('feedback.contactPlaceholder') as string}
                    className="w-full px-3 py-2.5 bg-zinc-800 border border-zinc-700 rounded-xl text-sm text-white placeholder:text-zinc-600 focus:border-amber-500 focus:outline-none transition-colors"
                  />
                  <p className="text-[10px] text-zinc-600 mt-1.5">
                    {t('feedback.contactHint') as string}
                  </p>
                </div>

                {/* 环境信息（默认折叠） */}
                <div className="rounded-xl border border-zinc-800 bg-zinc-800/30 overflow-hidden">
                  <button
                    onClick={() => setShowMeta((v) => !v)}
                    className="w-full flex items-center justify-between px-3 py-2.5 text-xs text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
                  >
                    <span>{t('feedback.metaLabel') as string}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${showMeta ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {showMeta && (
                    <div className="px-3 pb-3 space-y-1 text-[10px] font-mono text-zinc-500 break-all">
                      <p>Page: {meta.page}</p>
                      <p>URL: {meta.url}</p>
                      <p>Language: {meta.language}</p>
                      <p>Viewport: {meta.viewport}</p>
                      <p>Time: {meta.timestamp}</p>
                      <p>UA: {meta.userAgent}</p>
                      <p className="text-zinc-600 pt-1 font-sans">
                        {t('feedback.metaHint') as string}
                      </p>
                    </div>
                  )}
                </div>

                {/* 邮件直发兜底：不依赖任何第三方服务，永远可用 */}
                <button
                  onClick={handleMailtoFallback}
                  className="w-full flex items-center justify-center gap-1.5 text-xs text-zinc-500 hover:text-amber-400 transition-colors cursor-pointer"
                >
                  <Mail className="w-3.5 h-3.5" />
                  {t('feedback.orEmail') as string}
                </button>
              </div>
            )}
          </div>

          {/* Footer */}
          {stage !== 'success' && (
            <div className="flex items-center justify-end gap-3 px-4 sm:px-6 py-4 border-t border-zinc-800 bg-zinc-900/50 shrink-0">
              <button
                onClick={onClose}
                disabled={stage === 'sending'}
                className="px-4 py-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {stage === 'error' ? (t('feedback.close') as string) : (t('feedback.cancel') as string)}
              </button>
              {stage === 'error' ? null : (
                <button
                  onClick={handleSubmit}
                  disabled={stage === 'sending' || isOverLimit}
                  className="flex items-center gap-2 px-4 sm:px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-lg shadow-orange-500/20"
                >
                  {stage === 'sending' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      {t('feedback.sending') as string}
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      {t('feedback.submit') as string}
                    </>
                  )}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </Portal>
  );
}
