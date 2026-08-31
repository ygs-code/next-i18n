const spawn = require('cross-spawn')
const cmd = require('./cmd.js')

// process.env.NODE_ENV = 'development'

console.log('process.env.NEXT_PUBLIC_APP_ENV==', process.env.NEXT_PUBLIC_APP_ENV)
console.log('process.env.NODE_ENV==', process.env.NODE_ENV)
console.log('process.env.SHELL==', process.env.SHELL)

const shell = process.env.SHELL.replace(/\_/gi, ' ')

// Next 16 在部分磁盘上 cleanDistDir 会 ENOTEMPTY，构建前先自己清 .next
if (/\bnext build\b/.test(shell)) {
    require('./clean-next-dist.js')
}

const proc = cmd(shell)

if (/\bnext build\b/.test(shell)) {
    proc.on('close', async (code) => {
        if (code === 0 && process.env.SKIP_AFTER_BUILD !== '1') {
            try {
                await require('./after-build.js')()
            } catch (error) {
                console.error(error)
                process.exit(1)
                return
            }
        }
        process.exit(typeof code === 'number' ? code : 1)
    })
}
