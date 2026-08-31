'use client'

// import * as motion from 'motion/react-client'
import React, { Children, useState } from 'react'

import ScrollintersectionObserver from '@/components/ui/Animation/ScrollintersectionObserver'

export default ({ colors = [], positions = [], children }) => {
    // // 获取滚动位置（scrollY 是页面垂直滚动的像素值）
    // const { scrollY } = useScroll()
    // const ref = useRef()
    const [visiblePct, setVisiblePct] = useState(0)

    // // 定义滚动范围（0 到 1000px）和对应的颜色范围
    // // 这里从红色过渡到蓝色
    // const backgroundColor = useTransform(
    //     scrollY,
    //     positions, // [0, 500, 1000], // 滚动位置关键点
    //     colors, // ['#ff0000', '#ffff00', '#0000ff'], // 对应颜色
    // )

    // const handleScroll = () => {
    //     // 获取垂直滚动距离（像素）
    //     const scrollTop = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop

    //     // 获取水平滚动距离（像素）
    //     const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft || document.body.scrollLeft

    //     // console.log('垂直滚动位置：', scrollTop)
    //     // console.log('水平滚动位置：', scrollLeft)
    // }

    // useEffect(() => {
    //     // 添加事件监听
    //     window.addEventListener('scroll', handleScroll)

    //     const observer = new IntersectionObserver(
    //         (entries, observer) => {
    //             entries.forEach((entry) => {
    //                 let box = entry.target
    //                 // 进入盒子可视化百分比
    //                 let visiblePct = Math.floor(entry.intersectionRatio * 100)

    //                 console.log('visiblePct=', visiblePct)
    //                 setVisiblePct(visiblePct)

    //                 // 获取元素和视口的边界信息
    //                 const { boundingClientRect, rootBounds } = entry

    //                 if (entry.isIntersecting) {
    //                     console.log('元素进入视口')
    //                     // 在此处执行操作（如加载图片、触发动画等）
    //                 } else {
    //                     console.log('元素离开视口')
    //                 }

    //                 // 计算元素宽高和总面积
    //                 const elementWidth = boundingClientRect.width
    //                 const elementHeight = boundingClientRect.height
    //                 const elementArea = elementWidth * elementHeight

    //                 // // 计算重叠区域的坐标
    //                 const overlapLeft = Math.max(boundingClientRect.left, rootBounds.left)
    //                 const overlapTop = Math.max(boundingClientRect.top, rootBounds.top)
    //                 const overlapRight = Math.min(boundingClientRect.right, rootBounds.right)
    //                 const overlapBottom = Math.min(boundingClientRect.bottom, rootBounds.bottom)

    //                 console.log('overlapLeft==', overlapLeft)
    //                 console.log('overlapTop==', overlapTop)
    //                 console.log('overlapRight==', overlapRight)
    //                 console.log('overlapBottom==', overlapBottom)
    //             })
    //         },
    //         {
    //             // rootMargin: '200px', // 提前 200px 触发加载
    //             threshold: [0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0],
    //         },
    //     )

    //     observer.observe(ref.current) // 开始观察元素

    //     // 组件卸载时移除监听
    //     return () => {
    //         window.removeEventListener('scroll', handleScroll)
    //         observer.disconnect() // 关闭观察器
    //     }
    // }, [])

    // console.log('visiblePct==', visiblePct)

    return (
        <ScrollintersectionObserver
            // propsVisiblePct
            callback={({ visiblePct }) => {
                console.log('visiblePct==', visiblePct)
                setVisiblePct(visiblePct)
            }}
            style={{
                backgroundColor: `rgba(245, 245, 247,${(visiblePct * 1.5 <= 100 ? visiblePct * 1.5 : 100) / 100})`,
            }}
        >
            {Children.map(children, (child: any) => {
                return child
            })}
        </ScrollintersectionObserver>
    )
}
