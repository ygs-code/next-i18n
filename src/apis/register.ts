import { request } from './request'

//  注册邮箱
export const registerEmail = async (params = {}, options = {}) => {
    let data = await request.post('/v1/auth/register/email', params, options)

    return data
}

// 注册手机号码
export const registerPhone = async (params = {}, options = {}) => {
    let data = await request.post('/v1/auth/register/phone', params, options)

    return data
}
