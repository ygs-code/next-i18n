'use client'

// import { cn } from '@/lib'
import { motion } from 'framer-motion'
import React from 'react'

interface Props {
    className?: string
    children: React.ReactNode
    delay?: number
    reverse?: boolean
    simple?: boolean
}

const Container = ({ children, className = '', delay = 0.2, reverse, simple, ...more }: Props) => {
    // console.log('reverse==', reverse)
    return (
        <motion.div
            {...more}
            // 动画
            // whileHover={{ scale: 1.02 }}
            className={`${className}`}
            // 初始化值
            initial={{ opacity: 0, y: reverse ? -20 : 20 }}
            // initial={{ opacity: 0, x: -20 }}
            // 动画
            // animate={{ opacity: 1, x: 0 }}

            // 进入视口后
            whileInView={{ opacity: 1, y: 0 }}
            // 只是执行一次
            viewport={{ once: true }}
            transition={{
                // 延迟 多少 秒后开始
                delay: delay,
                // 持续多少秒秒
                duration: simple ? 0.2 : 0.4,
                type: simple ? 'keyframes' : 'spring',
                stiffness: simple && 100,
            }}
        >
            {children}
        </motion.div>
    )
}

export default Container
