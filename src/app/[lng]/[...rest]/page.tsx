import { notFound } from 'next/navigation'

// 捕获 [lng] 下所有未匹配路径，交给 not-found.tsx 渲染
// 相当与 * 路由
export default function CatchAll() {
    return notFound()
}
