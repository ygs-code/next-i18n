import { getTranslations } from '@/i18n/server'
import { LinkBase } from './LinkBase'

// 服务器 获取语言前缀
export default async ({ target, href, children, className = '' }) => {
    const { i18n } = await getTranslations()
    return (
        <LinkBase target={target} className={className} lng={i18n.resolvedLanguage} href={href}>
            {children}
        </LinkBase>
    )
}
