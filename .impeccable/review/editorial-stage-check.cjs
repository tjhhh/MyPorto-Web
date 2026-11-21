const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('C:/Users/nhqkb/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');
const output = path.resolve('.impeccable/review');
const { spawn } = require('node:child_process');

(async () => {
  const server = spawn(process.execPath, [require.resolve('next/dist/bin/next'), 'start', '-p', '3107'], { stdio: 'pipe' });
  let serverOutput = '';
  server.stdout.on('data', value => { serverOutput += value; });
  server.stderr.on('data', value => { serverOutput += value; });
  const deadline = Date.now() + 20000;
  while (true) {
    try { if ((await fetch('http://localhost:3107/')).ok) break; } catch {}
    if (Date.now() > deadline) { server.kill(); throw new Error('Server did not become ready: ' + serverOutput); }
    await new Promise(resolve => setTimeout(resolve, 300));
  }
  const browser = await chromium.launch({ headless: true });
  const results = [];
  const errors = [];
  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
    const page = await context.newPage();
    page.on('pageerror', error => errors.push(error.message));
    const response = await page.goto('http://localhost:3107/', { waitUntil: 'domcontentloaded', timeout: 60000 });
    assert.equal(response.status(), 200);
    const section = page.locator('#projects');
    const stage = page.locator('#selected-project-stage');
    const rail = section.getByRole('navigation', { name: 'Choose a project' });
    await section.getByRole('heading', { name: 'Selected Works', exact: true }).waitFor();
    await page.evaluate(() => document.fonts.ready);
    await section.scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);
    assert.equal(await rail.getByRole('button').count(), 6);
    await stage.getByRole('heading', { name: 'FutsalPro', exact: true }).waitFor();
    await section.getByRole('button', { name: 'Next project', exact: true }).click();
    await stage.getByRole('heading', { name: 'RideAssist', exact: true }).waitFor();
    await page.keyboard.press('ArrowRight');
    await stage.getByRole('heading', { name: 'IDAMAN-TSL', exact: true }).waitFor();
    await page.keyboard.press('ArrowLeft');
    await stage.getByRole('heading', { name: 'RideAssist', exact: true }).waitFor();
    await rail.getByRole('button').nth(5).click();
    await stage.getByRole('heading', { name: 'HijauKu', exact: true }).waitFor();
    await section.getByRole('button', { name: 'Next project', exact: true }).click();
    await stage.getByRole('heading', { name: 'FutsalPro', exact: true }).waitFor();
    await page.evaluate(() => document.activeElement instanceof HTMLElement && document.activeElement.blur());
    await page.keyboard.press('ArrowRight');
    await stage.getByRole('heading', { name: 'FutsalPro', exact: true }).waitFor();
    results.push('Six named projects, direct selection, scoped keyboard navigation, and wraparound');
        for (const controlName of ['Open FutsalPro project details', 'View project']) {
          await rail.getByRole('button').nth(0).click();
          const control = stage.getByRole('button', { name: controlName, exact: true });
          await control.focus();
          const focused = await control.elementHandle();
          await page.keyboard.press('ArrowRight');
          await stage.getByRole('heading', { name: 'RideAssist', exact: true }).waitFor();
          assert.equal(await focused.evaluate(element => document.activeElement === element), true);
          await page.keyboard.press('ArrowRight');
          await stage.getByRole('heading', { name: 'IDAMAN-TSL', exact: true }).waitFor();
          assert.equal(await focused.evaluate(element => document.activeElement === element), true);
        }
        await rail.getByRole('button').nth(0).click();
        results.push('Two consecutive arrow presses retain the same focused DOM control from both preview and View project');

    // Test pointer drag independently of button clicks.
    const preview = stage.getByRole('button', { name: 'Open FutsalPro project details', exact: true });
    await preview.scrollIntoViewIfNeeded();
    const box = await preview.boundingBox();
    await page.mouse.move(box.x + box.width * 0.75, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * 0.25, box.y + box.height / 2, { steps: 8 });
    await page.mouse.up();
    await stage.getByRole('heading', { name: 'RideAssist', exact: true }).waitFor();
    assert.equal(await page.getByRole('dialog').count(), 0);
    results.push('Mouse drag changes project without opening details');

    for (const config of [{ width: 1440, name: 'desktop' }, { width: 1567, name: 'user-1567' }, { width: 900, name: 'tablet' }, { width: 390, name: 'mobile' }, { width: 360, name: 'mobile-360' }]) {
      await page.setViewportSize({ width: config.width, height: config.width < 760 ? 844 : 1000 });
      await rail.getByRole('button').nth(2).click();
      await page.waitForTimeout(650);
      await section.scrollIntoViewIfNeeded();
      await stage.locator('img').evaluate(image => image.complete ? null : new Promise(resolve => { image.addEventListener('load', resolve, { once: true }); image.addEventListener('error', resolve, { once: true }); setTimeout(resolve, 10000); }));
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
      const controls = await section.locator('button').evaluateAll(buttons => buttons.map(button => ({ height: button.getBoundingClientRect().height, width: button.getBoundingClientRect().width })));
      assert.ok(controls.every(button => button.height >= 44 && button.width >= 44));
      if (['desktop', 'user-1567', 'mobile'].includes(config.name)) await section.screenshot({ path: path.join(output, `work-${config.name}.png`), animations: 'disabled', style: 'header[data-floating] { visibility: hidden !important; }' });
      const open = stage.getByRole('button', { name: 'View project', exact: true });
      await open.click();
      const dialog = page.getByRole('dialog', { name: 'IDAMAN-TSL', exact: true });
      await dialog.waitFor();
      await page.waitForTimeout(350);
      assert.equal(await page.evaluate(() => document.documentElement.style.overflow), 'hidden');
      assert.equal(await dialog.getByRole('link', { name: 'View case study', exact: true }).getAttribute('href'), '/projects/idaman-tsl');
      const dialogMeasure = await dialog.evaluate(element => ({ width: element.getBoundingClientRect().width, overflow: element.scrollWidth > element.clientWidth }));
      assert.equal(dialogMeasure.overflow, false);
      if (config.width < 760) assert.equal(dialogMeasure.width, config.width);
      if (['desktop', 'mobile'].includes(config.name)) await page.screenshot({ path: path.join(output, `work-detail-${config.name}.png`), animations: 'disabled' });
      const next = dialog.getByRole('button', { name: 'Next image', exact: true });
      if (await next.isEnabled()) {
        await next.click();
        await page.waitForTimeout(350);
        await dialog.getByRole('button', { name: 'Enlarge current image', exact: true }).click();
        const zoom = page.getByRole('dialog', { name: 'IDAMAN-TSL — enlarged preview', exact: true });
        await zoom.waitFor();
        await page.keyboard.press('Escape');
        await zoom.waitFor({ state: 'detached' });
        await dialog.waitFor();
      }
      for (let i = 0; i < 15; i++) await page.keyboard.press('Tab');
      assert.equal(await dialog.evaluate(element => element.contains(document.activeElement)), true);
      await page.keyboard.press('Escape');
      await dialog.waitFor({ state: 'detached' });
      assert.equal(await open.evaluate(element => document.activeElement === element), true);
      assert.equal(await page.evaluate(() => document.documentElement.style.overflow), '');
      results.push(`${config.width}px: no overflow, 44px controls, detail sizing, case-study link, gallery, zoom-first Escape, focus containment/return, scroll unlock`);
    }

    await page.setViewportSize({ width: 390, height: 844 });
    await rail.getByRole('button').nth(0).click();
    await stage.getByRole('button', { name: 'Open FutsalPro project details', exact: true }).scrollIntoViewIfNeeded();
    const touch = await context.newCDPSession(page);
    await touch.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 1 });
    const touchBox = await stage.getByRole('button', { name: 'Open FutsalPro project details', exact: true }).boundingBox();
    const touchY = touchBox.y + touchBox.height / 2;
    await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: touchBox.x + 270, y: touchY }] });
    for (const x of [230, 190, 150, 110]) await touch.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: touchBox.x + x, y: touchY }] });
    await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await stage.getByRole('heading', { name: 'RideAssist', exact: true }).waitFor();
    assert.equal(await page.getByRole('dialog').count(), 0);
    const verticalBox = await stage.getByRole('button', { name: 'Open RideAssist project details', exact: true }).boundingBox();
    const verticalX = verticalBox.x + 100;
    const verticalY = verticalBox.y + verticalBox.height / 2;
    await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: verticalX, y: verticalY }] });
    for (const distance of [25, 60, 100, 140]) await touch.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: verticalX, y: verticalY - distance }] });
    await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await stage.getByRole('heading', { name: 'RideAssist', exact: true }).waitFor();
    assert.equal(await page.getByRole('dialog').count(), 0);
    await touch.detach();
    results.push('Real touch swipe changes project; vertical gesture neither navigates nor opens modal');
    await rail.getByRole('button').nth(0).click();
    await stage.getByRole('button', { name: 'Open FutsalPro project details', exact: true }).click();
    const first = page.getByRole('dialog', { name: 'FutsalPro', exact: true });
    assert.equal(await first.getByRole('link', { name: /Live demo/ }).getAttribute('href'), 'https://futsalpro.my.id');
    await page.keyboard.press('Escape');
    await first.waitFor({ state: 'detached' });
    await context.setOffline(true);
    await rail.getByRole('button').nth(4).click();
    await stage.getByText('Preview unavailable. Open project details.').waitFor({ timeout: 20000 });
    await context.setOffline(false);
    results.push('Optional live demo preserved; failed image has a usable details fallback');

    await page.emulateMedia({ reducedMotion: 'reduce' });
    await rail.getByRole('button').nth(1).click();
    const motion = await stage.locator('article').evaluate(element => [...element.querySelectorAll('*')].every(child => getComputedStyle(child).animationName === 'none'));
    assert.equal(motion, true);
    results.push('Reduced motion disables slide animations');
    assert.deepEqual(errors, []);
    fs.writeFileSync(path.join(output, 'work-checks.json'), JSON.stringify({ passed: true, results, errors }, null, 2));
    console.log(JSON.stringify({ passed: true, results, errors }, null, 2));
  } catch (error) {
    fs.writeFileSync(path.join(output, 'work-checks.json'), JSON.stringify({ passed: false, results, errors, error: error.stack }, null, 2));
    throw error;
  } finally {
    await browser.close();
    server.kill();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
