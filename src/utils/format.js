import { CheckDataType } from './CheckDataType'

// 数字分割
export const toThousands = (num, segmentation = 3) => {
    num = (num || 0).toString()

    let reg = new RegExp(`(\\d{1,${segmentation}})(?=(\\d{${segmentation}})+(?:$|\\.))`, 'g')

    // var re = /(\d{1,3})(?=(\d{3})+(?:$|\.))/g;
    return num.replace(reg, '$1,')
}

// 数字分割包含判断是否是数字和默认值
export const numToThousands = (num, defaultSymbol = '---') => {
    return CheckDataType.isStringNumber(num) || CheckDataType.isNumber(num) ? toThousands(num) : defaultSymbol
}

// 保留两位小数
export const reserveFloor = (num) => Math.round(num * 100) / 100

export const transformUnit = (num, decimalPlace = 2) => {
    let code = '1'
    for (let i = 0; i < decimalPlace; i++) {
        code += '0'
    }

    let decimalPlaceNumber = new Function(`${code}`)()

    // 亿
    // 万
    // 千
    if (num / 100000000 / 10000 >= 1) {
        return reserveFloor(num / 100000000 / 10000) + '万亿'
    }
    // else if (num / 10000000 / 1000 >= 1) {
    //   return reserveFloor(num / 10000000 / 1000) + '千亿';
    // } else if (num / 10000000 / 100 >= 1) {
    //   return reserveFloor(num / 10000000 / 100) + '百亿';
    // } else if (num / 10000000 / 10 >= 1) {
    //   return reserveFloor(num / 10000000 / 10) + '十亿';
    // }
    else if (num / 100000000 >= 1) {
        return reserveFloor(num / 100000000, decimalPlaceNumber) + '亿'
    } else if (num / 10000 >= 1) {
        return reserveFloor(num / 10000, decimalPlaceNumber) + '万'
    }

    return num
}
