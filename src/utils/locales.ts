import { locales } from '@/i18n/locales'

// 对多语言进行静态优化
export function generateStaticParams() {
    return locales.map((locale) => ({ locale }))
}

export { locales }
