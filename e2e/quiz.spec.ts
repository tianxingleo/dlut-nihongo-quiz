import { writeFile, unlink } from 'node:fs/promises'
import { expect, test, type Locator, type Page } from '@playwright/test'

const historyBank = 'history-question-bank.json'
const firstStem = '中国近代史的起点是'

/** 首页目录里的分组选项（年级 / 类别 / 方向）：可访问名称是「名称 + 这一层有几门课」 */
const option = (page: Page, name: string) =>
  page.getByRole('link', { name: new RegExp(`^${name}`) })

/**
 * 在元素当前的位置上直接触发点击。Playwright 的 click() 会先把元素滚进视口，
 * 那样就测不到「页面已经滚动时换了一层」的回顶。
 */
const clickInPlace = (locator: Locator) => locator.evaluate((el) => (el as HTMLElement).click())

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
  await page.goto('./home?category=japanese3-workbook')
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
  await page.goto('./home?category=japanese3-homework')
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
  expect(requests.some((url) => url.endsWith('.explanations.json'))).toBe(false)
  await page
    .getByRole('textbox', { name: '搜索题目' })
    .fill('鸦片战争的直接导火索，但并未改变中国社会性质')
  await expect(page.getByText('未找到相关题目')).toBeVisible()
  await page.getByRole('checkbox', { name: '同时搜索解析' }).check()
  await expect(result).toBeVisible()
  expect(requests.some((url) => url.endsWith('.explanations.json'))).toBe(true)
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
  await page.getByRole('link', { name: '课程广场', exact: true }).first().click()
  await option(page, '大一').click()
  await option(page, '思政课').click()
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
  await page.goto('./quiz?category=history&group=t0')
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
  await page.getByRole('link', { name: '课程广场', exact: true }).first().click()
  const resume = page.getByRole('link', { name: '继续上次' })
  await expect(page.locator('.resume-detail')).toContainText('第 2/')
  await resume.click()
  await expect(page.locator('.q-stem')).toHaveText(secondStem!)
})

test('断网硬刷新后恢复已访问课程，未缓存课程给出返回入口', async ({ page, context }) => {
  await page.goto('./')
  await controlled(page)
  await page.goto('./quiz?category=history&group=t0')
  await expect(page.locator('.q-stem')).toContainText(firstStem)
  await correctHistoryAnswer(page)
  await page.getByRole('button', { name: '下一题', exact: true }).click()
  const secondStem = await page.locator('.q-stem').textContent()
  await page.getByRole('link', { name: '课程广场', exact: true }).first().click()
  await page.getByRole('button', { name: '确认离开' }).click()
  await expect(page.getByRole('link', { name: '继续上次' })).toBeVisible()
  await context.setOffline(true)
  await page.reload()
  await expect(page.getByRole('heading', { name: '期末复习题库' })).toBeVisible()
  await page.getByRole('link', { name: '继续上次' }).click()
  await expect(page.locator('.q-stem')).toHaveText(secondStem!)
  await page.getByRole('link', { name: '课程广场', exact: true }).first().click()
  await page.getByRole('button', { name: '确认离开' }).click()
  await expect(page.getByRole('heading', { name: '期末复习题库' })).toBeVisible()
  await search(page, firstStem)
  await expect(page.getByText('索引暂不可用，仅搜索已缓存内容')).toBeVisible()
  await expect(page.getByRole('button', { name: new RegExp(firstStem) }).first()).toBeVisible()
  await page.keyboard.press('Escape')
  await option(page, '选修与通识课').click()
  await page.locator('a.subject-card[href$="/home?category=party"]').click()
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
    await page.goto('./quiz?category=history&group=t0')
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
  await expect(page.getByRole('heading', { name: '选择年级或通识课程' })).toBeInViewport({
    ratio: 1,
  })
  const grade = option(page, '大一')
  await expect(grade).toBeInViewport({ ratio: 1 })
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  await grade.focus()
  await page.keyboard.press('Enter')
  await option(page, '思政课').click()
  await page.locator('.subject-card').filter({ hasText: '军事理论' }).click()
  await expect(page).toHaveURL(/\/home\?category=military$/)
})

