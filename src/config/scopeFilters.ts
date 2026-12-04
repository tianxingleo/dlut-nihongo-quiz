/**
 * 题库的**范围筛选**配置。
 *
 * 有些试卷横跨多个学期（比如综合日语3的期末卷里混着期中范围的题），
 * 这里给它们各划一个「期末范围」子集，收录规则：
 * 语法/助词题看答案考查的语法点——第44–50课新语法，
 * 或题面是第44–50课作业、习题集、课堂测试的原句、同型句；
 * 单词题看 headword 是否出自第44–50课单词表。
 *
 * 题库页从这里读取范围配置，刷题页按 URL 中的分组与范围参数取交集。
 * 改动清单后跑 `npx vitest run src/config/scopeFilters.test.ts`，
 * 测试会逐条核对题号在对应题库里真实存在。
 */

import type { Category } from '../types/question'

export interface ScopeFilter {
  /** 范围标识，同时就是刷题页 URL 的 scope 参数 */
  key: string
  /** 范围名称，显示在按钮和刷题页标题上 */
  label: string
  /** 范围说明，显示在按钮旁边 */
  desc: string
  /** 范围内的题目 id（原卷题号顺序） */
  questionIds: string[]
  /** 只在原题分组提供范围入口 */
  groupOnly?: boolean
}

const JP_3_2022_FINAL: ScopeFilter = {
  key: 'final-44-50',
  label: '44–50课',
  desc: '考察期末范围的题目：语法看答案考点，单词看出自哪一课单词表',
  questionIds: [
    // 一、汉字读音（5题）：濡れ=44课，渡し=46课，厳しい/実験/化粧=47课
    'jp-3-2022-q017',
    'jp-3-2022-q021',
    'jp-3-2022-q022',
    'jp-3-2022-q023',
    'jp-3-2022-q024',
    // 四、助词（6题）：心配させる=使役48课；あと～で=46课作业同型；
    // 電車の中に忘れる=46课作业同型；ご招待=50课作业原句；
    // 交差点に集まる=47课作业同型；勤めております=48课
    'jp-3-2022-q046',
    'jp-3-2022-q047',
    'jp-3-2022-q048',
    'jp-3-2022-q049',
    'jp-3-2022-q050',
    'jp-3-2022-q053',
    // 五、语法选择（11题）
    'jp-3-2022-q057', // ございます=尊敬49课
    'jp-3-2022-q060', // いたしましょうか=谦让50课电话场景
    'jp-3-2022-q061', // 聞かせて=使役48课
    'jp-3-2022-q066', // にしましょう=44课
    'jp-3-2022-q070', // なさそう=様態そうだ（復習K同型）
    'jp-3-2022-q073', // そうにない=同上
    'jp-3-2022-q074', // やらせていただけないか=48课
    'jp-3-2022-q076', // ようです=推测47课
    'jp-3-2022-q078', // ご案内いたします=50课
    'jp-3-2022-q079', // のに=逆接45课
    'jp-3-2022-q080', // ご存じ=49课
    // 七、完形（1题）：お呼びして=お～する50课
    'jp-3-2022-q086',
    // 未收：读音题中37–43课及课外词；51/52/54/55题助词；
    // 56/58/59/62/63/64/65/67/68/69/71/75/77题语法（ように·授受·
    // 使役受身·ことになる·てほしい·条件句·ないで等超范围点）；72题比況ような
  ],
}

const JP_3_2024_FINAL: ScopeFilter = {
  key: 'final-44-50',
  label: '44–50课',
  desc: '考察期末范围的题目：语法看答案考点，单词看出自哪一课单词表',
  questionIds: [
    // 语法选择（4题）：だそうです=传闻47课；よさそう=総復習同型；
    // やらせて=使役48课；案内していただきました=復習K同型。
    // 未收：5题使役受身、6题なくて、9题てほしい、10题ことにしました、
    // 12题（题库内选项与答案错位）、13题ことになる、15题ために（非復習原句）
    'jp-3-2024-q007',
    'jp-3-2024-q008',
    'jp-3-2024-q011',
    'jp-3-2024-q014',
    // 一、汉字书写（3题）：受賞49课、応援50课、乾か44课
    'jp-3-2024-q022',
    'jp-3-2024-q023',
    'jp-3-2024-q027',
    // 二、读音（5题）：開発49课、化粧47课、営業48课、相手47课、優勝45课。
    // 未收：42题考断る（归属待定）、44题考実現；45题叶う、57题賛成不在题库
    'jp-3-2024-q049',
    'jp-3-2024-q050',
    'jp-3-2024-q051',
    'jp-3-2024-q058',
    'jp-3-2024-q060',
    // 三、语法选择（14题）：出られるように/なるために=復習K原句；
    // ので=45课；用途のに/そうです=復習K同型；半分にする=44课；
    // 帰らせていただけないか=48课；ところ/はず=46课；
    // 送らせる=48课復習L原句；存じております=50课復習L原句；
    // お持ちします=50课総復習原句。未收73题（考方式ように）
    'jp-3-2024-q062',
    'jp-3-2024-q063',
    'jp-3-2024-q064',
    'jp-3-2024-q065',
    'jp-3-2024-q066',
    'jp-3-2024-q067',
    'jp-3-2024-q068',
    'jp-3-2024-q069',
    'jp-3-2024-q070',
    'jp-3-2024-q071',
    'jp-3-2024-q072',
    'jp-3-2024-q074',
    'jp-3-2024-q075',
    'jp-3-2024-q076',
    // 四、词汇（1题）：迷惑50课
    'jp-3-2024-q079',
    // 五、助词（3题）：においがする/燃えている=47课復習L原句；
    // 通わせる=使役48课復習L原句；勤めております=48课
    'jp-3-2024-q082',
    'jp-3-2024-q083',
    'jp-3-2024-q084',
  ],
}

