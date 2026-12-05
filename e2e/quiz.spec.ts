import { writeFile, unlink } from 'node:fs/promises'
import { expect, test, type Page } from '@playwright/test'

const historyBank = 'history-question-bank.json'
const firstStem = '中国近代史的起点是'

async function search(page: Page, term: string) {
  await page.locator('.search-trigger').click()
  await page.getByRole('textbox', { name: '搜索题目' }).fill(term)
}

async function correctHistoryAnswer(page: Page) {
  await page.getByRole('radio', { name: /鸦片战争/ }).click()
  await page.getByRole('button', { name: '提交答案' }).click()
  await expect(page.getByRole('button', { name: /下一题|完成/ })).toBeVisible()
}

async function controlled(page: Page) {
  await expect
    .poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller)))
    .toBe(true)
}

test('习题集的两组复习各自提供第44–50课范围按钮', async ({ page }) => {
  await page.goto('#/home?category=japanese3-workbook')
  await expect(page.getByRole('heading', { name: '按范围练习' })).toHaveCount(0)
  const review43 = page.locator('.group-card').filter({ hasText: '复习（43～50课）' })
  const review26 = page.locator('.group-card').filter({ hasText: '复习（26～50课）' })
  await expect(review43.getByRole('button', { name: '刷第44–50课范围（45题）' })).toBeVisible()
  await review26.getByRole('button', { name: '刷第44–50课范围（19题）' }).click()
  await expect(page).toHaveURL(/group=review-26/)
  await expect(page).toHaveURL(/scope=grammar-44-50/)
  await expect(page.getByRole('progressbar')).toHaveAccessibleName(/共 19 题/)
  await expect(page.locator('.q-stem')).toContainText('変なにおい')
})

test('学习通作业的復習L和総復習各自提供范围按钮并保留改编单选', async ({ page }) => {
  await page.goto('#/home?category=japanese3-homework')
  await expect(page.getByRole('heading', { name: '按范围练习' })).toHaveCount(0)
  const reviewL = page.locator('.group-card').filter({ hasText: '復習L' })
  const final = page.locator('.group-card').filter({ hasText: '総復習' })
  await expect(final.getByRole('button', { name: '刷第44–50课范围（15题）' })).toBeVisible()
  await reviewL.getByRole('button', { name: '刷第44–50课范围（27题）' }).click()
  await expect(page).toHaveURL(/group=review-l/)
  await expect(page).toHaveURL(/scope=grammar-44-50/)
  await expect(page.getByRole('progressbar')).toHaveAccessibleName(/共 27 题/)
  await expect(page.locator('.q-stem')).toContainText('変な におい')
  await page.getByRole('radio', { name: /① が.*② が/ }).click()
  await page.getByRole('button', { name: '提交答案' }).click()
  await expect(page.locator('.result-badge')).toHaveText('正确')
})

test('全库搜索按需加载索引和题库，首页与仪表盘统计一致', async ({ page }) => {
  const requests: string[] = []
  page.on('request', (request) => requests.push(new URL(request.url()).pathname))
  await page.goto('./')
  await search(page, firstStem)
  const result = page.getByRole('button', { name: new RegExp(firstStem) }).first()
  await expect(result).toBeVisible()
  expect(requests.some((url) => url.endsWith('-question-bank.json'))).toBe(false)
  expect(requests.some((url) => url.endsWith('question-explanations.json'))).toBe(false)
  await page
    .getByRole('textbox', { name: '搜索题目' })
    .fill('鸦片战争的直接导火索，但并未改变中国社会性质')
  await expect(page.getByText('未找到相关题目')).toBeVisible()
  await page.getByRole('checkbox', { name: '同时搜索解析' }).check()
  await expect(result).toBeVisible()
  expect(requests.some((url) => url.endsWith('question-explanations.json'))).toBe(true)
  await page.keyboard.press('Escape')
  await expect(page.locator('.search-trigger')).toBeFocused()
  await search(page, firstStem)
  await result.focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('.q-stem')).toContainText(firstStem)
  expect(
    requests
      .filter((url) => url.endsWith('-question-bank.json'))
      .map((url) => url.split('/').pop()),
  ).toEqual([historyBank])
  await correctHistoryAnswer(page)
  await page.getByRole('button', { name: '完成', exact: true }).click()
  await page.getByRole('link', { name: '首页', exact: true }).click()
  const card = page.locator('.subject-card').filter({ hasText: '中国近现代史' }).first()
  await expect(card).toContainText('已做 1 题 · 正确率 100%')
  await card.focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('.summary-item').filter({ hasText: '总进度' })).toContainText(
    '已做 1 题',
  )
  await expect(page.locator('.stat-card').filter({ hasText: '总正确率' })).toContainText('100%')
})