test('窄屏课程先显示题单，且可直接开始指定题单', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 812 })
  await page.goto('./home?category=history')
  const card = page.locator('.group-card').filter({ hasText: '核心必刷' })
  await expect(card).toBeInViewport()
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  await card.getByRole('button', { name: '顺序', exact: true }).click()
  await expect(page.locator('.q-stem')).toContainText(firstStem)
})

test('答题后先显示反馈，展开时解析位于下一题之前', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('./quiz?category=history&group=t0')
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
  // 解析在文档顺序上位于下一题之前（窄屏下按钮吸底，几何上可能重叠，只认文档顺序）
  await expect
    .poll(() =>
      page.evaluate(() => {
        const panel = document.querySelector('#explanation-panel')
        const btn = [...document.querySelectorAll('button')].find(
          (b) => b.textContent?.trim() === '下一题',
        )
        if (!panel || !btn) return false
        return Boolean(panel.compareDocumentPosition(btn) & Node.DOCUMENT_POSITION_FOLLOWING)
      }),
    )
    .toBe(true)
  await next.click()
  await expect(page.locator('.q-stem')).not.toHaveText(firstStem)
})

test('首页目录最多两层，侧栏均可导航', async ({ page }) => {
  await page.goto('./')
  // 一级目录：年级在前、通识在后，每一项都带着这一层下有几门课
  const options = page.locator('.dir-option')
  await expect(options).toHaveText([
    /大一.*22 门课程/,
    /大二.*23 门课程/,
    /大三.*8 门课程/,
    /选修与通识课.*24 门课程/,
  ])
  await option(page, '大一').click()
  await expect(options).toHaveText([
    /专业课.*2 门课程/,
    /基础课.*13 门课程/,
    /语言课.*5 门课程/,
    /思政课.*2 门课程/,
  ])
  // 人工智能基础在云盘 03 大三下：大三 → 专业课直接是课程（方向只做角标）
  await page.getByRole('link', { name: '返回上一级' }).click()
  await option(page, '大三').click()
  await expect(options).toHaveText([/专业课.*7 门课程/, /思政课.*1 门课程/])
  await option(page, '专业课').click()
  await expect(page.getByRole('heading', { name: '大三 · 专业课', exact: true })).toBeVisible()
  await expect(options).toHaveCount(0)
  const firstCourse = page.locator('.course-row').first()
  await expect(firstCourse).toContainText('人工智能基础')
  await expect(firstCourse.locator('.sc-tag').first()).toHaveText('软件')

  // 侧栏：年级 → 课程类别 → 课程 → 题库 / 笔记，微积分2 下面挂着过程考两套卷、
  // 历年期中/期末/习题/慕课和核心笔记。
  // 当前题库所在的分支会被自动展开，所以先看展开状态再决定点不点
  await page.locator('.nav-drawer-btn').click()
  const drawer = page.locator('.drawer-panel')
  const expand = async (text: string) => {
    const row = drawer.locator('.tree-group').filter({ hasText: text }).first()
    if ((await row.getAttribute('aria-expanded')) !== 'true') await row.click()
  }
  await expand('大一')
  await expand('基础课')
  await expand('微积分2')
  const calculus = drawer.locator('.tree-group').filter({ hasText: '微积分2' }).locator('..')
  await expect(calculus.locator('.tree-leaf')).toHaveText([
    '春季过程考 · 卷一',
    '春季过程考 · 卷二',
    '历年期中',
    '历年期末',
    '习题课精选',
    '慕课单元测验',
    /核心笔记/,
  ])
  await page.locator('.drawer-close').click()

  // 主动滚动，验证进入课程页后回到顶部。
  await page.evaluate(() => window.scrollBy({ top: 300, behavior: 'instant' }))
  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0)
  await page.locator('.subject-card', { hasText: '人工智能基础' }).click()
  await expect(page).toHaveURL(/\/home\?category=ai-basics$/)
  await expect(page.locator('.home-header')).toBeInViewport()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
})

