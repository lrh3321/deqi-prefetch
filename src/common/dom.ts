import {
	createChapterList,
	createChapterListRoot,
	disguiseParagraphs,
	rebuildChapterBody,
	tidyStyle,
	VM_log
} from './utils';

export const NAV_URL_IDS = {
	prev: '#prev_url',
	info: '#info_url',
	next: '#next_url'
} as const;

export const NAV_LINK_IDS = {
	prev: '#linkPrev',
	info: '#linkIndex',
	next: '#linkNext'
} as const;

export interface NavSelectors {
	prev?: string;
	info?: string;
	next?: string;
	jump?: string;
	stripJumpAttrs?: boolean;
	forPage?: boolean;
}

export interface CleanContentOptions {
	clearId?: boolean;
	unwrapTag?: string;
	removeEmptyParagraphs?: boolean;
	removeParagraphKeywords?: readonly string[];
	removeSelectors?: string;
	beforeDisguise?: (el: HTMLElement) => void;
	disguise?: boolean;
}

export interface IndexPageOptions extends Omit<NavSelectors, 'forPage'> {
	chapterSelector: string;
	breadcrumbSelector?: string;
	tidy?: boolean;
}

/**
 * 判断当前页面域名是否以指定后缀之一结尾
 */
export function isHostEndsWith(...domains: readonly string[]): boolean {
	const { hostname } = location;
	return domains.some((domain) => hostname.endsWith(domain));
}

/**
 * 规范化导航链接文本（将破折号“—”统一为“一”，并去除空白字符）
 */
function normalizeNavText(text: string | null | undefined): string {
	return (text ?? '').replace(/—/g, '一').replace(/\s+/g, '');
}

/**
 * 过滤无效链接（非 a 标签、无 href 属性或 javascript: 伪协议）
 */
export function sanitizeAnchor(el: Element | null | undefined): HTMLAnchorElement | null {
	if (!(el instanceof HTMLAnchorElement)) {
		return null;
	}
	const rawHref = el.getAttribute('href')?.trim();
	if (!rawHref || rawHref.toLowerCase().startsWith('javascript:')) {
		return null;
	}
	return el;
}

/**
 * 在指定根节点中查找“下一页 / 下一章”链接元素
 */
export function nextAnchor(root: ParentNode, selector: string): HTMLAnchorElement | undefined {
	const anchors = root.querySelectorAll(selector);
	for (const el of anchors) {
		const anchor = sanitizeAnchor(el);
		if (anchor && normalizeNavText(anchor.textContent).includes('下一')) {
			return anchor;
		}
	}
	return undefined;
}

/**
 * 从选择器解析分页链接（区分章节内“下一页”与跨章“下一章”）
 */
export function pageURLFromSelector(root: ParentNode, selector: string): PageURL {
	const el = nextAnchor(root, selector);
	if (el) {
		if (normalizeNavText(el.textContent).includes('下一页')) {
			return { next: el.href };
		}
		return { nextChapter: el.href };
	}
	return {};
}

/**
 * 通过链接文本（上一章/上一页、目录、下一章/下一页）自动提取导航栏链接
 */
export function navLinksFromSelector(selector: string, root: ParentNode = document): NavLinks {
	const anchors = root.querySelectorAll(selector);
	const nav: NavLinks = {};
	for (const el of anchors) {
		const anchor = sanitizeAnchor(el);
		if (!anchor) {
			continue;
		}
		const text = normalizeNavText(anchor.textContent);
		if (text.includes('上一')) {
			nav.prevAnchor = anchor;
		} else if (text.includes('目录')) {
			nav.infoAnchor = anchor;
		} else if (text.includes('下一')) {
			nav.nextAnchor = anchor;
		}
	}
	return nav;
}

/**
 * 移除元素上的干扰属性（默认移除 id、class、style）
 */
export function stripElementAttrs<T extends Element>(
	el: T | null | undefined,
	attrs: readonly string[] = ['id', 'class', 'style']
): T | null {
	if (!el) {
		return null;
	}
	for (const attr of attrs) {
		el.removeAttribute(attr);
	}
	return el;
}

/**
 * 通过独立选择器提取上一章、目录、跳转控件、下一章链接
 */
export function queryNavLinks(selectors: NavSelectors, root: ParentNode = document): NavLinks {
	let jump = selectors.jump ? root.querySelector(selectors.jump) : null;
	if (jump && selectors.stripJumpAttrs) {
		jump = stripElementAttrs(jump);
	}
	return {
		prevAnchor: selectors.prev ? sanitizeAnchor(root.querySelector(selectors.prev)) : undefined,
		infoAnchor: selectors.info ? sanitizeAnchor(root.querySelector(selectors.info)) : undefined,
		jump,
		nextAnchor: selectors.next ? sanitizeAnchor(root.querySelector(selectors.next)) : undefined,
		forPage: selectors.forPage
	};
}