const numbers = (count: number) => Array.from({ length: count }, (_, i) => i + 1)
const section = (prefix: string, count: number) => numbers(count).map((i) => `${prefix}-${i}`)

const workbookLessonIds = [
  ...section('lesson-44-1', 9),
  ...section('lesson-44-3', 8),
  ...['a', 'b', 'c', 'd', 'e', 'g'].map((letter) => `lesson-44-5-${letter}`),
  ...section('lesson-45-1', 8),
  ...section('lesson-45-4', 5),
  ...[4, 6, 7, 8, 6].flatMap((count, i) => section(`lesson-46-${i + 1}`, count)),
  'lesson-47-1-1',
  'lesson-47-1-2',
  ...[8, 4, 7, 3, 5].flatMap((count, i) => section(`lesson-47-${i + 2}`, count)),
  ...section('lesson-48-1', 11),
  ...section('lesson-48-2', 7),
  ...section('lesson-48-4', 3),
  ...section('lesson-48-5', 5),
  'lesson-48-6-1',
  'lesson-48-6-2',
  'lesson-48-6-4',
  ...[6, 9, 7].flatMap((count, i) => section(`lesson-49-${i + 1}`, count)),
  ...[1, 5, 6].map((i) => `lesson-50-1-${i}`),
  ...[8, 6, 6, 7].flatMap((count, i) => section(`lesson-50-${i + 2}`, count)),
  ...Array.from('abcdef', (letter) => `lesson-50-6-${letter}`),
]

const workbookReviewIds = [
  // 43～50：样态「そう」归第43课。排除单独考它的题，以及与第46课考点分空作答的题。
  ...[1, 2, 3, 5, 6, 8, 9, 11, 12, 14].map((i) => `review-43-1-${i}`),
  ...[1, 2, 3, 5, 6, 8, 9, 10, 11, 12, 13, 14].map((i) => `review-43-3-${i}`),
  ...section('review-43-4', 8),
  ...section('review-43-5', 7),
  ...[1, 3, 4, 5, 7, 8, 9, 10].map((i) => `review-43-6-${i}`),
  // 26～50：按空格和选项判断，排除仅考授受、被动、条件等旧课内容的题。
  ...[
    '1-1',
    '1-2',
    '1-8',
    '1-9',
    '1-14',
    '3-3',
    '3-5',
    '3-10',
    '3-11',
    '3-13',
    '3-14',
    '3-15',
    '4-14',
    '4-18',
    '4-19',
    '6-6',
    '6-10',
    '7-5',
    '7-8',
  ].map((id) => `review-26-${id}`),
]

const homeworkIds = [
  ...['44-3', '44-4', '44-5', '45-3', '46-1', '46-3'].map((id) => `lesson-${id}`),
  ...[8, 9, 14, 19, 20, 21, 22, 23, 25, 26, 27, 46].map((i) => `review-k-${i}`),
  ...['47-1', '48-1', '48-2', '48-3', '49-1', '49-4', '49-6', '50-2', '50-6', '50-7'].map(
    (id) => `lesson-${id}`,
  ),
  ...[
    1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 18, 19, 20, 21, 25, 26, 27, 28, 29, 30, 31,
    32,
  ].map((i) => `review-l-${i}`),
  // 総復習的综合选词题混有独立的旧课空位，留在原作业组练习。
  ...[2, 7, 8, 9, 10, 14, 39, 43, 44, 45, 46, 48, 50, 55, 56].map((i) => `final-review-${i}`),
]

function grammarScope(category: Category, ids: string[]): ScopeFilter {
  return {
    key: 'grammar-44-50',
    label: '第44–50课范围',
    groupOnly: true,
    desc: '按实际考点筛选分课题与复习题',
    questionIds: ids.map((id) => `${category}-${id}`),
  }
}

export const SCOPE_FILTERS: Partial<Record<Category, ScopeFilter[]>> = {
  'jp-3-2022': [JP_3_2022_FINAL],
  'jp-3-2024': [JP_3_2024_FINAL],
  'japanese3-workbook': [
    grammarScope('japanese3-workbook', [...workbookLessonIds, ...workbookReviewIds]),
  ],
  'japanese3-homework': [grammarScope('japanese3-homework', homeworkIds)],
}

/** 取某个分类下配置的所有范围（没有就返回空数组） */
export function getScopeFilters(category: Category): ScopeFilter[] {
  return SCOPE_FILTERS[category] ?? []
}

/** 按 key 找某个分类下的范围（URL 参数非法时返回 undefined，调用方忽略即可） */
export function findScopeFilter(
  category: Category,
  key: string | undefined | null,
): ScopeFilter | undefined {
  if (!key) return undefined
  return getScopeFilters(category).find((s) => s.key === key)
}
