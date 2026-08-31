import { parseErrorStack, reportError } from '@/utils/reportError'

export async function register() {
    // Next.js 启动时加载，服务端错误走 onRequestError
}

export async function onRequestError(
    error: { digest?: string } & Error,
    request: {
        path: string
        method: string
        headers: any
    },
    context: {
        routerKind: string
        routePath: string
        routeType: string
        renderSource?: string
    },
) {
    reportError({
        source: 'server',
        message: error.message,
        ...parseErrorStack(error.stack),
        stack: error.stack,
        digest: error.digest,
        path: request.path,
    })

    console.error('[server-error-context]', {
        method: request.method,
        routePath: context.routePath,
        routeType: context.routeType,
        routerKind: context.routerKind,
        renderSource: context.renderSource,
    })
}
