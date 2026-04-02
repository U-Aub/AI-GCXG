/**
 * 在 `next build` 之后执行：把 standalone 产物与静态资源整理到 dist/windows-bundle，
 * 供复制到 Windows 或用于 Inno Setup 打包。
 */
import { cpSync, mkdirSync, rmSync, writeFileSync, existsSync } from "node:fs"
import { join, dirname } from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, "..")
const standalone = join(root, ".next", "standalone")
const out = join(root, "dist", "windows-bundle")

if (!existsSync(standalone)) {
  console.error("未找到 .next/standalone，请先执行: npm run build")
  process.exit(1)
}

rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })

cpSync(standalone, out, { recursive: true })

const pub = join(root, "public")
if (existsSync(pub)) {
  cpSync(pub, join(out, "public"), { recursive: true })
}

const staticSrc = join(root, ".next", "static")
if (!existsSync(staticSrc)) {
  console.error("未找到 .next/static，请确认 next build 已成功完成")
  process.exit(1)
}
mkdirSync(join(out, ".next", "static"), { recursive: true })
cpSync(staticSrc, join(out, ".next", "static"), { recursive: true })

const startBat = `@echo off
chcp 65001 >nul
cd /d "%~dp0"
set HOSTNAME=127.0.0.1
set PORT=3000
echo.
echo   照片处理服务启动中…
echo   浏览器将打开 http://127.0.0.1:%PORT%
echo   关闭本窗口即停止服务。
echo.
timeout /t 2 /nobreak >nul
start "" "http://127.0.0.1:%PORT%"
node server.js
pause
`
writeFileSync(join(out, "启动照片处理.bat"), startBat, "utf8")

const readme = `照片处理（Next.js 独立运行包）
================================

一、环境要求
------------
• 已安装 Node.js（建议 18 或 20 LTS）。
• 本仓库使用 Next.js 16，官方 Node 版本要求为 Windows 10 及以上。
  若必须在 Windows 7 上运行，需自行寻找仍支持 Win7 的旧版 Node，且不保证与本项目兼容。

二、首次使用
------------
1. 将本文件夹复制到任意目录（如 D:\\PhotoTool）。
2. 可选：在本目录放置 .env.local，内容示例：
   ARK_API_KEY=你的密钥
   ARK_IMAGE_MODEL=你的模型ID
   也可登录网页后在右上角「我的」里填写。
3. 双击「启动照片处理.bat」。
4. 浏览器访问 http://127.0.0.1:3000

三、防火墙
----------
若本机防火墙拦截，请允许 Node.js 访问专用网络/公用网络。

四、停止服务
------------
关闭运行「启动照片处理.bat」的黑色命令行窗口即可。
`
writeFileSync(join(out, "使用说明.txt"), readme, "utf8")

const envExample = `# 可选：复制为 .env.local 后填写（也可仅在网页「我的」中配置）
ARK_API_KEY=
ARK_IMAGE_MODEL=
# ARK_BASE_URL=https://ark.cn-beijing.volces.com/api/v3
`
writeFileSync(join(out, "env.example.txt"), envExample, "utf8")

console.log("已生成: " + out)
console.log("下一步（在 Windows 上）：")
console.log("  1) 将整个 windows-bundle 文件夹复制到目标电脑；或")
console.log("  2) 用 Inno Setup 打开 installer/PhotoToolSetup.iss 编译得到 Setup.exe")
