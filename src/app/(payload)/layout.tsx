/* Payload admin root layout. Based on Payload's official template. */
import config from "@payload-config";
import "@payloadcms/next/css";
import { handleServerFunctions, RootLayout } from "@payloadcms/next/layouts";
import { connection } from "next/server";
import type { ServerFunctionClient } from "payload";
import type React from "react";
import { Suspense } from "react";
import { importMap } from "./admin/importMap.js";

/*
 * Cache Components + the Payload admin
 * ------------------------------------
 * The admin is per-user and always rendered at request time. Two dev checks
 * need handling so the browser console stays clean:
 *
 * 1. Payload reads the clock (`new Date()`) during render (session and
 *    document-lock checks). Next.js requires `connection()` inside a
 *    <Suspense> boundary before that, or it logs "unstable value
 *    `new Date()` while prerendering". Done here and in admin/[[...segments]]/page.tsx.
 * 2. A request-time-only admin can't pass instant-navigation validation, so
 *    it's opted out with `instant = false`. This only covers routes under
 *    (payload); the website keeps full validation.
 */
export const instant = false;

const serverFunction: ServerFunctionClient = async function (args) {
  "use server";
  return handleServerFunctions({ ...args, config, importMap });
};

async function RequestTimeAdmin({ children }: { children: React.ReactNode }) {
  await connection();
  return (
    <RootLayout config={config} importMap={importMap} serverFunction={serverFunction}>
      {children}
    </RootLayout>
  );
}

const Layout = ({ children }: { children: React.ReactNode }) => (
  <Suspense fallback={null}>
    <RequestTimeAdmin>{children}</RequestTimeAdmin>
  </Suspense>
);

export default Layout;
