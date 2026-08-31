import { languages } from '@/i18n/settings'

export const getMapArrLocale = ($locales: string[], key: string | undefined) => {
    // console.log('languages==', languages)

    return languages.reduce((acc: any, locale, index) => {
        acc[locale] = $locales[index]

        return acc
    }, {})[key]
}
