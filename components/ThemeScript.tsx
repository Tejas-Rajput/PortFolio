/**
 * Inline script that runs BEFORE React hydrates.
 * Reads `theme` from localStorage (or system preference) and sets
 * `data-theme` on <html> so the first paint already matches —
 * eliminates the flash of unstyled / wrong-theme content.
 */
export default function ThemeScript() {
  const code = `(function(){try{var t=localStorage.getItem('theme');var m=window.matchMedia('(prefers-color-scheme: light)');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}else if(m.matches){document.documentElement.setAttribute('data-theme','light');}else{document.documentElement.setAttribute('data-theme','dark');}}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
