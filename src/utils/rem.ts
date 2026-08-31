export const setRem = () => {
    const baseFontSize = 16 // Base font size in pixels
    const designWidth = 750 // Design width in pixels
    const viewportWidth = window.innerWidth || document.documentElement.clientWidth

    const rem = (viewportWidth / designWidth) * baseFontSize

    document.documentElement.style.fontSize = rem + 'px'
}

// // Initialize rem setting
// setRem();

// // Adjust rem on window resize
// window.addEventListener('resize', setRem);
