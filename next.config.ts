import type {NextConfig} from 'next';

// CMS images are served from the CMS host itself (".../uploads/..."). Allow the known hosts plus whatever
// CMS_API_URL points at, so moving the CMS doesn't break next/image ("INVALID_IMAGE_OPTIMIZE_REQUEST" on Vercel).
const cmsImageHosts = new Set(['tranquility-cms.hpmt.net', 'tranquility-cms-api.hpmt.net']);
try {
  if (process.env.CMS_API_URL) cmsImageHosts.add(new URL(process.env.CMS_API_URL).hostname);
} catch {
  // Ignore a malformed CMS_API_URL here; the CMS client reports it at runtime
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  turbopack: {},
  typescript: {
    ignoreBuildErrors: false,
  },
  // Allow access to remote image placeholder.
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**', // This allows any path under the hostname
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      // CMS content images (banners, partners, insights, posts, testimonials, settings)
      ...[...cmsImageHosts].map((hostname) => ({
        protocol: 'https' as const,
        hostname,
        port: '',
        pathname: '/uploads/**',
      })),
      {
        // Service images from IMS Web POS
        protocol: 'https',
        hostname: 'tranquilitycentral.inv.imswebpos.com',
        port: '',
        pathname: '/**',
      },
      {
        // Outlet logos from the appointment service
        protocol: 'https',
        hostname: 'appointxtranquility.imswebpos.com',
        port: '',
        pathname: '/APPOINTX/**',
      },
    ],
  },
  output: 'standalone',
  transpilePackages: ['motion'],
  webpack: (config, {dev}) => {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;
