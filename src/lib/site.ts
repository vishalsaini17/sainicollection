/** The page whose slug is "home" is served at "/". */
export const HOME_SLUG = "home";

/** URL of a page in the Pages collection. */
export const pageHref = (slug: string) => (slug === HOME_SLUG ? "/" : `/${slug}`);

export type NavLink = { href: string; label: string; badge?: string | null };