test('同科和跨科搜索单题不会覆盖整套进度', async ({ page }) => {
  await page.goto('#/quiz?category=history&group=t0')
  await expect(page.locator('.q-stem')).toContainText(firstStem)
  await correctHistoryAnswer(page)
  await page.getByRole('button', { name: '下一题', exact: true }).click()
  const secondStem = await page.locator('.q-stem').textContent()
  await search(page, firstStem)
  await page
    .getByRole('button', { name: new RegExp(firstStem) })
    .first()
    .click()
  await page.getByRole('button', { name: '确认离开' }).click()
  await expect(page.locator('.q-stem')).toContainText(firstStem)
  await correctHistoryAnswer(page)
  await page.getByRole('button', { name: '完成', exact: true }).click()
  await search(page, '美籍经济学家熊彼特在1912年')
  const cross = page.locator('.search-result-item').filter({ hasText: 'creativity-' }).first()
  await cross.click()
  await expect(page).toHaveURL(/category=creativity/)
  await expect(page.locator('.question-card')).toBeVisible()
  const firstOption = page.locator('.opt-btn').first()
  await firstOption.click()
  await page.getByRole('button', { name: '提交答案' }).click()
  await page.getByRole('button', { name: '完成', exact: true }).click()
  await page.getByRole('link', { name: '首页', exact: true }).click()
  const resume = page.getByRole('link', { name: '继续上次' })
  await expect(page.locator('.resume-detail')).toContainText('第 2/')
  await resume.click()
  await expect(page.locator('.q-stem')).toHaveText(secondStem!)
})

test('断网硬刷新后恢复已访问课程，未缓存课程给出返回入口', async ({ page, context }) => {
  await page.goto('./')
  await controlled(page)
  await page.goto('#/quiz?category=history&group=t0')
  await expect(page.locator('.q-stem')).toContainText(firstStem)
  await correctHistoryAnswer(page)
  await page.getByRole('button', { name: '下一题', exact: true }).click()
  const secondStem = await page.locator('.q-stem').textContent()
  await page.getByRole('link', { name: '首页', exact: true }).click()
  await page.getByRole('button', { name: '确认离开' }).click()
  await expect(page.getByRole('link', { name: '继续上次' })).toBeVisible()
  await context.setOffline(true)
  await page.reload()
  await expect(page.getByRole('heading', { name: '期末复习题库' })).toBeVisible()
  await page.getByRole('link', { name: '继续上次' }).click()
  await expect(page.locator('.q-stem')).toHaveText(secondStem!)
  await page.getByRole('link', { name: '首页', exact: true }).click()
  await page.getByRole('button', { name: '确认离开' }).click()
  await expect(page.getByRole('heading', { name: '期末复习题库' })).toBeVisible()
  await search(page, firstStem)
  await expect(page.getByText('索引暂不可用，仅搜索已缓存内容')).toBeVisible()
  await expect(page.getByRole('button', { name: new RegExp(firstStem) }).first()).toBeVisible()
  await page.keyboard.press('Escape')
  await page.locator('a.subject-card[href="#/home?category=party"]').click()
  await expect(page.getByText(/该题库尚未缓存/)).toBeVisible()
  await expect(page.getByRole('link', { name: '返回课程列表' })).toBeVisible()
})

test('新版等待用户确认，接管后保留旧题库和续刷进度', async ({ page, context }) => {
  const legacy = 'sw-legacy-test.js'
  const legacyPath = 'dist/' + legacy
  await writeFile(
    legacyPath,
    `
    self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()))
  `,
  )
  try {
    await page.goto('favicon.svg')
    await page.evaluate(
      async ({ bank, legacy }) => {
        const cache = await caches.open('quiz-cache-legacy')
        await cache.add(new URL(bank, location.href).href)
        await caches.open('other-app-cache')
        await navigator.serviceWorker.register(new URL(legacy, location.href))
      },
      { bank: historyBank, legacy },
    )
    await controlled(page)
    await page.goto('#/quiz?category=history&group=t0')
    await expect(page.locator('.q-stem')).toContainText(firstStem)
    await correctHistoryAnswer(page)
    await page.getByRole('button', { name: '下一题', exact: true }).click()
    const secondStem = await page.locator('.q-stem').textContent()
    const update = page.getByRole('button', { name: '立即生效' })
    await expect(update).toBeVisible()
    expect(await page.evaluate(() => navigator.serviceWorker.controller?.scriptURL)).toContain(
      legacy,
    )
    page.on('dialog', (dialog) => dialog.accept())
    await update.click()
    await expect
      .poll(() => page.evaluate(() => navigator.serviceWorker.controller?.scriptURL))
      .toMatch(/\/sw\.js$/)
    await expect(page.locator('.q-stem')).toHaveText(secondStem!)
    expect(await page.evaluate(() => caches.keys())).toContain('other-app-cache')
    await context.setOffline(true)
    await page.reload()
    await expect(page.locator('.q-stem')).toHaveText(secondStem!)
  } finally {
    await unlink(legacyPath)
  }
})

