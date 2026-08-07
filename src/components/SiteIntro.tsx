/**
 * The site opens by being cut open.
 *
 * Two black halves cover the screen, a hairline draws itself across the middle,
 * and the halves part along it. All of it is CSS (`.intro` in globals.css) with
 * no state and no script: the animation is declared in the markup the server
 * sends, so it starts on the first painted frame instead of waiting for React,
 * and it cannot leave the screen black if the JavaScript never arrives.
 *
 * The layout does not remount between client navigations, so this plays once
 * per real page load — moving around the site never replays it.
 */
export function SiteIntro() {
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro__half intro__half--top" />
      <div className="intro__half intro__half--bottom" />
    </div>
  );
}
