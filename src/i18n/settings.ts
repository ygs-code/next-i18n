// 设置默认语言
export const fallbackLng = 'en'

export const languagesOptions = [
    // { value: 'de', label: 'DE' },
    // { value: 'it', label: 'IT' },
    { value: 'zhs', label: '简' },
    { value: 'zht', label: '繁' },
    { value: fallbackLng, label: 'EN' },
]

export const languages = languagesOptions.map((item) => item.value)

export const defaultNS = 'translation'

// cookieName
export const cookieName = 'language'

// headerName 设置请求头
export const headerName = 'language'

export const localStorageName = 'language'

export const sessionStorageName = 'language'
