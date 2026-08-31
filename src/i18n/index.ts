import i18next from './i18next'

/**
 * 获取指定命名空间的 t 函数
 * @param {string} namespace - 命名空间（如 "common"）
 * @returns {Function} 绑定了该命名空间的 t 函数
 */
export const getT = async (ns: string | string[], lng: string, options = {}) => {
    // 如果没有设置语言，则使用默认语言
    if (lng && i18next.resolvedLanguage !== lng) {
        await i18next.changeLanguage(lng)
    }

    // 这里才是动态加载语言
    if (ns && !i18next.hasLoadedNamespace(ns)) {
        await i18next.loadNamespaces(ns)
    }

    // // 返回一个新函数，自动携带命名空间参数
    // return (key: string, options = {}) => {
    //     // 合并用户传入的 options 和命名空间，命名空间优先级高
    //     return i18next.t(key, { ...options, ns })
    // }

    return {
        t: (key: string) => {
            // 合并用户传入的 options 和命名空间，命名空间优先级高
            return i18next.t(key, { ...options, ns })
        },
    }
}

export * from './client'

// 如果不是客户端，则不导出
// export * from './server'

export * from './settings'

export * from './mapLocale'

export default i18next

// const loadedLanguages = [];

// function loadLanguageAsync(lang) {
//   if (!loadedLanguages.includes(lang)) {
//     return import(`./locales/${lang}.json`).then((messages) => {
//       i18next.addResourceBundle(lang, 'translation', messages.default);
//       loadedLanguages.push(lang);
//       i18next.changeLanguage(lang);
//     });
//   }
//   return Promise.resolve(i18next.changeLanguage(lang));
// }

// loadLanguageAsync('zh/zh')
// loadLanguageAsync(getLanguage())
