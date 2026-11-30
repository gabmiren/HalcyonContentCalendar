const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const extra = process.argv[2]||'';
  for (let n=1;n<=6;n++){
    await p.goto('file://' + __dirname + '/page.html?n='+n+extra);
    await p.waitForFunction('window.READY', null, { timeout: 30000 });
    await p.waitForTimeout(150);
    await p.screenshot({ path: `out/t${n}${extra?'_g':''}.png` });
  }
  await b.close();
})();
