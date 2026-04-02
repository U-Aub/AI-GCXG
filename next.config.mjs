/** @type {import('next').NextConfig} */
// Netlify 使用无服务器运行时，不能与 Docker 用的 standalone 同时作为发布形态（构建会冲突或失败）。
const isNetlify = process.env.NETLIFY === "true"

const nextConfig = {
  ...(isNetlify ? {} : { output: "standalone" }),
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
