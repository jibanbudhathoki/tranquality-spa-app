export async function getProxyRewrites() {
  return [
    {
      source: '/api/:path*',
      destination: `${process.env.NEXT_PUBLIC_API_BASE_URL || 'https://api.example.com'}/:path*`,
    },
  ];
}

export async function proxy() {
  return undefined;
}
