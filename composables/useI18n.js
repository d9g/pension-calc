// 轻量 i18n composable - 适配工具站需求
// 用法:
//   const { t, locale, setLocale } = useI18n(messages)
//   <h1>{{ t('title') }}</h1>
//   setLocale('en')

import { ref, computed } from 'vue'

const STORAGE_KEY = 'webyoung-tool-locale'

export function useI18n(messages) {
  // 默认从 localStorage 读取, fallback 到 'zh'
  const stored = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null
  const locale = ref(stored && messages[stored] ? stored : 'zh')

  const t = computed(() => {
    const dict = messages[locale.value] || messages.zh
    return (key, params) => {
      let str = dict[key]
      if (str === undefined) {
        // fallback 到中文
        str = messages.zh[key] || key
      }
      // 支持 {name} 占位符
      if (params) {
        Object.keys(params).forEach(k => {
          str = str.replace(new RegExp(`{${k}}`, 'g'), params[k])
        })
      }
      return str
    }
  })

  function setLocale(newLocale) {
    if (messages[newLocale]) {
      locale.value = newLocale
      try {
        localStorage.setItem(STORAGE_KEY, newLocale)
      } catch (e) {}
    }
  }

  return { t, locale, setLocale }
}

// 浏览器语言检测 (SSR 友好)
export function detectLocale(messages) {
  if (typeof navigator === 'undefined') return 'zh'
  const lang = navigator.language || navigator.userLanguage || 'zh'
  if (lang.startsWith('en')) return 'en'
  if (lang.startsWith('zh')) return 'zh'
  return 'zh'
}