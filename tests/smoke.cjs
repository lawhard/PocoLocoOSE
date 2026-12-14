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

  await sel('#logoSeller').check();
  assert.equal(await sel('.directory article').count(),24);
  assert.equal(await sel('.directory .serviceAction').count(),28);
  await sel('#txseller').check();
  assert.ok(await sel('.directory .serviceAction').count()>=1);
  await sel('nav [data-page=branding]').click();
  assert.equal(await sel('#guideTitle').innerText(),'UV DTF');
  const ids=await sel('#guideSelect option').evaluateAll(os=>os.map(o=>o.value));
  assert.ok(ids.length>=11);
  for(const id of ids){
    if(width>830)await sel('.methodButtons [data-guide="'+id+'"]').click();
    else await sel('#guideSelect').selectOption(id);
    await fit('html');
    assert.ok(await sel('.example').count()>=2);
    assert.ok((await sel('.methodHero p').innerText()).length>75);
  }
  await sel('.guideTop [data-provider=supplier]').click();
  assert.equal(await sel('.card').count(),28);
  await fit('html');
  async function filterFor(provider,method=''){
    await sel('#filters').click();
    await sel('select[name=provider]').selectOption(provider);
    await sel('select[name=method]').selectOption(method);
    await sel('[data-do=apply]').click();
  }
  await filterFor('included');
  assert.equal(await sel('.card').count(),15);
  await filterFor('extra');
  assert.equal(await sel('.card').count(),13);
  await sel('[data-card=g3] h3 button').click();
  assert.match(await sel('.serviceInfo').innerText(),/10 games/);
  await sel('.serviceInfo [data-explain]').first().click();
  assert.equal(await sel('#dtitle').innerText(),'Laser engraving');
  await sel('.dfoot [data-back=product]').click();
  assert.equal(await sel('#subtotal').innerText(),'$23.75');
  await sel('[data-do=close]').click();
  await filterFor('supplier','Textile');
  assert.equal(await sel('.card').count(),2);
  await sel('nav [data-page=catalog]').click();
  await sel('[data-view=grid]').click();
  if(width>830){
    await sel('#vendorQuick').check();
    assert.equal(await sel('.card').count(),28);
    await sel('#vendorQuick').uncheck();
  }
  await sel('[data-card=t10] [data-explain]').click();
  assert.equal(await sel('#dtitle').innerText(),'UV DTF');
  await sel('#drawer [data-show-method]').click();
  assert.equal(await sel('.card').count(),10);
  await page.goto(new URL('#branding/embroidery',base).href);
  await sel('#guideTitle').waitFor();
  assert.equal(await sel('#guideTitle').innerText(),'Embroidery');
  await page.goto(new URL('#supplier-branded',base).href);
  await sel('[data-card=d0]').waitFor();
  assert.equal(await sel('.card').count(),28);
  await page.goto(new URL('#sample',base).href);
  await sel('[data-do=addKit]').waitFor();
  assert.match(await sel('.dfoot').innerText(),/107\.88/);
  await sel('[data-do=close]').click();
  assert.ok(await sel('.card').count()>=90);
  console.log('Branding and supplier filters passed at '+width+'px');
  assert.deepEqual(failures,[]);
  console.log('Shopping flow passed at '+width+'px');
  await page.close();
}
(async()=>{
 const browser = await chromium.launch({ channel:'chrome',headless:true });
 try {await testPhotos(browser);for (const w of [1440,1024,390,360]) await test(browser,w);}
 finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
