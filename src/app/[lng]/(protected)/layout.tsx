import { getTranslations } from '@/i18n/server'
import React from 'react'
import { cookies } from 'next/headers'
import Permission from '@/components/Permission'

// export async function generateStaticParams() {
//     return languages.map((lng) => ({ lng }))
// }

export async function generateMetadata() {
    const { t } = await getTranslations('index')
    return {
        title: t('index.title'),
    }
}

// 在这里做重定向
export default async ({ children, params }: { children: React.ReactNode; params: any }) => {
    // 服务器获取语言
    const { lng } = await params
    const cookieStore = await cookies()
    const name = cookieStore.get('name')
    // console.log('lng==', lng)
    console.log('name==', name)

    return <Permission> {children} </Permission>
}
