import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { preview } from 'vite'
const paths = [
	...fs.readFileSync('dist/client/sitemap.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)
].map((m) => new URL(m[1]).pathname)
assert.ok(paths.includes('/') && paths.includes('/catalog/'))
for (const path of paths) {
	const html = fs.readFileSync('dist/client' + path + 'index.html', 'utf8')
	assert.match(html, /<h1[ >]/, 'Missing prerendered heading for ' + path)
	assert.match(html, /<link rel="canonical"/)
}
const server = await preview({
	configFile: false,
	build: { outDir: 'dist/client' },
	preview: { host: '127.0.0.1', port: 4381, strictPort: true }
})
const errors: string[] = []
const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
try {
	for (const width of [320, 390, 768, 1024, 1440]) {
		const p = await b.newPage({
			viewport: { width, height: width === 320 ? 640 : 900 },
			reducedMotion: width === 390 ? 'no-preference' : 'reduce'
		})
		p.setDefaultTimeout(5000)
		await p.route('**/*', (route) =>
			route.request().url().startsWith('http://127.0.0.1:4381/') ? route.continue() : route.abort()
		)
		p.on('pageerror', (e) => errors.push(e.message))
		p.on('request', (r) => {
			if (r.method() !== 'GET' || !r.url().startsWith('http://127.0.0.1:4381/'))
				errors.push(r.url())
		})
		p.on('console', (m) => {
			if (m.type() === 'error') errors.push(m.text())
		})
		const go = async (path: string) => {
			await p.goto('http://127.0.0.1:4381' + path)
			await p.evaluate(() => document.fonts.ready)
			await check()
			if (path === '/catalog/') {
				const urls = await p.locator('article img').evaluateAll(async (elements) =>
					Promise.all(
						elements.map(async (el) => {
							const image = el as HTMLImageElement
							image.loading = 'eager'
							await image.decode()
							if (
								!image.complete ||
								image.naturalWidth < 760 ||
								!image.naturalHeight ||
								new URL(image.currentSrc).origin !== location.origin
							)
								throw new Error(image.src)
							return image.currentSrc
						})
					)
				)
				assert.equal(
					new Set(urls).size,
					fs.readdirSync('dist/client/bouquets').filter((name) => name.endsWith('.webp')).length
				)
				console.log(width, urls.length, 'catalogue images decoded')
			}
			const motion = await p
				.locator('.hero h1, .inner > .wrap')
				.first()
				.evaluate((el) => getComputedStyle(el).animationName)
			assert.equal(motion, width === 390 ? 'rise' : 'none', path)
			if (path === '/' || path === '/contacts/') {
				const heading = p.locator('.inquiry h2')
				assert.ok(
					await heading.evaluate(
						(el) =>
							el.scrollWidth <= el.clientWidth &&
							[...el.children].every(
								(span) => span.clientHeight < parseFloat(getComputedStyle(span).lineHeight) * 1.1
							)
					),
					path + ' heading ' + width
				)
			}
			if (path === '/contacts/' && process.env.PREVIEW)
				await p.screenshot({ path: 'test-results/contact' + width + '.png' })
			if (path.startsWith('/catalog/') && path !== '/catalog/')
				assert.ok(
					await p
						.locator('main img')
						.first()
						.evaluate((el) => (el as HTMLImageElement).naturalWidth > 0)
				)
		}
		const check = async () => {
			const n = await p.evaluate(() => document.documentElement.scrollWidth)
			assert.ok(n <= width, p.url() + ' width ' + n + ' > ' + width)
		}
		for (const [i, path] of paths.entries()) {
			await go(path)
			assert.ok(await p.getByText('Демо-магазин', { exact: true }).isVisible())
			assert.equal(await p.locator('h1').count(), 1)
			assert.ok(await p.locator('meta[name=description]').getAttribute('content'))
			assert.equal(await p.getByLabel('Меню').isVisible(), width < 1024)
			if (i === 0 && width === 1440 && process.env.PREVIEW)
				await p.screenshot({ path: 'test-results/lover-flower.png' })
			if (i === 0 && width === 320) {
				await p.getByLabel('Меню').click()
				await p.getByLabel('Закрыть').click()
				await p.getByLabel('Меню').click()
				await p.locator('dialog').getByText('Каталог', { exact: true }).click()
				await p.waitForURL('**/catalog/')
				await p.locator('dialog').waitFor({ state: 'hidden' })
			}
		}
		await go('/404.html')
		await p.getByText('Страница не найдена').last().waitFor()
		await go('/faq/')
		await p.locator('summary').first().click()
		assert.equal(await p.locator('details[open]').count(), 1)
		for (const route of ['/contacts/', '/']) {
			await go(route)
			await p.getByText('Отправить', { exact: true }).click()
			await p.getByRole('alert').first().waitFor()
			await p.locator('[name=name]').fill('Анна')
			await p.locator('[name=phone]').fill('+375290000000')
			await p.locator('[name=message]').fill('Тест')
			await p.getByText('Отправить', { exact: true }).click()
			await p.getByRole('status').waitFor()
		}
		await go('/catalog/')
		await p.getByText('Сухоцветы', { exact: true }).click()
		assert.equal(await p.locator('article').count(), 3)
		await p.locator('select').selectOption('-1')
		const documentStart = await p.evaluate(() => performance.timeOrigin)
		await p.locator('article').first().locator('a').click()
		await p.getByRole('heading', { name: 'Букет «Индиго»' }).waitFor()
		assert.equal(await p.evaluate(() => performance.timeOrigin), documentStart)
		assert.match(await p.title(), /Индиго/)
		assert.ok(
			(await p.locator('link[rel=canonical]').getAttribute('href'))?.endsWith('/catalog/indigo/')
		)
		await p.getByText('В корзину', { exact: true }).click()
		await p.getByText('В корзине · перейти').click()
		await p.getByLabel('Удалить Индиго').click()
		assert.equal(await p.evaluate(() => performance.timeOrigin), documentStart)
		assert.equal(await p.locator('link[rel=canonical]').count(), 0)
		assert.equal(await p.locator('meta[name=robots]').getAttribute('content'), 'noindex')
		await p.getByText('Корзина пока пуста').waitFor()
		await go('/catalog/?search')
		await p.locator('input[type=search]').fill('Облако')
		assert.equal(await p.locator('article').count(), 1)
		await p.getByText('В корзину', { exact: true }).click()
		await p.getByText('В корзине · перейти').click()
		await p.getByLabel('Увеличить Облако').waitFor()
		await p.reload()
		await p.getByLabel('Увеличить Облако').click()
		await p.getByText('170 BYN').first().waitFor()
		await p.getByLabel('Уменьшить Облако').click()
		await p.getByText('95 BYN').waitFor()
		await check()
		await p.getByText('Оформить заказ').click()
		const submit = p.getByText('Подтвердить заказ')
		await submit.click()
		await p.locator('[role=alert]').first().waitFor()
		await check()
		await p.locator('[name=name]').fill('Анна')
		await p.locator('[name=phone]').fill('+375290000000')
		await p.locator('[name=day]').fill((await p.locator('[name=day]').getAttribute('min')) ?? '')
		await p.locator('[name=gift]').check()
		await p.locator('[name=recipient]').fill('Ольга')
		await p.locator('[name=recipientPhone]').fill('+375290000001')
		await check()
		if (width === 320) await p.locator('[name=method]').selectOption('pickup')
		else await p.locator('[name=address]').fill('Тестовая 12')
		await check()
		await submit.click()
		await p.getByText(/Заказ №/).waitFor()
		await p.getByText('Итого ' + (width === 320 ? 85 : 95) + ' BYN').waitFor()
		await check()
		await go('/cart/')
		await p.getByText('Корзина пока пуста').waitFor()
		console.log('passed', width)
	}
	assert.deepEqual(errors, [])
} finally {
	await b.close()
	await server.close()
}
