'use client'

import { useEffect } from 'react'
import { parseErrorStack, reportError } from '@/utils/reportError'

export default function WindowErrorListener() {
    useEffect(() => {
        const onError = (event: ErrorEvent) => {
            reportError({
                source: 'window',
                message: event.message,
                filename: event.filename || parseErrorStack(event.error?.stack).filename,
                lineno: event.lineno || parseErrorStack(event.error?.stack).lineno,
                colno: event.colno || parseErrorStack(event.error?.stack).colno,
                stack: event.error?.stack,
                path: window.location.pathname,
            })
        }

        const onUnhandledRejection = (event: PromiseRejectionEvent) => {
            const reason = event.reason
            const stack = reason?.stack

            reportError({
                source: 'unhandledrejection',
                message: reason?.message ?? String(reason),
                ...parseErrorStack(stack),
                stack,
                path: window.location.pathname,
            })
        }

        window.addEventListener('error', onError)
        window.addEventListener('unhandledrejection', onUnhandledRejection)

        return () => {
            window.removeEventListener('error', onError)
            window.removeEventListener('unhandledrejection', onUnhandledRejection)
        }
    }, [])

    return null
}
