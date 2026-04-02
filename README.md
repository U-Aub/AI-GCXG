# 证件照精修

Next.js 应用，使用火山方舟（豆包）API 生成证件照。

## 环境要求

- Node.js 18+
- pnpm 或 npm

## 快速开始

```bash
# 安装依赖（二选一）
pnpm install
# 或
npm install

# 复制环境变量并填写 API 密钥
cp .env.example .env.local
# 编辑 .env.local，填入 ARK_API_KEY

# 启动开发服务器
pnpm dev
# 或
npm run dev
```

浏览器打开 [http://localhost:3000](http://localhost:3000)。

## 环境变量

| 变量 | 说明 |
|------|------|
| `ARK_API_KEY` | 火山方舟 API 密钥，[控制台](https://console.volcengine.com/ark) 获取。未配置时页面可打开，但生成功能会提示配置。 |

## 脚本

- `pnpm dev` / `npm run dev` — 开发模式
- `pnpm build` / `npm run build` — 生产构建
- `pnpm start` / `npm start` — 启动生产服务
