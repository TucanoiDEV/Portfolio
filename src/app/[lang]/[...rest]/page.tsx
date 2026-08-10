import { notFound } from "next/navigation";

/**
 * Catches every URL under a language that matched no real page.
 *
 * Without it, an unknown path falls all the way through to Next's built-in 404
 * — a bare white page with none of the site around it, because the layout that
 * carries the header, footer and language never gets to run. Failing through
 * this route instead makes the miss land on `[lang]/not-found.tsx`, inside the
 * layout, in the language the visitor was reading.
 */
export default function CatchAll(): never {
  notFound();
}
