const { chromium } = require('playwright');

const URL = 'http://127.0.0.1:3001';
const OUT = '/opt/netgrowthlab/audit';

const VIEWPORTS = [
  { name: 'mobile', width: 375, height: 812 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1440, height: 900 },
];

const SECTIONS = [
  { id: 'hero', selector: 'section:first-of-type', label: '01-hero' },
  { id: 'socialproof', selector: '#socialproof, section:nth-of-type(2)', label: '02-socialproof' },
  { id: 'pain', selector: '#pain, section:nth-of-type(3)', label: '03-pain' },
  { id: 'cases', selector: '#cases, section:nth-of-type(4)', label: '04-cases' },
  { id: 'livedemo', selector: '#how-it-works, section:nth-of-type(5)', label: '05-livedemo' },
  { id: 'journey', selector: 'section:nth-of-type(6)', label: '06-journey' },
  { id: 'midcta', selector: '#midcta, section:nth-of-type(7)', label: '07-midcta' },
  { id: 'aicall', selector: 'section:nth-of-type(8)', label: '08-aicall' },
  { id: 'leadsources', selector: 'section:nth-of-type(9)', label: '09-leadsources' },
  { id: 'contactsdemo', selector: 'section:nth-of-type(10)', label: '10-contactsdemo' },
  { id: 'roi', selector: 'section:nth-of-type(11)', label: '11-roi' },
  { id: 'comparison', selector: 'section:nth-of-type(12)', label: '12-comparison' },
  { id: 'pricing', selector: '#pricing, section:nth-of-type(13)', label: '13-pricing' },
  { id: 'legal', selector: 'section:nth-of-type(14)', label: '14-legal' },
  { id: 'trust', selector: 'section:nth-of-type(15)', label: '15-trust' },
  { id: 'faq', selector: '#faq, section:nth-of-type(16)', label: '16-faq' },
  { id: 'finalcta', selector: 'section:nth-of-type(17)', label: '17-finalcta' },
];

(async () => {
  const browser = await chromium.launch({ args: ['--no-sandbox'] });

  for (const vp of VIEWPORTS) {
    console.log(`\n=== ${vp.name} (${vp.width}x${vp.height}) ===`);
    const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });

    await page.goto(URL, { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(2000);

    // Full page screenshot
    await page.screenshot({
      path: `${OUT}/${vp.name}-fullpage.png`,
      fullPage: true,
    });
    console.log(`  fullpage saved`);

    // Section screenshots
    const sections = await page.$$('main > section, main > div > section');
    console.log(`  found ${sections.length} sections`);

    for (let i = 0; i < sections.length; i++) {
      const section = sections[i];
      const label = SECTIONS[i]?.label || `section-${String(i + 1).padStart(2, '0')}`;
      try {
        await section.scrollIntoViewIfNeeded();
        await page.waitForTimeout(500);
        await section.screenshot({ path: `${OUT}/${vp.name}-${label}.png` });
        console.log(`  ${label} saved`);
      } catch (e) {
        console.log(`  ${label} FAILED: ${e.message}`);
      }
    }

    // Header
    try {
      const header = await page.$('header');
      if (header) {
        await page.evaluate(() => window.scrollTo(0, 500));
        await page.waitForTimeout(300);
        await header.screenshot({ path: `${OUT}/${vp.name}-00-header.png` });
        console.log(`  header saved`);
      }
    } catch {}

    // Footer
    try {
      const footer = await page.$('footer');
      if (footer) {
        await footer.scrollIntoViewIfNeeded();
        await page.waitForTimeout(300);
        await footer.screenshot({ path: `${OUT}/${vp.name}-18-footer.png` });
        console.log(`  footer saved`);
      }
    } catch {}

    await page.close();
  }

  await browser.close();
  console.log('\nDone!');
})();
