'use client'

import { motion, useAnimation } from 'framer-motion'

import React, { type ReactNode, isValidElement, cloneElement, Children } from 'react'

interface ChildType {
    props: any
}

/*
hierarchy‌ 动画穿透 默认是穿透5层 
所以中间最多可以 放置3个 节点，不是动画的接口层级
如果大于3个则动画层级参数 hierarchy‌ 
需要调节 hierarchy‌ 数值
*/

// 注入 propos
const InjectAnimate = ({ child, childControls, index, hierarchy‌ }: { child: ChildType; childControls: any; index: number; hierarchy‌: number }) => {
    if (isValidElement(child)) {
        const { props = {} } = child
        const { variants, children, ...more } = props
        return variants
            ? cloneElement(child, {
                  ...more,
                  animate: childControls,
              })
            : cloneElement(child, {
                  ...more,
                  children: children && Children.count(children) ? ChildrenMap({ children, childControls, index, hierarchy‌ }) : children,
              })
    } else {
        return child
    }
}

const ChildrenMap = ({
    children,
    childControls,
    index,
    hierarchy‌,
}: {
    children: ReactNode
    childControls: any
    index: number
    hierarchy‌: number
}) => {
    index += 1

    if (index >= hierarchy‌) {
        return children
    }

    return Children.map(children, (child: any) => {
        return InjectAnimate({ child, childControls, index, hierarchy‌ })
    })
}

const ParentChildAnimation = ({
    transition = {
        delay: 0.2,
        duration: 0.2,
        type: 'keyframes',
    },
    hierarchy‌ = 5,
    children,
    ...more
}: {
    transition: any
    hierarchy‌: number
    children: ReactNode
    more: any
}) => {
    // 创建子元素的动画控制器
    const childControls = useAnimation()
    let index = 0
    return (
        <motion.div
            // variants={parentVariants}
            initial={{ opacity: 0, y: 20 }}
            // // 进入视口后
            whileInView={{ opacity: 1, y: 0 }}
            // 只是执行一次, 如果不弄这个会执行很多次
            viewport={{ once: true }}
            transition={transition}
            {...more}
            // 父动画完成后，触发子动画
            onAnimationComplete={() => {
                childControls.start('animate')
            }}
        >
            {ChildrenMap({ children, childControls, index, hierarchy‌ })}
        </motion.div>
    )
}

const ChildAnimation = (props: { hierarchy‌: number; children: ReactNode; more: any }) => {
    const { hierarchy‌ = 5, children, ...more } = props
    // 创建子元素的动画控制器
    const childControls = useAnimation()
    let index = 0

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            {...more}
            onAnimationComplete={() => {
                childControls.start('animate')
            }}

            // 队列动画
            // variants={childVariants}
            // animate={childControls} // 由控制器控制动画
        >
            {ChildrenMap({ children, childControls, index, hierarchy‌ })}
        </motion.div>
    )
}

export { ChildAnimation }

export default ParentChildAnimation
