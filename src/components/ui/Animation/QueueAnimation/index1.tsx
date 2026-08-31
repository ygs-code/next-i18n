'use client'

import { motion, useAnimation, type animate } from 'framer-motion'
import { useEffect, isValidElement, useRef, cloneElement, createElement, Children, useState } from 'react'

const ParentChildAnimation = ({ children, ...more }) => {
    // 创建子元素的动画控制器
    const childControls = useAnimation()

    // // 父元素动画配置
    // const parentVariants = {
    //     initial: { opacity: 0, scale: 0.8 },
    //     animate: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
    // }

    // // 子元素动画配置
    // const childVariants = {
    //     initial: { opacity: 0, x: -20 },
    //     animate: { opacity: 1, x: 0, transition: { duration: 0.5 } },
    // }

    return (
        <motion.div
            // variants={parentVariants}
            initial={{ opacity: 0, y: 20 }}
            // // 进入视口后
            whileInView={{ opacity: 1, y: 0 }}
            // 只是执行一次, 如果不弄这个会执行很多次
            viewport={{ once: true }}
            {...more}
            // 父动画完成后，触发子动画
            onAnimationComplete={() => {
                childControls.start('animate')
            }}
        >
            {Children.map(children, (child) => {
                const { props } = child

                return isValidElement(child)
                    ? cloneElement(child, {
                          ...props,
                          animate: childControls,
                      })
                    : child
            })}
        </motion.div>
    )
}

const ChildAnimation = (props) => {
    const { children } = props
    // 创建子元素的动画控制器
    const childControls = useAnimation()

    return Children.map(children, (child) => {
        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                // {...childrenProps}
                {...props}
                onAnimationComplete={() => {
                    childControls.start('animate')
                }}

                // 队列动画
                // variants={childVariants}
                // animate={childControls} // 由控制器控制动画
            >
                {isValidElement(child)
                    ? cloneElement(child, {
                          ...child.props,
                          // 由控制器控制动画
                          animate: childControls,
                      })
                    : child}
            </motion.div>
        )
    })
}

export { ChildAnimation }

export default ParentChildAnimation
