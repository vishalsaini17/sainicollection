import config from "@payload-config";
import { generatePageMetadata, RootPage } from "@payloadcms/next/views";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { importMap } from "../importMap.js";

type Args = {
  params: Promise<{ segments: string[] }>;
  searchParams: Promise<{ [key: string]: string | string[] }>;
};

// Request-time only; see the note in ../../layout.tsx.
export const instant = false;

export const generateMetadata = ({ params, searchParams }: Args): Promise<Metadata> =>
  generatePageMetadata({ config, params, searchParams });

// Next.js checks each segment separately, so the page needs its own
// Suspense + connection() before Payload's views read the clock.
async function AdminView({ params, searchParams }: Args) {
  await connection();
  return RootPage({ config, params, searchParams, importMap });
}

const Page = (args: Args) => (
  <Suspense fallback={null}>
    <AdminView {...args} />
  </Suspense>
);

export default Page;
