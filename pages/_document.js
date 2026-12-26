import { Html, Head, Main, NextScript } from 'next/document';

// Runs in <head> before anything is drawn:
// 1. Marks JS as available, so scroll animations never hide content for no-JS visitors.
// 2. On the English home page only, sends a visitor straight to their saved or browser
//    language (es/ja) before the English page appears. No cookies: the choice is in localStorage.
//    Keep the language list in step with lib/i18n.js.
const bootScript = `(function(){
  document.documentElement.classList.add('js');
  try {
    if (location.pathname !== '/') return;
    var offered = ['en', 'es', 'ja'], code = null, saved = null;
    try { saved = localStorage.getItem('preferred-language'); } catch (e) {}
    if (saved && offered.indexOf(saved) > -1) code = saved;
    if (!code) {
      var wanted = navigator.languages || [navigator.language || ''];
      for (var i = 0; i < wanted.length; i++) {
        var c = String(wanted[i]).toLowerCase().split('-')[0];
        if (offered.indexOf(c) > -1) { code = c; break; }
      }
    }
    if (code && code !== 'en') location.replace('/' + code + location.search + location.hash);
  } catch (e) {}
})();`;

export default function Document() {
    return (
        <Html>
            <Head>
                <script dangerouslySetInnerHTML={{ __html: bootScript }} />
            </Head>
            <body>
                <Main />
                <NextScript />
            </body>
        </Html>
    );
}
