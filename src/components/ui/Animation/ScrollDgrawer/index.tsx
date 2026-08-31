'use client'

import React, { useEffect, Children } from 'react'

export default ({ className, children, dataScrollSpeed = '-0.3' }) => {
    useEffect(() => {
        ;(async () => {
            const LocomotiveScroll = (await import('locomotive-scroll')).default
            const locomotiveScroll = new LocomotiveScroll()
        })()
    }, [])

    return (
        <div className={` ${className}`} data-scroll data-scroll-speed={dataScrollSpeed}>
            {Children.map(children, (child: any) => {
                return child
            })}
        </div>
    )
}
