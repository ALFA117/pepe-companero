import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Servidor autocontenido en .next/standalone (node server.js) para la imagen
  // de Docker de Foundathyon. Vercel lo ignora y despliega igual.
  output: "standalone",
  // Sin el indicador "N" en desarrollo (estorbaba en capturas y demos).
  devIndicators: false,
  // Encabezados de seguridad en todas las rutas: nadie puede meter Pepe en un
  // iframe ajeno, el navegador no adivina tipos de archivo y el micrófono solo
  // lo usa la propia app (notas de voz del alumno).
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "microphone=(self), camera=(), geolocation=()" },
        ],
      },
    ];
  },
  // Sin cacheComponents: casi todas las páginas leen la base en cada petición
  // (chat del alumno, panel del maestro), así que el render dinámico clásico
  // es más simple y no exige envolver cada lectura en <Suspense>.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
