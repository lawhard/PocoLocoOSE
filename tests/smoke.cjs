// Run with playwright-core and an installed Chrome.
const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const base = process.env.CATALOG_URL || 'http://127.0.0.1:8070/';
// A decodable image can still be a solid rectangle after a bad conversion.
async function testPhotos(browser) {
  const page = await browser.newPage();
  await page.goto(new URL('photos.html', base).href, {waitUntil:'load'});
  const photos = page.locator('main img');
  assert.ok(await photos.count() >= 90);
  const bad = await photos.evaluateAll(async images => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 64;
    const ctx = canvas.getContext('2d', {willReadFrequently: true});
    const problems = [];
    for (const img of images) {
      try {
        await img.decode();
        if (new URL(img.currentSrc).origin !== location.origin)
          throw new Error('Supplier fallback used');
        ctx.fillStyle = 'white';
        ctx.fillRect(0,0,64,64);
        ctx.drawImage(img,0,0,64,64);
        const data = ctx.getImageData(0,0,64,64).data;
        let lo = 255, hi = 0;
        for (let i = 0; i < data.length; i += 4) {
          const luminance = (data[i] + 2*data[i+1] + data[i+2])/4;
          lo = Math.min(lo,luminance);
          hi = Math.max(hi,luminance);
        }
        if (hi-lo < 8) throw new Error('Nearly solid image');
      } catch (error) {
        problems.push(img.id+' '+img.alt+' - '+error.message);
      }
    }
    return problems;
  });
  assert.deepEqual(bad, [], 'Failed product photos: '+bad.join(', '));
  console.log('Checked pixels of '+await photos.count()+' local product photos');
  await page.close();
}
async function test(browser, width) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  page.setDefaultTimeout(7000);
  const failures = [];
  page.on('pageerror', e => failures.push(e.message));
  await page.goto(base, { waitUntil: 'domcontentloaded' });
  const sel = s => page.locator(s);
  const fit = async s => assert.equal(await sel(s).evaluate(e => e.scrollWidth <= e.clientWidth+1), true, 'Overflow in '+s+' at '+width);
  await sel('.card').first().waitFor();
  await fit('html');
  await fit('.tools');
  assert.ok(await sel('.card').count() >= 90);
  await sel('#q').fill('walnut coat hangers');
  await sel('[data-card="c0"] .save').click();
  await sel('[data-card="c0"] h3 button').click();
  await sel('[data-count="24"]').click();
  assert.equal(await sel('#subtotal').innerText(),'$127.96');
  await sel('[data-do=addDetail]').click();
  await sel('#bag').click();
  await fit('#drawer');
  await sel('#budget').fill('200');
  assert.match(await sel('#balance').innerText(),/72\.04/);
  const csv=page.waitForEvent('download');
  await sel('[data-do=export]').click();
  assert.equal((await csv).suggestedFilename(),'Poco-Loco-order.csv');
  await sel('[data-do=clear]').click();
  await sel('[data-do=clearYes]').click();
  await sel('[data-do=close]').click();
  await sel('[data-page=kits]').click();
  await sel('.kit [data-kit="0"]').first().click();
  await sel('[data-do=addKit]').click();
  assert.match(await sel('.dfoot').innerText(),/107\.88/);
  await sel('[data-do=close]').click();
  await page.reload({waitUntil:'domcontentloaded'});
  await sel('#saved').click();
  assert.equal(await sel('.card').count(),1);
  await sel('[data-page=catalog]').click();
  await sel('[data-view=list]').click();
  await fit('html');
  await sel('#filters').click();
  await sel('#filterform input[name=tx]').check();
  await sel('[data-do=apply]').click();
  assert.ok(await sel('.card').count()>=10);
  assert.equal(await sel('.card .tex').count(),await sel('.card').count());
  await sel('[data-page=suppliers]').click();
  await fit('html');
  assert.ok(await sel('.directory article').count()>=60);
  assert.deepEqual(failures,[]);
  console.log('Shopping flow passed at '+width+'px');
  await page.close();
}
(async()=>{
 const browser = await chromium.launch({ channel:'chrome',headless:true });
 try {await testPhotos(browser);for (const w of [1440,1024,390,360]) await test(browser,w);}
 finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
