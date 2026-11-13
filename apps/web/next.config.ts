import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // PGlite ships WASM; let Node load it directly instead of bundling.
  output: process.platform === "win32" ? undefined : "standalone",
  outputFileTracingRoot: path.join(process.cwd(), "../.."),
  serverExternalPackages: ["@electric-sql/pglite", "pglite-prisma-adapter"],
};

export default nextConfig;
