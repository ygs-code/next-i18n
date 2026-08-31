import { request } from './request'

// 获取拼图验证码
export const captchaPuzzle = async (params = {}) => {
    const data = await request.get('/v1/captcha/puzzle', params)

    return data
}

// 验证图形码
export const verification = async (params = {}) => {
    const data = await request.post('/v1/verification/verify', params)

    return data
}

// 验证图形码
export const verifyPosition = async (params = {}) => {
    const data = await request.post('/v1/captcha/verify/position', params)

    return data
}

//  发送验证码
export const verificationSend = async (params = {}, options = {}) => {
    let data = await request.post('/v1/verification/send', params, options)

    return data
}
