import type { NextConfig } from "next";

// Los archivos SQL se muestran dentro de la app, así que deben viajar con el despliegue.
const nextConfig: NextConfig = {
  outputFileTracingIncludes: { "/**": ["./supabase/sql/**/*"] },
};

export default nextConfig;
