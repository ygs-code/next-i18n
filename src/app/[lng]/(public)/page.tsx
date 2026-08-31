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

    return <div className="home-page">{t('title')}</div>
}
