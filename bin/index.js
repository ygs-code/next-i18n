const spawn = require('cross-spawn')
const cmd = require('./cmd.js')

// process.env.NODE_ENV = 'development'

console.log('process.env.NEXT_PUBLIC_APP_ENV==', process.env.NEXT_PUBLIC_APP_ENV)
console.log('process.env.NODE_ENV==', process.env.NODE_ENV)
console.log('process.env.SHELL==', process.env.SHELL)

cmd(process.env.SHELL.replace(/\_/gi, ' '))
