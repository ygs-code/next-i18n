'use client'

// import * as motion from 'motion/react-client'
import React, { Children, useState } from 'react'

import ScrollintersectionObserver from '@/components/ui/Animation/ScrollintersectionObserver'

export default ({ colors = [], positions = [], children }) => {
    const [visiblePct, setVisiblePct] = useState(0)

    return (
        <ScrollintersectionObserver
            // propsVisiblePct
            callback={({ visiblePct, overlapTop }) => {
                if (overlapTop <= 0) {
                    return setVisiblePct(100)
                }
                setVisiblePct(visiblePct)
            }}
            style={{
                opacity: (visiblePct * 10 <= 100 ? visiblePct * 10 : 100) / 100,
            }}
        >
            {Children.map(children, (child: any) => {
                return child
            })}
        </ScrollintersectionObserver>
    )
}
