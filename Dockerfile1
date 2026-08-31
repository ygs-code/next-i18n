FROM node:22  AS build_image

#清理缓存
# ADD "https://www.random.org/cgi-bin/randbyte?nbytes=10&format=h" skipcache

#声明作者
MAINTAINER yao guan shou

RUN mkdir app

RUN echo '复制package.json文件'

# 复制package.json文件
COPY  package.json  /app
WORKDIR /app


# RUN echo 'dist , node_modules目录下所有文件,以及清理缓存'
# 这种是异步无顺序执行
RUN echo '删除dist,node_modules目录下所有文件,以及清理缓存'  & rm -rf ./node_modules & rm -rf package-lock.json & rm -rf yarn.lock & npm cache clean --force
RUN echo '安装node_modules依赖包'  & npm install  -g yarn &  npm install pm2 -g & yarn 

# 修复后：仅安装 pm2（yarn 已内置），保留顺序执行逻辑 只装 pm2，移除 yarn 安装
# RUN echo '安装node_modules依赖包' \
#     && npm install  -g yarn \
#     && npm install -g pm2 \   
#     && yarn install  


# RUN echo '安装应用'

# ARG CLIENT_ADDRESS 
# ARG CLIENT_PORT 
# ARG CLIENT_PUBLICPATH 
# ARG CLIENT_NODE_ENV 
# ARG CLIENT_RENDER 

# ARG ENTRY_SERVER_NAME

ARG BUILD_SCRIPT

ENV BUILD_SCRIPT=${BUILD_SCRIPT}


ARG START_SCRIPT

ENV START_SCRIPT=${START_SCRIPT}

# ENV ADDRESS=${CLIENT_ADDRESS}
# ENV PORT=${CLIENT_PORT}
# ENV PUBLICPATH=${CLIENT_PUBLICPATH}
# ENV NODE_ENV=${CLIENT_NODE_ENV}
# ENV RENDER=${CLIENT_RENDER}

# ENV ENTRY_SERVER_NAME=${ENTRY_SERVER_NAME}

# EXPOSE 3000

# #清理缓存
ADD "https://www.random.org/cgi-bin/randbyte?nbytes=10&format=h" skipcache
# #移动当前目录下面的文件到app目录下
RUN  echo "=====  移动当前目录下面的文件到app目录下 ====="
COPY  .  /app
RUN echo '复制成功'
# #进入到app目录下面，类似cd
WORKDIR /app
RUN  echo "=====  webpack打包编译代码  ====="



# 打印变量的值（例如脚本路径）
RUN echo "BUILD_SCRIPT 的值: $BUILD_SCRIPT"

RUN echo 'webpack打包编译代码' & npm run  $BUILD_SCRIPT

# RUN echo '删除dist,node_modules目录下所有文件,以及清理缓存'  & rm -rf ./node_modules & rm -rf package-lock.json & rm -rf yarn.lock & npm cache clean --force
# # 只安装生产依赖（删除 devDependencies）
# RUN echo '安装生产node_modules依赖包'  &  yarn install --production




RUN  echo "=====  复制镜像文件到新镜像  ====="

# # 阶段 2：运行服务
FROM node:22-alpine    

WORKDIR /app
# COPY --from=build_image /app/.next ./.next    
# 排除构建阶段的 cache 目录
# 源目录（末尾/表示复制目录内内容）
# 目标目录
COPY --from=build_image \
  --exclude=/app/.next/cache \  
  /app/.next/ \               
  ./.next/                    
COPY --from=build_image /app/public ./public
COPY --from=build_image /app/node_modules ./node_modules
COPY --from=build_image /app/package.json  ./
COPY --from=build_image /app/next.config.ts ./
COPY --from=build_image /app/eslint.config.mjs ./
COPY --from=build_image /app/tailwind.config.js ./
COPY --from=build_image /app/.prettierrc.js ./


# EXPOSE 8090

RUN  echo "=====  启动服务脚本  ====="

# 暴露 Next.js 默认端口（可根据实际情况修改）
EXPOSE 80

 # 启动命令：用 pm2-runtime 加载 PM2 配置文件
# 注意：必须用 pm2-runtime，确保以前台模式运行并处理容器信号
# CMD ["npm", "run", $START_SCRIPT]
# CMD ["sh", "-c", "npm run $START_SCRIPT"]
# CMD ["pm2-runtime", "ecosystem.config.js"]

# CMD ["sh", "-c", "npm run $START_SCRIPT"]
# CMD ["npm", "start"]
# 启动命令（使用独立运行包的入口文件，替代 `next start`，更高效）
# CMD ["node", "server.js"]
CMD ["sh", "-c", "npm run start -- --port 80"]

 


#   docker build   --build-arg BUILD_SCRIPT="build:test"  --build-arg   START_SCRIPT="pm2:start:test"   -t  harbourx:test .



#  docker build   --build-arg BUILD_SCRIPT="build:test"  --build-arg   START_SCRIPT="pm2:start:test"   -t  harbourx:test .