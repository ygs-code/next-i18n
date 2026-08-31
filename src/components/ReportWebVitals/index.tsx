'use client'
import { useEffect } from 'react'

import reportWebVitals from '@/utils/reportWebVitals'

export default (props) => {
    useEffect(() => {
        reportWebVitals((data) => {
            console.log('data=======', data)
        })
    }, [])

    return null
}
