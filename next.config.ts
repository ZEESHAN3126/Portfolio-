import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Other folders on this drive have lockfiles; keep the project root here
  turbopack: { root: __dirname }
}

export default nextConfig
