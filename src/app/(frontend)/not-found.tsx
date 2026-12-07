import { ButtonLink, Eyebrow } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <Eyebrow>Error 404</Eyebrow>
      <h1 className="mt-5 text-5xl font-extrabold">Page not found</h1>
      <p className="mt-4 max-w-md text-ink-500">
        Even our AI couldn&apos;t find this one. The page may have moved or never existed.
      </p>
      <div className="mt-8 flex gap-3">
        <ButtonLink href="/" icon="arrowRight">Back to home</ButtonLink>
        <ButtonLink href="/contact" variant="secondary">Contact us</ButtonLink>
      </div>
    </section>
  );
}
