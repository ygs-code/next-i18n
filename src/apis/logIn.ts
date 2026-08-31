import { request } from './request'

//  邮箱登录
export const loginEmail = async (params = {}, options = {}) => {
    let data = await request.post('/v1/auth/login/email', params, options)

    return data
}
