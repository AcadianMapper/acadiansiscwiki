// Opens every page at desktop and phone width and reports problems. See NOTES.md.
const puppeteer = require('puppeteer-core');
const URL_ = process.argv[2] || 'http://localhost:8000/';
(async () => {
  const b = await puppeteer.launch({executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox']});
  const g = await b.newPage();
  let bad = 0;
  const say = (...x) => { bad++; console.log(...x); };
  g.on('pageerror', e => say('script error:', e.message));
  g.on('response', r => { if (r.status() > 399) say(r.status(), r.url()); });
  await g.goto(URL_ + '#home', {waitUntil: 'networkidle0'});
  const pages = await g.evaluate(() => [...new Set(IDX.map(x => x[1]))]);
  for (const width of [1360, 390]) {
    await g.setViewport({width, height: 900});
    for (const k of pages) {
      const r = await g.evaluate(async k => {
        location.hash = k;
        await new Promise(r => setTimeout(r, 25));
        const m = document.querySelector('#main');
        return {
          text: m.innerText,
          over: document.documentElement.scrollWidth - innerWidth,
          links: [...document.querySelectorAll('a[href^="#"]')].map(x => x.getAttribute('href').slice(1)).filter(h => h && h !== 'aisc-random' && !parse(h))
        };
      }, k);
      const t = r.text.match(/.{0,30}(undefined|NaN|\bnull\b|\[object|Infinity|No article).{0,10}/);
      if (t || r.over > 0 || r.links.length) say(width, k, t ? t[0] : '', r.over > 0 ? 'overflow ' + r.over : '', r.links.join(' '));
    }
  }
  console.log(pages.length + ' pages checked at 2 widths, ' + bad + ' problems');
  await b.close();
  process.exit(bad ? 1 : 0);
})();
