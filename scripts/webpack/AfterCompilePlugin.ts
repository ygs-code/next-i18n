type AfterCompilePluginOptions = {
    name?: string
    /** 开发环境是否执行，默认 false */
    runInDev?: boolean
    onDone?: () => void | Promise<void>
}

const REGISTERED_KEY = '__afterCompilePluginRegistered__'
const RAN_KEY = '__afterCompilePluginRan__'

type PluginGlobal = typeof globalThis & {
    [REGISTERED_KEY]?: boolean
    [RAN_KEY]?: boolean
}

export class AfterCompilePlugin {
    constructor(
        private dev: boolean,
        private options: AfterCompilePluginOptions = {},
    ) {}

    apply(_compiler: { hooks: unknown }) {
        if (this.dev && !this.options.runInDev) {
            return
        }

        const g = globalThis as PluginGlobal
        if (g[REGISTERED_KEY]) {
            return
        }
        g[REGISTERED_KEY] = true

        const runOnce = () => {
            if (g[RAN_KEY]) {
                return
            }
            g[RAN_KEY] = true
            this.options.onDone?.()
        }

        // webpack done 只表示某一轮打包结束，后面还有静态页 / trace，不能用。
        // Next 结束时会 process.exit()，走 exit；自然退出才走 beforeExit。
        process.on('beforeExit', runOnce)
        process.on('exit', runOnce)
    }
}