test('手机首屏可以直接进入课程，窄屏首页无横向溢出', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 })
  await page.goto('./')
  await expect(page.getByRole('heading', { name: '课程列表' })).toBeInViewport({ ratio: 1 })
  // 第一行是「公共基础通识」的第一门课；只有一份题库的课程点卡片直达题库
  const course = page.locator('.subject-card').first()
  await expect(course).toContainText('军事理论')
  await expect(course).toBeInViewport({ ratio: 1 })
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  await course.focus()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#\/home\?category=military$/)
})

test('窄屏课程先显示题单，且可直接开始指定题单', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 812 })
  await page.goto('#/home?category=history')
  const card = page.locator('.group-card').filter({ hasText: '核心必刷' })
  await expect(card).toBeInViewport()
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  await card.getByRole('button', { name: '顺序', exact: true }).click()
  await expect(page.locator('.q-stem')).toContainText(firstStem)
})

test('答题后先显示反馈，展开时解析位于下一题之前', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('#/quiz?category=history&group=t0')
  await expect(page.locator('.quiz-info')).toContainText('顺序练习')
  await page.getByRole('radio').last().click()
  await page.getByRole('button', { name: '提交答案' }).click()
  const next = page.getByRole('button', { name: '下一题', exact: true })
  const result = page.locator('.q-result')
  await expect(result).toContainText('错误')
  await expect(result).toContainText('鸦片战争')
  await page.getByRole('button', { name: '查看解析' }).click()
  const explanation = page.locator('#explanation-panel')
  await expect(explanation).toBeVisible()
  await expect
    .poll(async () => {
      const panel = await explanation.boundingBox()
      const button = await next.boundingBox()
      return Boolean(panel && button && panel.y + panel.height <= button.y)
    })
    .toBe(true)
  await next.click()
  await expect(page.locator('.q-stem')).not.toHaveText(firstStem)
})

test('首页按培养阶段分区，侧栏课程树与课程清单是同一套结构', async ({ page }) => {
  await page.goto('./')
  await expect(page.getByRole('heading', { name: '课程列表' })).toBeVisible()

  // 四个培养阶段依次成段，每段标明课程数
  const stages = page.locator('.stage-title')
  await expect(stages).toHaveCount(4)
  await expect(stages.nth(0)).toContainText('公共基础通识')
  await expect(stages.nth(1)).toContainText('大一基础必修')
  await expect(stages.nth(2)).toContainText('大二基础必修')
  await expect(stages.nth(3)).toContainText('大三基础必修')
  await expect(page.locator('#stage-junior .subject-card')).toHaveCount(1)

  // 阶段跳转：点一下滚到对应分区（标题停在吸顶导航栏下方）
  await page.locator('.stage-jump-btn', { hasText: '大三基础必修' }).click()
  const stageTop = () =>
    page.evaluate(() => document.getElementById('stage-junior')!.getBoundingClientRect().top)
  await expect.poll(async () => Math.round(await stageTop())).toBeLessThan(120)
  await expect.poll(async () => Math.round(await stageTop())).toBeGreaterThanOrEqual(44)

  // 侧栏：阶段 → 课程 → 题库 / 笔记，微积分2 下面挂着过程考两套卷和核心笔记。
  // 当前题库所在的分支会被自动展开，所以先看展开状态再决定点不点
  await page.locator('.nav-drawer-btn').click()
  const drawer = page.locator('.drawer-panel')
  const expand = async (text: string) => {
    const row = drawer.locator('.tree-group', { hasText: text })
    if ((await row.getAttribute('aria-expanded')) !== 'true') await row.click()
  }
  await expand('大一基础必修')
  await expand('微积分2')
  const calculus = drawer.locator('.tree-group', { hasText: '微积分2' }).locator('..')
  await expect(calculus.locator('.tree-leaf')).toHaveText([
    '春季过程考 · 卷一',
    '春季过程考 · 卷二',
    /核心笔记/,
  ])
  await page.locator('.drawer-close').click()

  // 从列表靠下的位置点进课程，新页面从顶部开始（不停在上一个页面的滚动位置）
  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0)
  await page.locator('.subject-card', { hasText: '人工智能基础' }).click()
  await expect(page).toHaveURL(/#\/home\?category=ai-basics$/)
  await expect(page.locator('.home-header')).toBeInViewport()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
})
