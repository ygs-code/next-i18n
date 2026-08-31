import React from 'react'
import { getTranslations } from '@/i18n/server'
import Link from '@/components/Link'
import './not-found.scss'

export async function generateMetadata() {
    const { t } = await getTranslations('not-found')
    return {
        title: `${t('title')} | HarbourX`,
        robots: { index: false, follow: false },
    }
}

export default async function NotFound() {
    const { t } = await getTranslations('not-found')

    return (
        <div className="not-found-page">
            <div className="not-found-page__glow" />
            <p className="not-found-page__code">{t('code')}</p>
            <h1 className="not-found-page__title">{t('title')}</h1>
            <p className="not-found-page__desc">{t('description')}</p>
            <Link href="" className="not-found-page__btn">
                {t('backHome')}
            </Link>
        </div>
    )
}
