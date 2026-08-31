'use client'

import React from 'react'
import { useParams } from 'next/navigation'
import { dir } from 'i18next'
import { fallbackLng, languages } from '@/i18n/settings'
import ServerError from '@/components/ServerError'
import '@/assets/css/globals.css'
import '@/assets/css/base.scss'

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
    const params = useParams()
    const paramLng = params?.lng
    const lng = typeof paramLng === 'string' && languages.includes(paramLng) ? paramLng : fallbackLng

    console.log('error3==', error)

    console.log('reset3==', reset)

    return (
        <html lang={lng} dir={dir(lng)}>
            <body>
                <ServerError error={error} reset={reset} />
            </body>
        </html>
    )
}
