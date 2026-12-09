/** @type {import('next').NextConfig} */
const nextConfig = {
  // O site continua sendo gerado de forma estática (SSG) página a página.
  // O "output: export" saiu porque o redirecionamento dos QR codes
  // (/qrcode/*) precisa rodar na Vercel a cada acesso.
  trailingSlash: true,    // ← compatibilidade com Vercel/CDN
  images: {
    unoptimized: true,    // ← mantém as imagens como estavam (sem custo de otimização)
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
  async headers() {
    return [
      {
        // Fotos, vídeos e imagens de compartilhamento: 1 dia no navegador.
        // Ao trocar uma foto com o mesmo nome, quem já visitou vê a nova em até 1 dia.
        source: "/:dir(midia|og)/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      {
        // QR codes e painel nunca aparecem no Google
        source: "/qrcode/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Frame-Options", value: "DENY" },
        ],
      },
    ];
  },
};

export default nextConfig;
