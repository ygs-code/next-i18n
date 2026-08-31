// 'use client'
import React from 'react'
// import { motion, AnimatePresence } from 'framer-motion'
import './page.scss'
import { getTranslations } from '@/i18n/server'
// import { useTranslations } from '@/i18n'

export default async ({ params }) => {
    const { t } = await getTranslations(['index', 'common', 'menus', 'asset-list'])

    // const { t } = await getTranslations(['index', 'common'])
    const { lng, id } = await params
    const res = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
        // next: { revalidate: 60 } // ISR：60秒重新拉取，缓存
        // cache: 'no‑store' // 不缓存，每次实时请求
        // cache: 'force‑cache' // 强制缓存
    })

    const data = await res.json()

    console.log('res==', res)

    console.log('data==', data)
    return (
        <div className="home-page">
            <div> {t('title')}</div>
            <div>{data.user.id}</div>
        </div>
    )
}
