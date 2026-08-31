'use client'
import React from 'react'
// import { motion, AnimatePresence } from 'framer-motion'

// import { useTranslations } from '@/i18n'

export default () => {
    const handleError = () => {
        throw new Error('测试错误') // 测试错误
    }
    const handleResourceError = () => {
        const img = new Image()
        img.src = 'https://www.baidu.com/img/PCtsadfm_d9c8750bed0b3c7d089fa7d55720d6cf.png'
        document.body.appendChild(img)
    }
    return (
        <div className="App">
            <header className="App-header">
                {/* <img src={logo} className="App-logo" alt="logo" /> */}
                <p>
                    Edit <code>src/App.js</code> and save to reload.
                </p>

                <div>
                    <button
                        onClick={() => {
                            handleError() // 测试错误
                        }}
                    >
                        按钮测试js报错
                    </button>
                </div>
                <div>
                    <button
                        onClick={() => {
                            handleResourceError() // 测试资源错误
                        }}
                    >
                        按钮测试资源错误
                    </button>
                </div>
            </header>
        </div>
    )
}
