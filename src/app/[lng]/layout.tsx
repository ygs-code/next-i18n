import '@/assets/css/globals.css'
import '@/assets/css/base.scss'

import { dir } from 'i18next'
import { languages } from '@/i18n/settings'
import { getTranslations } from '@/i18n/server'

import { ReactNode } from 'react'
// import { createTheme } from '@mui/material'

// import enUS from 'antd/locale/en_US'
// import zhCN from 'antd/locale/zh_CN'
import ReduxScript from '@/components/ReduxScript'
import ReduxProvider, { ReduxInitialStates } from '@/components/ReduxProvider'
import SetWinWH from '@/components/SetWinWH'
import ReportWebVitals from '@/components/ReportWebVitals'
import WindowErrorListener from '@/components/WindowErrorListener'

export async function generateStaticParams() {
    return languages.map((lng) => ({ lng }))
}

export async function generateMetadata({ params }) {
    const { t } = await getTranslations('index')
    // 服务器获取语言
    const { lng } = await params

    console.log('NEXT_PUBLIC_DOMAIN_NAME=', process.env.NEXT_PUBLIC_DOMAIN_NAME)

    return {
        title: 'HarbourX',
        description: '构建连接中国资产与全球资本的合规数字金融基础设施',
        keywords: ['RWA代币化', '数字资产', '区块链', 'DeFi', '金融科技', 'HarbourX'].join(', '),
        metadataBase: new URL(process.env.NEXT_PUBLIC_DOMAIN_NAME),
        alternates: {
            canonical: '/',
            languages: {
                en: '/en',
                'en-US': '/en',
                'en-GB': '/en',

                zh: '/zhs',
                'zh-CN': '/zhs',
                'zh-SG': '/zhs',
                'zh-Hans': '/zhs',

                'zh-TW': '/zht',
                'zh-HK': '/zht',
                'zh-MO': '/zht',
                'zh-Hant': '/zht',
            },
        },

        // 图标
        icons: {
            icon: '/assets/images/logo.ico',
            shortcut: '/assets/images/logo.ico',
            apple: '/assets/images/logo.ico',
            other: {
                rel: 'apple-touch-icon-precomposed',
                url: '/assets/images/logo.ico',
            },
        },

        // 社交软件分享
        openGraph: {
            // 网站标题
            title: 'Harbourx',
            // 网站描述
            description: '构建连接中国资产与全球资本的合规数字金融基础设施',
            url: new URL(process.env.NEXT_PUBLIC_DOMAIN_NAME),
            siteName: 'Harbourx',
            images: [
                {
                    // 分享的图片
                    url: '/assets/images/logo.png', // Must be an absolute URL
                    width: 800,
                    height: 600,
                    alt: 'logo',
                },
                {
                    url: '/assets/images/logo.png', // Must be an absolute URL
                    width: 1800,
                    height: 1600,
                    alt: 'logo',
                },
            ],
            // videos: [
            //     {
            //         url: 'https://nextjs.org/video.mp4', // Must be an absolute URL
            //         width: 800,
            //         height: 600,
            //     },
            // ],
            // audio: [
            //     {
            //         url: 'https://nextjs.org/audio.mp3', // Must be an absolute URL
            //     },
            // ],
            locale: lng,
            // type: 'website',
        },

        // content:
        //     'A playground to explore new Next.js 13/14/15 app directory features such as nested layouts, instant loading states, streaming, and component level data fetching.',
    }
}

interface RootLayoutProps {
    children: ReactNode
    params: { lng: string }
}

const antdThemeConfig = {
    token: {
        Select: {
            optionActiveBg: '#beacff98',
            optionSelectedBg: '#6e4ee6',
            optionSelectedColor: 'white', // 选中文字颜色（部分版本支持）
        },
        // Seed Token，影响范围大
        colorPrimary: 'rgb(110, 78, 230)', // 全局主色
        borderRadius: 4,
    },
}

export default async function RootLayout({ children, params }: RootLayoutProps) {
    // 服务器获取语言
    const { lng } = await params

    // const language = {
    //     zhs: zhCN,
    //     en: enUS,
    //     zht: zhCN,
    // }[lng]

    // // 创建自定义主题
    // const theme = createTheme({
    //     components: {
    //         MuiButton: {
    //             styleOverrides: {
    //                 root: {
    //                     textTransform: 'none', // 全局禁用大写转换
    //                 },
    //             },
    //         },
    //     },
    // })

    return (
        <html lang={lng} dir={dir(lng)}>
            <head>
                <meta name="apple-mobile-web-app-capable" content="yes" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0, user-scalable=no" />
                <meta name="viewport" content="width=device-width, initial-scale=1"></meta>
                <meta name="theme-color" content="#fff" />
                <meta name="msapplication-TileColor" content="#fff" />
                <meta httpEquiv="X-UA-Compatible" content="chrome=1" />
                <meta name="full-screen" content="yes"></meta>
                <meta name="layoutmode" content="fitscreen"></meta>
                <meta name="wap-font-scale" content="no"></meta>
                <meta name="renderer" content="webkit|ie-comp|ie-stand"></meta>
                <meta httpEquiv="Content-type" content="text/html;" charSet="utf-8" />
                <meta httpEquiv="Content-Language" content={lng} />
                <meta name="mobile-web-app-capable" content="yes"></meta>
                <meta name="HandheldFriendly" content="true"></meta>
                <meta httpEquiv="Content-Security-Policy" content="upgrade-insecure-requests" />

                {/* 注入脚本redux */}
                <ReduxScript> </ReduxScript>
            </head>

            <body>
                <ReduxProvider>
                    <ReduxInitialStates />
                    <ReportWebVitals />
                    <WindowErrorListener />
                    <SetWinWH />
                    {/* <ThemeProvider>
                        <InitTheme />
                        <CookiesHint />
                        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
                            <ConfigProvider locale={language} theme={{ ...antdThemeConfig }}>
                                <AntdRegistry>{children}</AntdRegistry>
                            </ConfigProvider>
                        </AppRouterCacheProvider>
                    </ThemeProvider> */}

                    {children}
                </ReduxProvider>
            </body>
        </html>
    )
}
