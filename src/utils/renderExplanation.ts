import { escapeHtml } from './html'

// 只放行站内相对路径的题库配图（如 ./banks/sophomore/img/…）：
// 相对路径 + 安全字符 + 图片后缀，不许 ..、协议头、引号，从构造上防 XSS 与外链。
const FIGURE_PATTERN =
  /!\[([^\]]*?)\]\((\.\/(?!.*\.\.)[A-Za-z0-9/_\-.%]+\.(?:webp|png|jpe?g|gif|svg))\)/g

export function renderExplanation(md: string): string {
  const esc = escapeHtml(md)
  const withFigures = esc.replace(FIGURE_PATTERN, '<img src="$2" alt="$1">')
  return withFigures.replace(/\*\*([^*]+?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>')
}
