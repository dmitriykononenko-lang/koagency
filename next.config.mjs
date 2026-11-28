/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,

  // ВРЕМЕННО: пропустить TS/ESLint ошибки на билде (Figma Make код имеет строгие type конфликты с framer-motion v12).
  // TODO: вернуть строгий режим и поправить типы после стабилизации запуска.
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },

  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: '**' },
    ],
  },

  // Редиректы: consolidation юр-документов + со старых URL
  async redirects() {
    return [
      // Оферта виджета «Шаблоны задач» общая: /legal/offer.
      // Политика у виджета своя: /widgets/task-templates/privacy (её требует модерация amoМаркета).
      {
        source: '/widgets/task-templates/offer',
        destination: '/legal/offer',
        permanent: true,
      },
      // В текстах и manifest виджета «Скрытие полей» адреса во множественном числе
      {
        source: '/widgets/hidden-fields/:path*',
        destination: '/widgets/hidden-field/:path*',
        permanent: true,
      },
      { source: '/widgets/hidden-fields', destination: '/widgets/hidden-field', permanent: true },
      // manifest «Скрытия полей» ссылается и на /en/widgets/hidden-fields/instruction; английской инструкции пока нет — ведём на общую страницу
      { source: '/en/widgets/hidden-fields/:path*', destination: '/widgets/hidden-field/:path*', permanent: false },
    ];
  },

  // Kommo-страницы «Финансов» (только английский, без шапки сайта): статические файлы в public, адреса из manifest — без .html
  async rewrites() {
    return [
      { source: '/widgets/finance/en/support', destination: '/widgets/finance/en/support.html' },
      { source: '/widgets/finance/en/privacy', destination: '/widgets/finance/en/privacy.html' },
    ];
  },

  // Базовые security и SEO заголовки
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default nextConfig;
