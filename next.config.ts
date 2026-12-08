import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    // The site and the Payload admin each have their own root layout, so
    // unmatched URLs need an app-wide 404 page (src/app/global-not-found.tsx).
    globalNotFound: true,
    // Run Next.js helper workers (e.g. the dev "static paths" worker) as threads
    // inside the server process instead of spawning new node.exe processes.
    // On Windows those spawns can fail with 0xC0000142 (3221225794), which made
    // every page except "/" return 500 in dev.
    workerThreads: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withPayload(nextConfig);
