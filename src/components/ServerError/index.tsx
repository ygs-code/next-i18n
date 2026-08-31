'use client'

import React, { useEffect } from 'react'
import { useParams } from 'next/navigation'
import { useTranslation } from 'react-i18next'
import i18next from '@/i18n/i18next'
import { fallbackLng, languages } from '@/i18n/settings'
import { LinkBase } from '@/components/Link/LinkBase'
import { parseErrorStack, reportError } from '@/utils/reportError'
import './index.scss'

type ServerErrorProps = {
    error: Error & { digest?: string }
    reset: () => void
}

export default function ServerError({ error, reset }: ServerErrorProps) {
    const params = useParams()
    const paramLng = params?.lng
    const lng = typeof paramLng === 'string' && languages.includes(paramLng) ? paramLng : i18next.resolvedLanguage || fallbackLng
    const { t, i18n } = useTranslation('error')

    useEffect(() => {
        console.log('error.message==', error.message)
        console.log('error.stack==', error.stack)
        console.log('error.digest==', error.digest)
        console.log('error.path==', typeof window !== 'undefined' ? window.location.pathname : undefined)

        reportError({
            source: 'error-boundary',
            message: error.message,
            ...parseErrorStack(error.stack),
            stack: error.stack,
            digest: error.digest,
            path: typeof window !== 'undefined' ? window.location.pathname : undefined,
        })
    }, [error])

    useEffect(() => {
        if (lng && i18n.resolvedLanguage !== lng) {
            i18n.changeLanguage(lng)
        }
    }, [lng, i18n])

    useEffect(() => {
        document.title = `${t('title', { defaultValue: 'Server error' })} | HarbourX`
    }, [t, i18n.language])

    return (
        <div className="error-page">
            <div className="error-page__glow" />
            <p className="error-page__code">{t('code', { defaultValue: '500' })}</p>
            <h1 className="error-page__title">{t('title', { defaultValue: 'Server error' })}</h1>
            <p className="error-page__desc">{t('description', { defaultValue: 'Something went wrong on our end. Please try again later.' })}</p>
            <div className="error-page__actions">
                <button type="button" className="error-page__btn" onClick={() => reset()}>
                    {t('retry', { defaultValue: 'Try again' })}
                </button>
                <LinkBase href="" lng={lng} className="error-page__btn error-page__btn--ghost">
                    {t('backHome', { defaultValue: 'Back to home' })}
                </LinkBase>
            </div>
        </div>
    )
}