test('首页目录与侧栏课程树是同一套结构', async ({ page }) => {
  // 首页某一层的分组选项
  const homeLevel = async (dir: string, title: string) => {
    await page.goto(dir ? `./?dir=${dir}` : './')
    await expect(page.locator('.subjects h2')).toHaveText(title)
    return page.locator('.dir-option .sc-title').allTextContents()
  }
  const homeTop = await homeLevel('', '选择年级或通识课程')
  const homeFreshman = await homeLevel('freshman', '大一')
  const homeJunior = await homeLevel('junior', '大三')
  // 目录最多两层：类别下直接是课程，不再有软件 / 硬件第三层
  await page.goto('./?dir=freshman/major')
  await expect(page.locator('.subjects h2')).toHaveText('大一 · 专业课')
  await expect(page.locator('.dir-option')).toHaveCount(0)
  const homeMajor = await page.locator('.course-row .sc-title-text').allTextContents()

  // 侧栏里同一层：沿路径走到某个分组（每层先展开再往下），读它下面一层的节点（分组或课程）
  await page.locator('.nav-drawer-btn').click()
  const topNodes = page.locator('.drawer-panel .drawer-section > .tree-nav > .tree-node')
  const sidebarLevel = async (path: string[]) => {
    let node = topNodes
    for (const group of path) {
      node = node.filter({ hasText: group }).first()
      const row = node.locator(':scope > .tree-row')
      if ((await row.getAttribute('aria-expanded')) !== 'true') await row.click()
      // 下级树经折叠过渡的包裹层挂载，直挂与包裹两种结构都认
      node = node.locator(':scope > .tree-nav > .tree-node, :scope > div > .tree-nav > .tree-node')
    }
    return node.locator(':scope > .tree-row .tree-label').allTextContents()
  }
  expect(await sidebarLevel([])).toEqual(homeTop)
  expect(await sidebarLevel(['大一'])).toEqual(homeFreshman)
  expect(await sidebarLevel(['大一', '专业课'])).toEqual(homeMajor)
  expect(await sidebarLevel(['大三'])).toEqual(homeJunior)
})

test('首页目录每换一层都回到顶部，走不通的路径退到最近的一层', async ({ page }) => {
  await page.goto('./?dir=sophomore')
  await expect(page.getByRole('heading', { name: '大二', exact: true })).toBeVisible()
  // 滚到页面底部（统计条那一带）再点下一层：换了一屏内容，要从顶部开始看
  const scrollY = () => page.evaluate(() => window.scrollY)
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
  expect(await scrollY()).toBeGreaterThan(0)
  await clickInPlace(option(page, '专业课'))
  const major = page.getByRole('heading', { name: '大二 · 专业课', exact: true })
  await expect(major).toBeVisible()
  await expect.poll(scrollY).toBe(0)
  await expect(major).toBeInViewport()
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
  await clickInPlace(page.getByRole('link', { name: '返回上一级' }))
  const sophomore = page.getByRole('heading', { name: '大二', exact: true })
  await expect(sophomore).toBeVisible()
  await expect.poll(scrollY).toBe(0)
  await expect(sophomore).toBeInViewport()

  // 手改的地址：类别下面没有「软件」这一层，就退到类别；一层都不对就回首页
  await page.goto('./?dir=sophomore/basic/software')
  await expect(page.getByRole('heading', { name: '大二 · 基础课', exact: true })).toBeVisible()
  await expect(page).toHaveURL(/\/\?dir=sophomore\/basic$/)
  await page.goto('./?dir=nope/more')
  await expect(page.getByRole('heading', { name: '选择年级或通识课程' })).toBeVisible()
  await expect(page).toHaveURL(/\/dlut-nihongo-quiz\/$/)
})
