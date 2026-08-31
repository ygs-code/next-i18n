'use client'
import { useEffect, useState } from 'react'
import { dispatch } from '@/redux/index'
import { stabilization } from '@/utils'
import { useSelector } from 'react-redux'

const stabilizationFn = stabilization()

export default (props) => {
    const [width, setWidth] = useState()
    // 这样拿才能获取到最新的state 监听
    const common = useSelector((state) => state.common)
    const getWinWH = () => {
        const viewportWidth = window.innerWidth || document.documentElement.clientWidth
        const viewportHeight = window.innerHeight || document.documentElement.clientHeight

        return {
            width: viewportWidth,
            height: viewportHeight,
        }
    }

    const resize = async () => {
        await stabilizationFn(100, () => {
            const { width, height } = getWinWH()
            // dispatch(actions.common.setWH({
            //   width, height
            // }))

            // console.log(' width()==', width)
            // console.log(' height()==', height)

            dispatch.common.setWH({
                width,
                height,
            })
        }).then(() => {})

        // setWidth(width)
    }

    useEffect(() => {
        resize()
        window.addEventListener('resize', resize) // 等待250毫秒后执行

        return () => {
            window.removeEventListener('resize', resize) // 组件销毁时取消监听
        }
    }, [])

    return null
}
