/** Static site: `npm run build` writes plain HTML to /out, which Netlify serves. */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
}
export default nextConfig
