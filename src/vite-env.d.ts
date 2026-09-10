/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** 自定义反馈接收接口（POST JSON），如 https://vidtill.com/api/feedback */
  readonly VITE_FEEDBACK_ENDPOINT?: string;
  /** Web3Forms access key（在 web3forms.com 注册获取） */
  readonly VITE_WEB3FORMS_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
