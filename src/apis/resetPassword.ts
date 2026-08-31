import { request } from './request'

// 重置密码
export const resetPassword = async (params = {}) => {
    const data = await request.post('/v1/auth/reset/password', params)

    return data
}
