import { request } from './request'
import { staticBaseURL } from './request/baseURL'
// import   * as  data from './data'

// 联系我们
export const contactUs = (params = {}, options = {}) => {
    return request.post('/v1/contact_us', params, options)
}

// 新闻获取
export const getNews = async (params = {}, options = {}) => {
    let data = await request.get('/v1/news/articles/articles_of_various_types', params, options)

    return data
}

// 新闻详情
export const getNewsDetails = async (params = {}, options = {}) => {
    let data = await request.get('/v1/news/articles', params, options)

    return data
}

//  邮箱订阅
export const eMailSubscribe = async (params = {}, options = {}) => {
    let data = await request.post('/v1/subscription/subscribe', params, options)

    return data
}

// 黄金回报率
interface GoldReturnsParams {
    date: string
}

interface RequestOptions {
    baseURL?: string
    [key: string]: any
}

export const GetGoldReturns = (params: GoldReturnsParams = { date: '' }, options: RequestOptions = {}): Promise<[any, any]> => {
    return Promise.all([
        request.get(
            `/USD_GoldReturns_${params.date}.json`,
            {},
            {
                ...options,
                // headers: {
                //     'Content-Type': 'text/plain', // 非简单头
                // },
                baseURL: staticBaseURL,
            },
        ),
        request.get(
            `/CNY_GoldReturns_${params.date}.json`,
            {},
            {
                ...options,
                // headers: {
                //     'Content-Type': 'text/plain', // 非简单头
                // },
                baseURL: staticBaseURL,
            },
        ),
    ]).then((res) => {
        return res
    })
}

// 日历
