import React from 'react'
import Script from 'next/script'
import store from '@/redux/index'
// 水合 把state 注入到 前端中
export default ({ children }: { children: React.ReactNode }) => {
    // 获取state
    const state = store.getState()
    const script = `window.__PRELOADED_STATE__ = ${JSON.stringify(state).replace(/</g, '\\u003c')}`

    return (
        <Script
            strategy="beforeInteractive"
            // strategy="lazyOnload" // 延迟加载，确保只在客户端加载
            crossOrigin="anonymous"
        >
            {script}
        </Script>
    )
}
