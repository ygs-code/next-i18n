export type ErrorReport = {
    source: 'window' | 'unhandledrejection' | 'server' | 'error-boundary'
    message: string
    filename?: string
    lineno?: number
    colno?: number
    stack?: string
    digest?: string
    path?: string
}

export function parseErrorStack(stack?: string) {
    if (!stack) {
        return {}
    }

    console.log('stack==', stack)
    const lines = stack.split('\n')
    console.log('lines==', lines)
    const sourceLine =
        lines.find((line) => /\.(tsx?|jsx?|mjs):\d/.test(line) && !line.includes('node:internal')) ??
        lines.find((line) => line.includes('at ') && !line.includes('node:internal')) ??
        ''

    // 用最后一组 :行:列 取值，避免路径里的 (public)、[lng] 把文件名截断
    const withFn = sourceLine.match(/^\s*at (?:async )?(.+?) \((.+):(\d+):(\d+)\)$/)
    if (withFn) {
        return {
            filename: withFn[2],
            lineno: Number(withFn[3]),
            colno: Number(withFn[4]),
        }
    }

    const bare = sourceLine.match(/^\s*at (.+):(\d+):(\d+)$/)
    if (bare) {
        return {
            filename: bare[1],
            lineno: Number(bare[2]),
            colno: Number(bare[3]),
        }
    }

    return {}
}

export function reportError(payload: ErrorReport) {
    console.log('发送错误请求')
    console.log('[error-report]', payload)
}
