import type { NextConfig } from 'next'
import { withPayload } from '@payloadcms/next/withPayload'

const nextConfig: NextConfig = {
  output: 'standalone',
  // pnpm's nested store layout makes file-tracing miss these at build time
  // (see next.config docs: output.md "Caveats" on outputFileTracingIncludes).
  outputFileTracingIncludes: {
    '/*': ['./node_modules/@swc/helpers/**/*', './node_modules/sharp/**/*'],
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
