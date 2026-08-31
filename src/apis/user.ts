import { request } from './request'

// 查询用户登录记录
export const logLnRecordList = async (params = {}) => {
    const data = await request.get('/v1/user/log-in-record/list', params)

    return data
}

// 查询用户详情
export const userDetails = async (params = {}) => {
    const data = await request.get('/v1/user/details', params)

    return data
}

// 获取token
export const getSumsubTokens = async (params = {}) => {
    const data = await request.post(`/resources/accessTokens/sdk`, params, {
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            'X-App-Token': 'sbx:DIUp9NUV24bpdiyVj952F9xK.3UfZFZN1UeuGnKfn72A7oEIdTokpa0Vy',

            // 'content-type': 'application/json',
            // 'X-App-Token': 'sbx:DIUp9NUV24bpdiyVj952F9xK.3UfZFZN1UeuGnKfn72A7oEIdTokpa0Vy',
        },
        baseURL: 'https://api.sumsub.com',
    })

    return data
}

// 创建申请人
export const resources = async (params = {}) => {
    const data = await request.post(`/resources/applicants`, params, {
        headers: { 'content-type': 'application/json' },
        baseURL: 'https://api.sumsub.com',
    })

    return data
}

// 获取token
export const getSumsubToken = async (params = {}) => {
    const data = await request.get(`/v1/user/sumsub/token`)

    return data
}
