import { test, expect } from '@playwright/test';

for (const [width,height] of [[1440,900],[820,1180],[390,844],[320,640],[844,390]]) {
  test(`layout at ${width} × ${height}`, async ({page}) => {
    await page.setViewportSize({width,height});
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    const photo = page.locator('picture img');
    expect(await photo.evaluate((el: HTMLImageElement) => el.currentSrc)).toContain(width/height <= .8 ? 'mobile' : 'desktop');
    await expect(page.locator('.cta')).toBeVisible();
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
    if (width === 390) {
      await page.locator('summary').focus();
      await page.keyboard.press('Enter');
      await expect(page.getByRole('navigation',{name:'Mobile'})).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.locator('summary')).toBeFocused();
    }
  });
}

test('keyboard exploration and gallery', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#vision$/);
  await page.keyboard.press('Tab');
  await expect(page.locator('#part0')).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(page.locator('#text1')).toBeVisible();
  await page.locator('.study label').last().click();
  await expect(page.locator('#part2')).toBeChecked();
  const x = (index: number) => page.locator('figure').nth(index).evaluate(el => el.getBoundingClientRect().left);
  const start = await x(0);
  await page.getByRole('button',{name:'Next photograph'}).click();
  await expect.poll(() => x(1)).toBeCloseTo(start,0);
  await page.locator('.strip').press('ArrowLeft');
  await expect.poll(() => x(0)).toBeCloseTo(start,0);
  await expect(page.getByText('Visit the designer’s portfolio')).toHaveAttribute('href','https://zakaryaerouane-portfolio.vercel.app/');
});

test('opening and scroll choreography', async ({page}) => {
  await page.goto('/');
  const state = () => page.locator('picture').evaluate(el => {
    const css = getComputedStyle(el);
    return [css.clipPath,css.opacity];
  });
  const first = await state();
  await page.waitForTimeout(2300);
  const settled = await state();
  expect(first[0]).not.toBe(settled[0]);
  await page.mouse.wheel(0,480);
  await expect.poll(async () => Number((await state())[1])).toBeLessThan(.9);
  const car = page.locator('.wide img');
  const scale = () => car.evaluate(el => getComputedStyle(el).transform);
  const before = await scale();
  await page.locator('#design').evaluate(el => el.scrollIntoView({behavior:'instant'}));
  await expect.poll(scale).not.toBe(before);
});

test('no script fallback', async ({browser}) => {
  const page = await browser.newPage({javaScriptEnabled:false,viewport:{width:390,height:844}});
  await page.goto('/');
  await page.locator('summary').click();
  await page.getByRole('link',{name:'Aero'}).click();
  await page.locator('label[for=part1]').first().click();
  await expect(page.locator('#text1')).toBeVisible();
  await expect(page.locator('figure')).toHaveCount(3);
  await expect(page.locator('footer')).toBeVisible();
  await page.close();
});

test('technical focus and direct frame selection', async ({page}) => {
  await page.goto('/#aero');
  await page.locator('.study label').nth(1).click();
  const annotation = page.locator('.annotation').nth(1);
  await expect(annotation.locator('path')).toHaveCSS('animation-name','draw');
  await expect(annotation.locator('.focus')).toHaveCSS('opacity','1');
  await expect(page.locator('.focus').first()).toHaveCSS('opacity','0');
  const rear = page.getByRole('button',{name:'Show Rear elevation'});
  await rear.click();
  await expect(rear).toHaveAttribute('aria-current','true');
  await expect(page.locator('figure.current')).toContainText('Rear elevation');
});

test('scroll changes manifesto, photographic mask and emblem highlights', async ({page}) => {
  await page.goto('/');
  const scene = () => page.evaluate(() => {
    const style = (selector: string, pseudo?: string) => getComputedStyle(document.querySelector(selector)!,pseudo);
    return [style('.vision strong').transform, style('.wide').clipPath,
      style('.metal').clipPath, style('.metal','::after').transform];
  });
  const before = await scene();
  for (const [index,id] of ['vision','design','brand','brand'].entries()) {
    await page.locator('#'+id).evaluate(el => el.scrollIntoView({behavior:'instant',block:'center'}));
    await expect.poll(async () => (await scene())[index]).not.toBe(before[index]);
  }
});
