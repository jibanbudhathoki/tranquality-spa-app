import type {NextConfig} from 'next';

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
      {
        // CMS content images (banners, partners, insights, posts, testimonials)
        protocol: 'https',
        hostname: 'tranquility-cms-api.hpmt.net',
        port: '',
        pathname: '/uploads/**',
      },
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
