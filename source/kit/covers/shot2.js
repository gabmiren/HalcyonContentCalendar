const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const n of (process.argv[2]||'7,8').split(',').map(Number)) for (const g of ['','&guide=1']) {
    await p.goto('file://' + __dirname + '/page.html?n='+n+g);
    await p.waitForFunction('window.READY', null, { timeout: 30000 }); await p.waitForTimeout(200);
    await p.screenshot({ path: `out/t${n}${g?'_g':''}.png` });
  }
  await b.close();
})();
