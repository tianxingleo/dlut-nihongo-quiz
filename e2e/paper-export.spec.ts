import { readFile } from 'node:fs/promises'
import { expect, test } from '@playwright/test'

test('从试卷列表导出，可切换版式、留白与参考内容', async ({ page }) => {
  await page.goto('#/math?group=midterm')
  await page.getByRole('button', { name: '导出试卷：2018年期中 A卷' }).click()

  const dialog = page.getByRole('dialog', { name: '导出试卷' })
  const preview = dialog.frameLocator('iframe')
  await expect(preview.getByRole('heading', { name: '2018年期中 A卷' })).toBeVisible()
  await expect(preview.locator('.katex').first()).toBeVisible()
  const writingSpace = preview.locator('.question').first().locator('.writing-space')
  await expect(writingSpace).toHaveAttribute('style', 'height: 24mm')
  await expect(writingSpace).toHaveCSS('border-bottom-width', '0px')
  await expect(preview.locator('.reference')).toHaveCount(0)

  await dialog.getByLabel('PDF 版式').selectOption('study')
  await dialog.getByLabel('每题草稿留白').selectOption('0')
  await expect(writingSpace).toHaveCount(0)
  await dialog.getByLabel('每题草稿留白').selectOption('8')
  await dialog.getByLabel('导出解析').check()
  await expect(preview.locator('body')).toHaveClass('study')
  await expect(writingSpace).toHaveAttribute('style', 'height: 8mm')
  await expect(preview.getByRole('heading', { name: '解析', exact: true }).first()).toBeVisible()
  await expect(preview.getByRole('heading', { name: '参考答案', exact: true })).toHaveCount(0)
  await expect(preview.locator('.appendix')).toHaveCount(1)

  await dialog.getByLabel('导出答案').check()
  await dialog.getByLabel('答案与解析位置').selectOption('inline')
  await expect(preview.locator('.question .reference').first()).toBeVisible()
  await expect(preview.locator('.appendix')).toHaveCount(0)

  const downloadPromise = page.waitForEvent('download')
  await dialog.getByRole('button', { name: '下载 Markdown' }).click()
  const download = await downloadPromise
  const markdown = await readFile(await download.path(), 'utf8')
  expect(markdown).toContain('# 2018年期中 A卷')
  expect(markdown).toContain('style="height: 8mm"></div>')
  expect(markdown).not.toContain('\\_'.repeat(36))
  expect(markdown).toMatch(/## 第 1 题[\s\S]+\*\*参考答案\*\*[\s\S]+\*\*解析\*\*[\s\S]+## 第 2 题/)
  expect(markdown).toMatch(/\$[^$]+\$/)
  await expect(page).toHaveURL(/#\/math\?group=midterm/)
})

test('在题单中只导出对应题组', async ({ page }) => {
  await page.goto('#/home?category=calculus1-1')
  const group = page.locator('.group-card').filter({ hasText: '2010年期中' })
  const count = (await group.locator('.gc-count').innerText()).trim()
  await group.getByRole('button', { name: '导出试卷' }).click()
  const dialog = page.getByRole('dialog', { name: '导出试卷' })
  await expect(dialog).toContainText('2010年期中 · ' + count)
  await dialog.getByRole('button', { name: '关闭' }).click()
  await expect(dialog).toHaveCount(0)
  await expect(group.getByRole('button', { name: '导出试卷' })).toBeFocused()
})
