'use client'

import { LinkBase } from './LinkBase'
import { useTranslations } from '@/i18n/client'

export default ({ target, href, children, className = '' }) => {
    const { i18n } = useTranslations()
    return (
        <LinkBase target={target} className={className} lng={i18n.resolvedLanguage} href={href}>
            {children}
        </LinkBase>
    )
}
