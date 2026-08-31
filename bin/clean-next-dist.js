const fs = require('fs')
const path = require('path')

const distDir = path.join(process.cwd(), '.next')
const keep = new Set(['cache', 'dev', 'lock', 'trace'])

function sleep(ms) {
    const buf = new Int32Array(new SharedArrayBuffer(4))
    Atomics.wait(buf, 0, 0, ms)
}

function remove(target) {
    for (let i = 0; i < 8; i++) {
        try {
            fs.rmSync(target, { recursive: true, force: true, maxRetries: 8, retryDelay: 80 })
            return
        } catch (error) {
            if (i === 7) {
                throw error
            }
            sleep(120)
        }
    }
}

if (!fs.existsSync(distDir)) {
    return
}

for (const name of fs.readdirSync(distDir)) {
    if (keep.has(name)) {
        continue
    }
    remove(path.join(distDir, name))
}
