'use client'

// 这里
import i18next from './i18next'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'

// import { useTranslation, Trans } from "react-i18next";

const runsOnServerSide = typeof window === 'undefined'

// 引入HOC高阶函数 withTranslation
//  i18n 的ts类型定义 WithTranslation  const Component: React.FC<WithTranslation> = (props) => {}
import { withTranslation, useTranslation, type WithTranslation, Trans } from 'react-i18next'

export { withTranslation, Trans, type WithTranslation }
// const { t } = useTranslation();
//   const { t } = props;

// 这个是客户端加载
/*
这个是客户端加载
useTranslation


 // 同时使用通用文本和表单专用文本  可以是数组
 // 默认是使用第一个 所以第二个开始要 指明 ns 
  const { t } = useTranslation(['common', 'reset-password', 'index']);
   


  export default (props) => {
      const { t } = useTranslations(
          // 如果没有设置语言，则使用当前语言
  
          ['common', 'reset-password', 'index'],
      )
  
      return (
          <div>
              <div>common : {t('common.console')}</div>
              <div>reset-password : {t('reset-password:reset-password.returnToLogin')}</div>
              <div>index : {t('index.cuttingEdge', { ns: 'index' })}</div>
          </div>
      )
  }
  


*/

/*

 // 多命名空间配置（假设包含 "common" 和 "user" 两个命名空间）
    resources: {
      en: {
        common: { title: "Welcome" }, // common 命名空间的翻译
        user: { greeting: "Hello {{name}}" }
      },
      zh: {
        common: { title: "欢迎" },
        user: { greeting: "你好 {{name}}" }
      }
    },

*/

export const useTranslations = (ns: string | string[], options?: Record<string, unknown>) => {
    //  const lng = i18next.language;
    ns = ns ? ns : 'common'

    // 从url中获取语言·
    const lng = useParams()?.lng

    // console.log('lng==', lng)

    if (typeof lng !== 'string') {
        throw new Error('useTranslations is only available inside /app/[lng]')
    }

    // 如果是服务器
    if (runsOnServerSide && i18next.resolvedLanguage !== lng) {
        // 设置语言
        i18next.changeLanguage(lng)
    } else {
        // 如果是客户端
        // eslint-disable-next-line react-hooks/rules-of-hooks
        const [activeLng, setActiveLng] = useState(i18next.resolvedLanguage)
        // eslint-disable-next-line react-hooks/rules-of-hooks
        useEffect(() => {
            // 异步加载语言
            // if (activeLng === i18next.resolvedLanguage) {
            //     return
            // }
            setActiveLng(i18next.resolvedLanguage)
        }, [activeLng, i18next.resolvedLanguage])

        // eslint-disable-next-line react-hooks/rules-of-hooks
        useEffect(() => {
            if (!lng || i18next.resolvedLanguage === lng) {
                return
            }
            i18next.changeLanguage(lng)
        }, [lng, i18next])
    }

    // 如果没有加载过命名空间，则加载
    return {
        ...useTranslation(ns, options),
        lng,
        i18n: i18next,
    } //useTranslation(ns, options)
}
