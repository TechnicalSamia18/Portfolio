/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // static site: deploy the /out folder to Netlify, Cloudflare Pages or GitHub Pages
  images: { unoptimized: true },
  trailingSlash: true,
}
export default nextConfig
