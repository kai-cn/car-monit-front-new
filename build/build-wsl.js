/**
 * @description WSL 生产构建入口：加载 .env.wsl，并在 Node >= 17 时注入
 *              --openssl-legacy-provider（webpack 4 依赖 md4 摘要，Node 18 OpenSSL 3 默认禁用）。
 * @author Tencent Hunyuan Hy
 * @date 2026-12-22 10:30:00
 * @usage npm run build:wsl
 * @dependencies Node.js、@vue/cli-service、sass（dart-sass）
 * @sideEffect 生成 carmonitfront/ 生产静态资源目录，可能占用较高内存与 CPU
 */
'use strict'

const { spawnSync } = require('child_process')
const path = require('path')

const nodeMajor = Number(process.versions.node.split('.')[0])
// NOTE: 仅对 Node >= 17 追加 legacy provider，避免低版本 Node 因未知参数直接退出。
const nodeOptions = [process.env.NODE_OPTIONS || '', nodeMajor >= 17 ? '--openssl-legacy-provider' : '']
  .filter(Boolean)
  .join(' ')

const cli = path.join(__dirname, '..', 'node_modules', '@vue', 'cli-service', 'bin', 'vue-cli-service.js')
const result = spawnSync(process.execPath, [cli, 'build', '--mode', 'wsl'], {
  stdio: 'inherit',
  env: Object.assign({}, process.env, { NODE_OPTIONS: nodeOptions })
})

if (result.error) {
  console.error('[build:wsl] 启动 vue-cli-service 失败:', result.error.message)
  process.exit(1)
}
process.exit(result.status === null ? 1 : result.status)
