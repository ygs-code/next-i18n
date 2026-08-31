module.exports = {
  apps: [
    {
      name: 'rwa_official_website_frontend', // 应用名称
      script: 'node_modules/next/dist/bin/next', // Next.js 执行文件路径
      args: 'start', // 启动参数（start 对应生产环境，dev 对应开发环境）
      instances: 2, //parseInt(process.env.INSTANCES), // 最大化利用 CPU 核心
      exec_mode: 'cluster', // 集群模式运行
      env: {
        NODE_ENV: 'production', // 环境变量
        PORT: process.env.PORT, // 端口号
      },
      // 日志配置
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
      error_file: './logs/err.log',
      out_file: './logs/out.log',
      merge_logs: true,
      // 可选：崩溃自动重启
      autorestart: true,
      // 应用启动前的等待时间（根据实际初始化耗时调整）
      wait_ready: true,
      // 应用启动完成后，主动通知 PM2（关键）
      listen_timeout: 30000, // 最长等待 30 秒启动完成
    },
  ],
}
