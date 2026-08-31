'use client'

import React from 'react'
import ServerError from '@/components/ServerError'

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
    console.log('error2==', error)
    console.log('error.message==', error.message)
    console.log('error.stack==', error.stack)
    console.log('error.digest==', error.digest)
    console.log('reset==', reset)

    function parseStack(stack?: string) {
        const line = stack?.split('\n').find((s) => s.includes('at ')) ?? ''
        const m = line.match(/\(?(.+?):(\d+):(\d+)\)?$/)
        return {
            filename: m?.[1],
            lineno: m?.[2] ? Number(m[2]) : undefined,
            colno: m?.[3] ? Number(m[3]) : undefined,
        }
    }
    const { filename, lineno, colno } = parseStack(error.stack)
    console.log('error2.message==', {
        message: error.message,
        filename,
        lineno,
        colno,
        digest: error.digest,
    })

    return <ServerError error={error} reset={reset} />
}
