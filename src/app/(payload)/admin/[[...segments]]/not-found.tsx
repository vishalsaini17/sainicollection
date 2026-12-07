import config from "@payload-config";
import { generatePageMetadata, NotFoundPage } from "@payloadcms/next/views";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { importMap } from "../importMap.js";

type Args = {
  params: Promise<{ segments: string[] }>;
  searchParams: Promise<{ [key: string]: string | string[] }>;
};

export const generateMetadata = ({ params, searchParams }: Args): Promise<Metadata> =>
  generatePageMetadata({ config, params, searchParams });

// Request-time only, like the admin page (see ../../layout.tsx).
async function AdminNotFound({ params, searchParams }: Args) {
  await connection();
  return NotFoundPage({ config, params, searchParams, importMap });
}

const NotFound = (args: Args) => (
  <Suspense fallback={null}>
    <AdminNotFound {...args} />
  </Suspense>
);

export default NotFound;
