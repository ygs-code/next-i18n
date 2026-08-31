import dayjs from 'dayjs'

import { passwordRegex, phoneRegex, messageRegex, emailReg } from './RegEx'

export const checkPhone = (phone = '') => {
    return phone.toString().match(phoneRegex)
}

export const checkUser = (name) => /^[a-z A-Z]+\w{3,}/.test(name)

export const checkPassword = (password) => {
    return password.toString().match(passwordRegex)
}

export const checkVerificationCode = (code) => {
    return code.toString().match(messageRegex)
}
export const firstToUpper = (str) => str.toLowerCase().replace(/( |^)[a-z]/g, (L) => L.toUpperCase())
export const checkEmail = (email) => {
    return email.toString().match(emailReg)
}
export const isBrowser = () => {
    return typeof window !== 'undefined'
}

export const getQuarter = (date, join = '') => {
    const month = dayjs(date).month() + 1 // 获取月份，+1是为了从1开始计数
    return dayjs(date).format('YYYY') + join + 'Q' + Math.ceil(month / 3) // 通过月份除以3并向上取整来确定季度
}

export const codeToChinese = (string: string) => {
    const unicodeArray = string.split('\\u').slice(1)
    return unicodeArray
        .map((code) => {
            return String.fromCharCode(parseInt(code, 16))
        })
        .join('')
}

export const getWinWH = () => {
    let viewportWidth = 0
    let viewportHeight = 0
    if (process.browser && window) {
        viewportWidth = window.innerWidth || document.documentElement.clientWidth
        viewportHeight = window.innerHeight || document.documentElement.clientHeight
    }

    return {
        width: viewportWidth,
        height: viewportHeight,
    }
}

export const loadImg = (src: string) => {
    return new Promise((reslove, reject) => {
        let image = new Image()
        image.src = src
        if (image.complete) {
            reslove(image)
        } else {
            image.onload = () => {
                reslove(image)
            }
        }
    })
}

export const maskEmail = (email: string) => {
    // 匹配邮箱前缀和域名（兼容各种长度）
    const reg = /^(.+)@(.+)$/
    if (reg.test(email)) {
        return email.replace(reg, (match, prefix, domain) => {
            if (prefix.length <= 1) {
                // 前缀只有1个字符：直接显示该字符 + *@
                return `${prefix}*@${domain}`
            } else {
                // 前缀长度≥2：保留第一个字符，其余用*替换（长度保持一致）
                const maskedPrefix = prefix[0] + '*'.repeat(prefix.length - 1)
                return `${maskedPrefix}@${domain}`
            }
        })
    }
    // 非邮箱格式返回原字符串
    return email
}

export const maskAnyPhone = (phone = '') => {
    // 移除所有非数字字符
    const pureNumber = phone.toString().replace(/\D/g, '')
    let starsLength
    let sliceLength

    // 对于太短的号码（小于4位）直接返回原号码或提示
    // console.log('pureNumber=', pureNumber)
    // console.log('pureNumber.length=', pureNumber.length)
    // console.log('pureNumber.length=', pureNumber.length)
    if (pureNumber.length < 4) {
        // return pureNumber // 或返回 '号码过短'
        starsLength = pureNumber.length - 2

        sliceLength = 1
    } else {
        starsLength = pureNumber.length - 4
        sliceLength = 2
    }

    const stars = '*'.repeat(starsLength)

    return pureNumber.slice(0, sliceLength) + stars + pureNumber.slice(-sliceLength)
}

// 将Buffer(Uint8Array)转换为Base64
export const bufferToBase64 = (buffer) => {
    let binary = ''
    const bytes = new Uint8Array(buffer)
    console.log('bytes==', bytes)
    const len = bytes.byteLength

    for (let i = 0; i < len; i++) {
        binary += String.fromCharCode(bytes[i])
    }

    return 'data:image/jpeg;base64,' + window.btoa(binary)
}