/**
 * 将页面中的“下一页”链接改写为“下一章”链接
 */
export function rewriteNextAnchor(
	selector: string,
	href: string,
	root: ParentNode = document
): void {
	const a = nextAnchor(root, selector);
	if (a) {
		a.textContent = '下一章';
		a.href = href;
	}
}

/**
 * 将指定 id 的非链接占位元素（或旧链接）替换为标准“下一章”链接
 */
export function replaceWithNextAnchor(id: string, href: string): void {
	const target = document.getElementById(id);
	if (!target) {
		return;
	}
	const nextLink = document.createElement('a');
	nextLink.id = id;
	nextLink.href = href;
	nextLink.textContent = '下一章';
	target.replaceWith(nextLink);
}

/**
 * 清理章节正文容器（移除空段落、广告关键字段落、干扰子节点、多余属性）并进行伪装处理
 */
export function cleanContentElement(el: HTMLElement, options: CleanContentOptions = {}): Element {
	let target = el;
	target.className = '';
	if (options.clearId) {
		target.id = '';
	}
	if (options.unwrapTag && target.tagName === options.unwrapTag.toUpperCase()) {
		const div = document.createElement('div');
		div.innerHTML = target.innerHTML;
		target.replaceWith(div);
		target = div;
	}

	const keywords = options.removeParagraphKeywords;
	if (options.removeEmptyParagraphs || (keywords && keywords.length > 0)) {
		target.querySelectorAll('p').forEach((p) => {
			const raw = p.textContent ?? '';
			if (options.removeEmptyParagraphs && raw.trim().length === 0) {
				p.remove();
				return;
			}
			if (keywords?.some((kw) => raw.includes(kw))) {
				p.remove();
			}
		});
	}

	if (options.removeSelectors) {
		target.querySelectorAll(options.removeSelectors).forEach((it) => it.remove());
	}

	options.beforeDisguise?.(target);

	return options.disguise === false ? target : disguiseParagraphs(target);
}

/**
 * 将页面中的原章节列表容器替换为折叠式章节列表组件
 */
export function replaceWithChapterList(
	targetSelector: string,
	linkSelector: string,
	options: { autoWidth?: boolean } = {}
): HTMLElement | null {
	const target = document.querySelector(targetSelector);
	if (!target) {
		return null;
	}
	const root = createChapterListRoot(linkSelector);
	if (options.autoWidth) {
		root.style.width = 'auto';
	}
	target.replaceWith(root);
	return root;
}

/**
 * 重构专门的章节索引/目录分页页面
 */
export function rebuildIndexPage(options: IndexPageOptions): CleanPage {
	if (options.tidy) {
		tidyStyle();
	}
	const mainSection = createChapterList(options.chapterSelector);
	const breadcrumbBar = options.breadcrumbSelector
		? document.querySelector(options.breadcrumbSelector) || undefined
		: undefined;
	const navigationBar = queryNavLinks({
		...options,
		forPage: true
	});
	return rebuildChapterBody({
		mainSection,
		breadcrumbBar,
		navigationBar
	});
}

/**
 * 监听并移除动态注入到页面中的无类名 div 广告节点
 */
export function observeAndRemovePlainDivs(target: Node = document.body): MutationObserver {
	const ob = new MutationObserver((mutations: MutationRecord[]) => {
		for (const mutation of mutations) {
			if (mutation.type === 'childList') {
				mutation.addedNodes.forEach((it) => {
					if (it instanceof HTMLDivElement && it.classList.length === 0) {
						it.remove();
					}
				});
			}
		}
	});
	ob.observe(target, { childList: true });
	return ob;
}

/**
 * 纵向拼接多个非空 Canvas 元素为一个 Canvas
 */
export function mergeCanvases(canvases: HTMLCanvasElement[]): HTMLCanvasElement | undefined {
	VM_log('canvases', canvases.length);
	const validCanvases = canvases.filter((c) => c.width > 0 && c.height > 0);
	VM_log('canvases trimed', validCanvases.length);
	if (validCanvases.length === 0) {
		return undefined;
	}
	const result = document.createElement('canvas');
	let totalWidth = 0;
	let totalHeight = 0;
	for (const canvas of validCanvases) {
		totalHeight += canvas.height;
		totalWidth = Math.max(totalWidth, canvas.width);
	}
	result.width = totalWidth;
	result.height = totalHeight;

	const ctx = result.getContext('2d');
	let heightOffset = 0;
	for (const canvas of validCanvases) {
		ctx?.drawImage(canvas, 0, heightOffset);
		heightOffset += canvas.height;
	}

	return result;
}

/**
 * 将 Canvas 转换为可见的 HTMLImageElement
 */
export function canvasToImage(canvas: HTMLCanvasElement): HTMLImageElement {
	const image = new Image();
	image.src = canvas.toDataURL();
	image.style.visibility = 'visible';
	return image;
}
