'use client'

import { useEffect, useState } from 'react'

import Token from '@/apis/request/token'

import Spin from '@/components/ui/Spin'
import { useRouter } from 'next/navigation'

export default ({ children }) => {
    const [token, setToken] = useState('')
    const router = useRouter()
    // 请求用户
    const getToken = async () => {
        const token = await Token.get()
        setToken(token)
        const { pathname } = window.location

        window.localStorage.setItem('redirectUrl', pathname)

        // 跳转到登录页面
        if (!token) {
            router.push('/log-in')
        }
    }
    useEffect(() => {
        getToken()
    }, [])

    console.log('children===', children)

    return !token ? (
        <Spin className="min-h-[100dvh] w-[100%]" isLoading={true}></Spin>
    ) : (
        <>{children}</>
        // Children.map(children, (child: any) => {
        //     return children
        // })
    )
}
