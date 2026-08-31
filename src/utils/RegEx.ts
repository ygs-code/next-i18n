// 密码验证正则：8-20位，至少包含数字、字母、符号中的两种
export const passwordRegex = /^(?![0-9]+$)(?![a-zA-Z]+$)(?![^0-9a-zA-Z]+$)[\w~!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]{8,20}$/

// 手机验证
export const phoneRegex = /^\d{3,20}$/

// 短信验证码
export const messageRegex = /^\d{6}$/

export const emailReg = /^([a-zA-Z0-9_-])+@([a-zA-Z0-9_-])+(\.[a-zA-Z0-9_-])+/
