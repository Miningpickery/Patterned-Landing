import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 상용화 전: 실제 에러 수정 후 아래 설정 제거 권장
  // eslint: {
  //   ignoreDuringBuilds: true,
  // },
  // typescript: {
  //   ignoreBuildErrors: true,
  // },
  images: {
    unoptimized: true,
  },
  // 개발 환경 최적화
  reactStrictMode: true,
  // Fast Refresh 최적화
  experimental: {
    optimizePackageImports: ['framer-motion', 'recharts', '@react-three/fiber', '@react-three/drei'],
  },
};

export default nextConfig;
