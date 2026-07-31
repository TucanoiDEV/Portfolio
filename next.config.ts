import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
      { protocol: "https", hostname: "opengraph.githubassets.com" },
      { protocol: "https", hostname: "raw.githubusercontent.com" },
      { protocol: "https", hostname: "user-images.githubusercontent.com" },
      { protocol: "https", hostname: "github.com" },
      { protocol: "https", hostname: "img.itch.zone" },
    ],
  },
  async headers() {
    return [
      // Unity WebGL ships its payload pre-compressed. The browser only accepts
      // those files if the server declares the encoding, and Unity's own
      // loader refuses to stream .wasm without the exact wasm MIME type.
      {
        source: "/builds/:path*.br",
        headers: [{ key: "Content-Encoding", value: "br" }],
      },
      {
        source: "/builds/:path*.gz",
        headers: [{ key: "Content-Encoding", value: "gzip" }],
      },
      {
        source: "/builds/:path*.wasm",
        headers: [{ key: "Content-Type", value: "application/wasm" }],
      },
      {
        source: "/builds/:path*.wasm.br",
        headers: [
          { key: "Content-Type", value: "application/wasm" },
          { key: "Content-Encoding", value: "br" },
        ],
      },
      {
        source: "/builds/:path*.wasm.gz",
        headers: [
          { key: "Content-Type", value: "application/wasm" },
          { key: "Content-Encoding", value: "gzip" },
        ],
      },
      {
        source: "/builds/:path*.js.br",
        headers: [
          { key: "Content-Type", value: "application/javascript" },
          { key: "Content-Encoding", value: "br" },
        ],
      },
      {
        source: "/builds/:path*.js.gz",
        headers: [
          { key: "Content-Type", value: "application/javascript" },
          { key: "Content-Encoding", value: "gzip" },
        ],
      },
      {
        source: "/builds/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;
