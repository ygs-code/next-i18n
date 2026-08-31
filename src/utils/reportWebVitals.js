// import { onLCP, onFID, onCLS } from 'web-vitals'

const reportWebVitals = (onPerfEntry = () => {}) => {
    if (onPerfEntry && onPerfEntry instanceof Function) {
        import('web-vitals').then(({ onCLS, onINP, onFCP, onLCP, onTTFB, ...more }) => {
            onCLS(onPerfEntry)
            onINP(onPerfEntry)
            onFCP(onPerfEntry)
            onLCP(onPerfEntry)
            onTTFB(onPerfEntry)
            console.log('more==', more)
        })
    }
}

export default reportWebVitals
