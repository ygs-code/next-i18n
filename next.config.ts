import type { NextConfig } from 'next'
import Analyzer from '@next/bundle-analyzer'
import ESLintPlugin from 'eslint-webpack-plugin'
import path from 'path'
import WebpackBar from 'webpackbar'
import { config } from 'process'
import { AfterCompilePlugin } from './scripts/webpack/AfterCompilePlugin'

const { NODE_ENV, NEXT_PUBLIC_STATIC_URL, NEXT_PUBLIC_API_URL, NEXT_PUBLIC_API_DOMAIN_NAME, NEXT_PUBLIC_STATIC_DATA_URL } = process.env

console.log('NODE_ENV==', process.env.NODE_ENV)

// const withNextIntl = createNextIntlPlugin("./src/lib/i18n.ts")

console.log('process.env.NEXT_PUBLIC_API_DOMAIN_NAME=', process.env.NEXT_PUBLIC_API_DOMAIN_NAME)

console.log('process.env.NEXT_PUBLIC_STATIC_DATA_URL=', process.env.NEXT_PUBLIC_STATIC_DATA_URL)

console.log('process.env.NEXT_PUBLIC_API_URL =', process.env.NEXT_PUBLIC_API_URL)

console.log('process.env.NEXT_PUBLIC_APP_ENV=', process.env.NEXT_PUBLIC_APP_ENV)
console.log('process.env.NEXT_PUBLIC_STATIC_URL=', process.env.NEXT_PUBLIC_STATIC_URL)
console.log('process.env.NEXT_PUBLIC_USER_CENTER_NAME=', process.env.NEXT_PUBLIC_USER_CENTER_NAME)
console.log('process.env.NEXT_PUBLIC_API_URL =', process.env.NEXT_PUBLIC_API_URL)

