pipeline {
  agent any

  // 环境变量配置  
  environment {
    NODE_VERSION = '22'
    DEPLOY_DIR = '/usr/share/nginx/html/harbourx-saas'
    // 新增：Docker 镜像名称（自定义，便于管理）
    DOCKER_IMAGE = 'harbourx-saas:test'
    // 新增：目标服务器 Docker 镜像存放路径（若用容器部署）
    REMOTE_DOCKER_DIR = '/opt/docker/harbourx-saas'
  }


 // 配置 Node.js 环境（名称需与 Jenkins 全局配置一致）
  // tools {
  //   nodejs "NodeJS_24"  // 确保全局配置中存在该名称的 Node.js 22.x
  // }

  // tools {
  //   nodejs "nodejs-${NODE_VERSION}" // 确保 Jenkins 全局配置中存在该名称的 Node.js
  // }

  // 新增：构建前清理（避免缓存导致的依赖冲突或构建残留）
  options {
   
    timeout(time: 30, unit: 'MINUTES') // 超时时间（防止无限阻塞）
      
  }


  stages {

    //  stage('Setup Node.js') {
    //         steps {
    //             script {
    //                 // 安装 nvm 和指定 Node.js 版本
    //                 sh '''
    //                 curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
    //                 export NVM_DIR="$HOME/.nvm"
    //                 [ -s "$NVM_DIR/nvm.sh" ] && \\. "$NVM_DIR/nvm.sh"
    //                 nvm install v24.9.0
    //                 nvm use v24.9.0
    //                 '''
    //             }
    //         }
    //  }

    // stage('验证 Node 版本') {
    //   steps {
    //     sh 'node --version'  // 输出 v22.x.x
    //     sh 'npm --version'   // 输出对应版本的 npm
    //   }
    // }

    // 在「拉取代码」阶段前新增一个清理阶段
    stage('清理工作目录') {
      steps {
        deleteDir() // 手动删除当前工作目录所有文件（等效于 cleanWs()）
      }
    }

    stage('拉取代码') {
      steps {
        git url: 'http://192.168.200.171:8000/frontend/harbourx-saas.git',
            // 关键修改：credentialsId 不能填明文令牌，需填 Jenkins 中配置的凭据 ID
            credentialsId: 'harbourx-saas',   // 替换为你的 Jenkins 凭据 ID（后续教你获取）
            branch: 'test'
      }
    }




//  // 新增：手动配置 Node.js 环境（替换原有的 tools 配置）
//     stage('配置 Node.js 环境') {
//         steps {
//             node {  // 这里的 node 是 Jenkins 流水线的节点块，不是 Node.js
//                 // 1. 绑定 Jenkins 全局配置的 Node.js（名称需与全局配置一致，例如你配置的是 'NodeJS_22'）
//                 env.NODEJS_HOME = "${tool 'Node 22.x'}" // 注意：这里的 'NodeJS_22' 必须与全局配置的名称一致

//                 // 2. 根据操作系统添加到 PATH（Linux/macOS 用 /bin，Windows 用 ;）
//                 // 自动判断操作系统（推荐）
//                 // if (isUnix()) {
//                 //     env.PATH = "${env.NODEJS_HOME}/bin:${env.PATH}"
//                 // } else {
//                 //     env.PATH = "${env.NODEJS_HOME};${env.PATH}"
//                 // }

//                 env.PATH="${env.NODEJS_HOME}/bin:${env.PATH}"
//                 // 3. 验证 Node.js 和 npm 版本
//                 sh 'node --version'
//                 sh 'npm --version'
//             }
//         }
//     }

    // stage('验证 Node 版本') {
    //   steps {
    //     sh 'node --version'  // 输出 v22.x.x
    //     sh 'npm --version'   // 输出对应版本的 npm
    //   }
    // }

    // stage('安装依赖工具') {
    //   steps {
    //     // 优化：不用全局安装 yarn（避免 sudo 权限问题），用 npm 局部调用或预装
    //     // sh 'npm install -g yarn'
    //     // 验证 yarn 安装成功
    //     sh 'npx yarn --version'
    //   }
    // }

    // stage('安装项目依赖') {
    //   steps {
    //     // 新增：设置 yarn 镜像（加速依赖安装）
    //     sh 'npx yarn install --frozen-lockfile' // --frozen-lockfile 确保依赖版本一致
    //   }
    // }

    stage('构建打包（Docker 镜像）') {
      steps {
        // 关键修改：确保 Dockerfile 正确输出 dist，且构建命令适配
        sh 'docker build --build-arg BUILD_SCRIPT=build:test -t ${DOCKER_IMAGE} .'
        // 验证镜像构建成功
        sh 'docker images | grep ${DOCKER_IMAGE}'
      }
    }

    stage('部署到服务器') {
      steps {
        script {
          // 两种部署方案：选一种即可（根据你的实际需求）
          
          // 方案 1：若需部署 dist 文件（原逻辑，需 Dockerfile 输出 dist 到当前目录）
          sshPublisher(publishers: [
            sshPublisherDesc(
              configName: 'web-server', // 确保 Jenkins 已配置该 SSH 服务器
              transfers: [
                sshTransfer(
                  sourceFiles: 'dist/**/*',
                  removePrefix: 'dist',
                  remoteDirectory: DEPLOY_DIR,
                  // 优化：添加目录权限（避免 Nginx 无法访问）
                  execCommand: '''
                    sudo chmod -R 755 /usr/share/nginx/html/harbourx-saas
                    sudo systemctl restart nginx
                  '''
                )
              ]
            )
          ])

 
        }
      }
    }
  }

  post {
    success {
      echo '✅ 构建和部署成功！'
      // 可选：添加企业微信/钉钉通知（示例）
      // sh 'curl "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=你的密钥" -d "{\"msgtype\":\"text\",\"text\":{\"content\":\"harbourx-saas-test 部署成功\"}}"'
    }
    failure {
      echo '❌ 构建或部署失败！'
      // 可选：失败通知
      // sh 'curl "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=你的密钥" -d "{\"msgtype\":\"text\",\"text\":{\"content\":\"harbourx-saas-test 部署失败\"}}"'
    }
    // always {
    //   // 可选：清理本地 Docker 镜像（避免占用空间）
    //   sh 'docker rmi ${DOCKER_IMAGE} || true'
    // }
  }
}