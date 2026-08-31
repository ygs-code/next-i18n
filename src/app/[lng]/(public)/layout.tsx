import { getTranslations } from '@/i18n/server'

import React from 'react'
// import { languages } from '@/i18n/settings'
// export async function generateStaticParams() {
//     return languages.map((lng) => ({ lng }))
// }

// export async function generateMetadata() {
//     const { t } = await getTranslations('news-details')
//     return {
//         title: t('news-details.title'),
//     }
// }

export default async ({ children, params }: { children: React.ReactNode; params: any }) => {
    // 服务器获取语言
    const { lng } = await params

    const { t } = await getTranslations('menus')
    const itemsData = [
        {
            label: t('menus.user'),
            key: '0',
            href: '/user',
        },
        // { label: t('common.selectedProjects'), key: '1', href: '/selected-projects' },
        // { label: t('common.solution'), key: '2', href: '/solution' },
        // { label: t('common.newsInformation'), key: '3', href: '/news-information' },
        // { label: t('common.aboutUs'), key: '4', href: '/about-us' },
        // { label: t('common.contactUs'), key: '5', href: '/contact-us' },
    ]

    // console.log('lng==', lng)
    // console.log('params==', params)

    return (
        <>
            {children}
            {/* <CookiesHint /> */}
            {/* <Footer /> */}
        </>
    ) //<Layout lng={lng}> {children} </Layout>
}
