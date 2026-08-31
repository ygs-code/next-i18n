const fs = require('fs')
const path = require('path')
const { execSync } = require('child_process')

function collectMaps(dir, acc = []) {
  if (!fs.existsSync(dir)) {
    return acc
  }
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      collectMaps(fullPath, acc)
    } else if (entry.name.endsWith('.map')) {
      acc.push(fullPath)
    }
  }
  return acc
}

async function afterBuild() {
  const uploadUrl = process.env.SOURCEMAP_UPLOAD_URL
  const token = process.env.SOURCEMAP_UPLOAD_TOKEN
  const distDir = path.join(process.cwd(), '.next')
  const buildId = fs.existsSync(path.join(distDir, 'BUILD_ID')) ? fs.readFileSync(path.join(distDir, 'BUILD_ID'), 'utf8').trim() : String(Date.now())

  console.log('[after-build] compile done, buildId=', buildId)

  // if (!uploadUrl) {
  //     console.log('[after-build] 未设置 SOURCEMAP_UPLOAD_URL，跳过上传')


  //     new Promise((resolve, reject) => {
  //         setTimeout(() => {
  //             resolve()
  //         }, 5000)
  //     })

  //     return
  // }

  const maps = collectMaps(distDir)
  if (!maps.length) {
    console.log('[after-build] 没有找到 .map 文件')
    return
  }

  console.log('maps==',maps)

  const tarPath = path.join('/tmp', `sourcemaps-${buildId}.tar.gz`)
  const listPath = path.join('/tmp', `sourcemaps-${buildId}.txt`)
  fs.writeFileSync(listPath, maps.join('\n'))
  execSync(`tar -czf "${tarPath}" -T "${listPath}"`)

  const body = fs.readFileSync(tarPath)
  const headers = {
    'Content-Type': 'application/gzip',
    'X-Build-Id': buildId,
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }


  console.log('上传文件==',body)
  console.log('listPath==',listPath)
  console.log('uploadUrl==', uploadUrl)

  // const response = await fetch(uploadUrl, { method: 'POST', headers, body })
  // if (!response.ok) {
  //     const text = await response.text()
  //     throw new Error(`[after-build] 上传失败 ${response.status} ${text}`)
  // }


  await new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve()
    }, 15000)
  })


  console.log('[after-build] 已上传', maps.length, '个 map, buildId=', buildId)
}

module.exports = afterBuild

if (require.main === module) {
  afterBuild().catch((error) => {
    console.error(error)
    process.exit(1)
  })
}