const nextConfig: NextConfig = {
    // 例如设置为 '/app1' 后，资源路径会变为 /app1/_next/static/...
    // assetPrefix: process.env.NODE_ENV === 'production' ? '/app1' : '',

    env: {
        NEXT_PUBLIC_API_DOMAIN_NAME: process.env.NEXT_PUBLIC_API_DOMAIN_NAME,
        NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
        NEXT_PUBLIC_APP_ENV: process.env.NEXT_PUBLIC_APP_ENV,
        NEXT_PUBLIC_STATIC_URL: process.env.NEXT_PUBLIC_STATIC_URL,
        NEXT_PUBLIC_USER_CENTER_NAME: process.env.NEXT_PUBLIC_USER_CENTER_NAME,
    },
    compress: true, // 启用 gzip 压缩
    // Next 16 默认 Turbopack；保留 webpack 插件时需显式 --webpack，并声明空 turbopack 以免冲突报错
    turbopack: {},
    webpack: (config, { buildId, dev, isServer, defaultLoaders, nextRuntime, webpack }) => {
        // config.module.rules.push
        // config.plugins.push(new MyCustomPlugin());
        // Important: return the modified config

        // 仅在开发环境生效（生产环境默认更严格）
        config.bail = true // 遇到第一个错误就停止编译

        // config.productionSourceMap=true
        // if (!dev) {
            config.plugins.push(
                // eslint 插件
                new ESLintPlugin({
                    extensions: ['.ts', '.tsx', '.js', '.jsx', '.json'],
                    // extensions: ['.js', '.jsx'],
                    context: path.join(process.cwd(), 'src'), // 指定检查文件的根目录
                    emitError: true, //发现的错误将始终被触发，将禁用设置为false。
                    failOnError: false, //如果有任何错误，将导致模块构建失败，禁用设置为false。

                    emitWarning: true, //如果将disable设置为false，则发现的警告将始终被发出。
                    failOnWarning: false, //如果有任何警告，如果设置为true，将导致模块构建失败。

                    quiet: false, //如果设置为true，将只处理和报告错误，而忽略警告。
                    fix: true, //自动修复
                }),
            )
        // }
        config.plugins.push(
            // 编译进度条
            new WebpackBar(),
        )

        // config.plugins.push(
        //     new AfterCompilePlugin(dev, {
        //         onDone: () => {
        //             // 异步/耗时逻辑请写在 bin/after-build.js
        //             // 这里处在 Next process.exit 阶段，异步任务可能跑不完
        //         },
        //     }),
        // )

        // config.externals = {
        //  // 其他配置...
        //   echarts: 'echarts' // 这里告诉Webpack将echarts视为一个外部依赖
        // };

        // if (!isServer) {
        //   // 你可以在这里添加额外的客户端配置
        //   config.externals = {
        //     ...config.externals,
        //     echarts: "echarts", // 确保客户端仍然可以访问 lodash
        //   }
        // }

        return config
    },
    async headers() {
        return [
            // {
            //   source: "/api/:path*",
            //   headers: [
            //     {
            //       key: "Access-Control-Allow-Origin",
            //       value: "*", // Set your origin
            //     },
            //     {
            //       key: "Access-Control-Allow-Methods",
            //       value: "GET, POST, PUT, DELETE, OPTIONS",
            //     },
            //     {
            //       key: "Access-Control-Allow-Headers",
            //       value: "Content-Type, Authorization",
            //     },
            //   ],
            // },
        ]
    },

    async rewrites() {
        // // https://www.cboe.com/us/indices/dashboard/gvz/
        // https://sbcharts.investing.com/events_charts/us/1618.json
        return process.env.NODE_ENV == 'development'
            ? [
                  {
                      source: '/api/:path*',
                      //  http://192.168.5.62:7229
                      destination: `${NEXT_PUBLIC_API_DOMAIN_NAME}${NEXT_PUBLIC_API_URL}/:path*`,
                  },

                  // https://rrdev8public8static.blob.core.windows.net/data
                  // {
                  //     source: '/data/:path*',
                  //     //  http://192.168.5.62:7229
                  //     destination: `${NEXT_PUBLIC_STATIC_DATA_URL}/:path*`,
                  // },
              ]
            : []
    },
    reactStrictMode: false,
    // https://nextjs.org/docs/api-reference/next.config.js/react-strict-mode
    output: 'standalone',
    // Next 16 在部分磁盘上 rmdir .next 会报 ENOTEMPTY，改由 bin/clean-next-dist.js 预清理
    cleanDistDir: false,
    // output: 'export',
    typescript: {
        ignoreBuildErrors: process.env.NODE_ENV == 'production',
    },
    // eslint: {
    //     ignoreDuringBuilds: process.env.NODE_ENV == 'production',
    // },

    // 可用于在生产构建期间启用浏览器源映射生成：
    productionBrowserSourceMaps: true,
    // 预渲染相关
    enablePrerenderSourceMaps: true,
    // serverCompile: true,
    experimental: {
        useCache: true,
        serverActions: {
            bodySizeLimit: '5mb',
        },
        // 服务端 .js.map
        serverSourceMaps: true,
        // 客户端 .js.map
        // enablePrerenderSourceMaps: true,
    },

    

    // bundlePagesRouterDependencies: true,
    images: {
        remotePatterns: [
            // 使用 第三方图片地址
            // {
            //     protocol: 'https',
            //     hostname: 'lh3.googleusercontent.com',
            //     port: '',
            //     pathname: '**',
            // },
            // {
            //     protocol: 'https',
            //     hostname: 'avatars.githubusercontent.com',
            //     port: '',
            //     pathname: '**',
            // },
            // {
            //     protocol: 'https',
            //     hostname: 'www.rrbull.com',
            //     port: '',
            //     pathname: '/image/tel/**',
            // },
            // // 静态文件路径
            // {
            //     protocol: 'https',
            //     hostname: 'static.rrbullgold.com',
            //     port: '',
            //     pathname: '**',
            // },
            // {
            //     protocol: 'https',
            //     hostname: 'static.rr-dev-env.com',
            //     port: '',
            //     pathname: '**',
            // },
        ],
    },

    /* config options here */
}

export default Analyzer({
    enabled: process.env.ANALYZE === 'true',
})(nextConfig)
