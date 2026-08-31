'use client' // Error components must be Client components

import React, { useEffect } from 'react'

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error('error==', error)
    }, [error])

    return (
        <div>
            <h2>服务器出错</h2>
            <button
                // sx={{ textTransform: 'none' }} // 禁用大写转换
                onClick={
                    // Attempt to recover by trying to re-render the segment
                    () => reset()
                }
            >
                点击重试
            </button>
        </div>
    )
}
