import { GM_info, GM_log, GM_xmlhttpRequest, GmLogType } from '$';
import { disguiseToCode } from './code';
import {
	bookPageAccessKey,
	disguiseMode,
	nextChapterAccessKey,
	previousChapterAccessKey,
	setupConfigButton
} from './config';
// import VConsole from 'vconsole';
// const vConsole = new VConsole({ theme: 'dark' });
// console.log(vConsole.version);
export const isViaBrowser = (GM_info.scriptHandler as string) === 'Via';

export let VM_log: GmLogType = GM_log;

if (__VSCONSOLE__) {
	// import('https://cdn.jsdelivr.net/npm/vconsole@latest/dist/vconsole.min.js')
	// 	.then((module) => {
	// 		console.log('module', module); // 模块的导出内容
	// 		console.log('module.default', module.default); // 模块的导出内容
	// 		const VConsole = module.default || module;
	// 		const vConsole = new VConsole({});
	// 		VM_log = function (message: any): void {
	// 			GM_log(message);
	// 			vConsole.log.log(message);
	// 		};
	// 		vConsole.show();
	// 	})
	// 	.catch((err) => console.error(err));
	const script = document.createElement('script');
	script.src = 'https://cdn.jsdelivr.net/npm/vconsole@latest/dist/vconsole.min.js';
	script.onload = () => {
		const VConsole = (document.defaultView as any).VConsole;
		console.log('VConsole', VConsole);
		const vConsole = new VConsole({});
		VM_log = function (message: any): void {
			GM_log(message);
			vConsole.log.log(message);
		};
		vConsole.show();
	};
	document.head.append(script);
}

/**
 * 获取代码主题的CSS文件URL
 *
 * 根据主题名称判断是官方主题还是第三方主题，并返回对应的CDN链接。
 * 官方主题使用PrismJS官方CDN，第三方主题使用cdnjs提供的链接。
 *
 * @param theme - 主题名称
 * @returns 对应主题CSS文件的完整URL地址
 */
export function getCodeThemeURL(theme: string): string {
	const officialThemes = new Set([
		'prism',
		'prism-dark',
		'prism-funky',
		'prism-okaidia',
		'prism-twilight',
		'prism-coy',
		'prism-solarizedlight',
		'prism-tomorrow'
	]);
	// 判断是否为官方主题
	if (officialThemes.has(theme)) {
		return `https://dev.prismjs.com/themes/${theme}.min.css`;
	}
	// 第三方主题使用cdnjs链接
	return `https://cdnjs.cloudflare.com/ajax/libs/prism-themes/1.9.0/${theme}.min.css`;
}

export function disguiseParagraphs(container: Element): Element {
	if (__LITE__) {
		return container;
	}

	switch (disguiseMode) {
		case 'none':
			(container as HTMLElement).style.fontSize = 'var(--novel-font-size)';
			(container as HTMLElement).style.fontFamily = 'var(--novel-font-family)';
			break;
		case 'code':
		default:
			// 伪装成代码
			return disguiseToCode(container);
	}
	return container;
}

/**
 * 释放文档的复制相关事件绑定
 *
 * 该函数会解除jQuery绑定在document上的contextmenu、copy和cut事件，
 * 恢复浏览器默认的右键菜单、复制和剪切功能。
 *
 * 主要用于解除页面对复制粘贴和右键菜单的限制。
 */
export function releaseCopy() {
	const $ = (document.defaultView as any).$;
	if ($) {
		GM_log('has jQuery');
		const doc = $(document);
		doc.off('contextmenu');
		doc.off('copy');
		doc.off('cut');
	}
	document.onclick = null;
	document.oncontextmenu = null;
	document.oncopy = null;
	document.oncut = null;

	document.body.onclick = null;
	document.body.oncontextmenu = null;
	document.body.oncopy = null;
	document.body.oncut = null;

	// oxlint-disable-next-line typescript/unbound-method
	const native_replaceState = history.replaceState;
	history.replaceState = function (data: any, unused: string, url?: string | URL | null) {
		if (url) {
			if (url instanceof URL) {
				if (url.hostname != location.hostname) {
					return;
				}
			} else {
				if (url.startsWith('http://') || url.startsWith('https://')) {
					if (new URL(url).hostname != location.hostname) {
						return;
					}
				}
			}
		}
		native_replaceState(data, unused, url);
	};
	void unregisterServiceWorkers();
}

export const isInIframe = window.self !== window.top;

export function ensureDoc(doc: Document | string): Document {
	if (typeof doc === 'string') {
		// 创建解析器
		const parser = new DOMParser();
		const realDoc = parser.parseFromString(doc, 'text/html');
		return realDoc;
	}
	return doc;
}

function setAccessKeys(nav: NavLinks) {
	const { prevAnchor, infoAnchor, nextAnchor } = nav;

	if (prevAnchor) {
		prevAnchor.accessKey = previousChapterAccessKey;
		prevAnchor.ariaKeyShortcuts = `Alt+${previousChapterAccessKey}`;
	}
	if (infoAnchor) {
		infoAnchor.accessKey = bookPageAccessKey;
		infoAnchor.ariaKeyShortcuts = `Alt+${bookPageAccessKey}`;
	}
	if (nextAnchor) {
		nextAnchor.accessKey = nextChapterAccessKey;
		nextAnchor.ariaKeyShortcuts = `Alt+${nextChapterAccessKey}`;
	}
}

export function rebuildChapterBody(page: Page): CleanPage {
	const newBody = document.createElement('body');
	newBody.style = document.body.style.cssText;
	newBody.dataset.comment = document.body.dataset.comment;

	const { root, header, main, footer } = buildArticleRoot(page);

	newBody.append(root);
	document.body.querySelectorAll('pre.debug').forEach((pre) => root.append(pre));
	document.body.replaceWith(newBody);

	const scripts = Array.from(document.head.querySelectorAll('script'));
	scripts.forEach((it) => it.remove());

	setupConfigButton();
	boilerplate();

	return { root, header, main, footer };
}

export function buildArticleRoot(page: Page) {
	const root = createArticleRoot();

	page.title = page.title?.trim();
	const header = buildNovelHeader(page);
	const main = buildNovelMain(page);
	const footer = buildNovelFooter(page.navigationBar);

	if (page.breadcrumbBar || page.title) {
		root.append(header, document.createElement('hr'));
	}
	root.append(main);
	const { prevAnchor, infoAnchor, jump, nextAnchor } = page.navigationBar;
	if (prevAnchor || infoAnchor || jump || nextAnchor) {
		root.append(document.createElement('hr'), footer);
	}
	return { root, header, main, footer };
}

function boilerplate() {
	ensureMeta('viewport', 'width=device-width');
	ensureMeta('text-scale', 'scale');
}

function ensureMeta(name: string, content: string) {
	const docHeader = document.head;
	const meta = docHeader.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
	if (meta) {
		meta.content = content;
	} else {
		const meta = document.createElement('meta');
		meta.name = name;
		meta.content = content;
		docHeader.appendChild(meta);
	}
}

export function updateStyle(pre: HTMLPreElement) {
	const computedStyle = getComputedStyle(pre);
	document.body.style.setProperty('--primary-color', computedStyle.color);
	document.body.style.setProperty('--primary-bg-color', computedStyle.backgroundColor);
	const comment = pre.querySelector('span.token.comment');
	if (comment) {
		const computedStyle = getComputedStyle(comment);
		document.body.style.setProperty('--secondary-color', computedStyle.color);
	}
}

export function paragraphsFromElement(el: Element | null): HTMLParagraphElement[] {
	const paragraphs: HTMLParagraphElement[] = [];
	if (!el) {
		return paragraphs;
	}

	let paragraph = el.ownerDocument.createElement('p');
	const appendParagraph = () => {
		if (paragraph.textContent?.trim() || paragraph.children.length > 0) {
			if (paragraph.querySelector('p')) {
				const children = Array.from(paragraph.children);
				children.forEach((it) => {
					if (it instanceof HTMLParagraphElement) {
						paragraphs.push(it);
					} else {
						if (it.textContent?.trim() || it instanceof HTMLImageElement) {
							const p = el.ownerDocument.createElement('p');
							paragraphs.push(p);
						}
					}
				});
			} else {
				paragraphs.push(paragraph);
			}
		}
		paragraph = el.ownerDocument.createElement('p');
	};

	for (const node of Array.from(el.childNodes)) {
		if (node.nodeType === Node.ELEMENT_NODE && (node as Element).matches('br')) {
			appendParagraph();
		} else if (node.nodeType === Node.TEXT_NODE && node.textContent) {
			paragraph.append(node.textContent.trim());
		} else {
			if (!(
				node instanceof HTMLAnchorElement ||
				node instanceof HTMLScriptElement ||
				node instanceof HTMLUListElement
			)) {
				if (node instanceof HTMLParagraphElement) {
					if (node.querySelector('br')) {
						for (const subNode of Array.from(node.childNodes)) {
							if (subNode.nodeType === Node.ELEMENT_NODE && (subNode as Element).matches('br')) {
								appendParagraph();
							} else if (subNode.nodeType === Node.TEXT_NODE && subNode.textContent) {
								paragraph.append(subNode.textContent.trim());
							}
						}
						node.innerHTML = '';
					}
				}
				paragraph.append(node.cloneNode(true));
			}
		}
	}
	appendParagraph();

	paragraphs.forEach((p) => {
		p.innerHTML = p.textContent.trim();
	});
	const demo = paragraphs.filter((p) => p.querySelector('p'));
	if (demo.length > 0) {
		GM_log('nest', demo);
	}

	return paragraphs;
}

type ParseFragmentCallback = (doc: Document) => Promise<FragmentPage>;

export async function fetchChaperFragmentPage(
	href: string,
	callback: ParseFragmentCallback
): Promise<FragmentPage> {
	VM_log(`fetchChaperFragmentPage: ${href}`);
	const p = new Promise<FragmentPage>((resolve, reject) => {
		GM_xmlhttpRequest({
			method: 'GET',
			url: href,
			responseType: 'document',
			onload: (response) => {
				if (isViaBrowser) {
					if (response.finalUrl != href && response.finalUrl.includes('login')) {
						// prompt('Via', response.finalUrl);
						void fetch(href)
							.then((res) => {
								void res
									.text()
									.then((text) => {
										// const pre = document.createElement('pre');
										// pre.textContent = text;
										// pre.className = 'debug';
										// document.body.appendChild(pre);

										const doc = ensureDoc(text);
										doc.documentElement.dataset.src = href;
										const f = callback(doc);
										resolve(f);
									})
									.catch(reject);
							})
							.catch(reject);
						return;
					}
				}
				const doc = ensureDoc(response.response);
				doc.documentElement.dataset.src = href;
				const f = callback(doc);
				resolve(f);
			},
			onerror: (response) => {
				VM_log('fetchChaperFragmentPage error', response);
				reject(response);
			},
			ontimeout: () => {
				VM_log('fetchChaperFragmentPage timeout');
				reject('timeout');
			}
		});
	});
	return p;
}

function buildNovelHeader(page: Page): HTMLElement {
	const { breadcrumbBar, title } = page;
	const header = document.createElement('header');
	header.ariaHidden = 'true';
	if (breadcrumbBar) {
		const breadcrumb = document.createElement('ol');
		breadcrumb.className = 'breadcrumb';
		breadcrumbBar.querySelectorAll('a').forEach((a) => {
			if (!a.textContent.trim()) {
				return;
			}
			const li = document.createElement('li');
			const newA = a.cloneNode(true);
			li.appendChild(newA);
			breadcrumb.appendChild(li);

			const li2 = document.createElement('li');
			li2.ariaHidden = '';
			li2.innerHTML = '&rsaquo;';
			breadcrumb.appendChild(li2);
		});
		breadcrumb.lastElementChild?.remove();
		if (title) {
			const li = document.createElement('li');
			if (title.length > 20) {
				li.innerHTML = title.substring(0, 20) + '...';
			} else {
				li.innerHTML = title;
			}
			breadcrumb.appendChild(li);
		}
		header.appendChild(breadcrumb);
	}
	return header;
}
function buildNovelMain(page: Page): HTMLElement {
	const { title, mainSection } = page;
	const main = document.createElement('main');
	if (mainSection.classList.contains('chapter-list')) {
		main.appendChild(mainSection);
		return main;
	}
	const article = document.createElement('article');
	if (title) {
		const h2 = document.createElement('h2');
		h2.className = 'article-title';
		h2.innerText = title;
		h2.title = title;
		article.appendChild(h2);
	}
	const section = document.createElement('section');

	section.appendChild(mainSection);
	article.appendChild(section);
	if (mainSection.querySelector('img')) {
		const imgSection = document.createElement('section');
		imgSection.classList.add('img-container');
		mainSection.querySelectorAll('img').forEach((img) => imgSection.appendChild(img));
		article.appendChild(imgSection);
	}
	main.appendChild(article);
	return main;
}
function buildNovelFooter(nav: NavLinks): HTMLElement {
	const footer = document.createElement('footer');
	footer.ariaHidden = 'true';
	const navBar = document.createElement('nav');
	navBar.className = 'article-nav';
	if (nav.prevAnchor) {
		navBar.appendChild(cloneAnchor(nav.prevAnchor, '上一' + (nav.forPage ? '页' : '章')));
	}
	if (nav.infoAnchor) {
		navBar.appendChild(cloneAnchor(nav.infoAnchor, '目录'));
	}
	if (nav.jump) {
		navBar.appendChild(nav.jump);
	}
	if (nav.nextAnchor && nav.nextAnchor.href != nav.infoAnchor?.href) {
		navBar.appendChild(cloneAnchor(nav.nextAnchor, '下一' + (nav.forPage ? '页' : '章')));
	}
	if (!nav.forPage) {
		navBar.insertAdjacentHTML('beforeend', '<a href="/">小说列表</a>');
	}
	footer.appendChild(navBar);
	setAccessKeys(nav);
	return footer;
}

function cloneAnchor(a: HTMLAnchorElement, title: string): HTMLAnchorElement {
	const aa = document.createElement('a');
	aa.href = a.href;
	aa.title = title;
	aa.innerHTML = title;
	aa.classList.add('clear-anchor');
	return aa;
}

export function freezePage() {
	const noop = () => {};

	// 1. 清空所有定时器 ID（暴力法：从 1 到最大 ID 清一遍）
	const maxId = setTimeout(noop, 0);
	for (let i = 0; i <= maxId; i++) {
		clearTimeout(i);
		clearInterval(i);
	}

	const window = document.defaultView!;

	if (!isViaBrowser) {
		// 2. 移除 document/window 上常见监听
		[
			'click',
			'mousedown',
			'mouseup',
			'keydown',
			'keyup',
			'submit',
			'scroll',
			'touchstart',
			'pointercancel',
			'pointerdown',
			'pointermove',
			'pointerup'
		].forEach((type) => {
			document.removeEventListener(type, noop, true);
			window.removeEventListener(type, noop, true);
		});
	}

	// 3. 禁用动态脚本入口
	window.eval = noop;
	(window as any).setTimeout = noop;
	(window as any).setInterval = noop;
	(window as any).requestAnimationFrame = noop;

	// 4. 禁用动态 script 插入
	// oxlint-disable-next-line typescript/unbound-method
	const origAppend = Node.prototype.appendChild;
	Node.prototype.appendChild = function <T extends Node>(node: T): T {
		if (node instanceof Element && node.tagName === 'SCRIPT') return node;
		return origAppend.call(this, node) as T;
	};

	// 5. 冻结表单、链接
	document.querySelectorAll('a').forEach((a) => {
		if (a.classList.contains('clear-anchor')) {
			return;
		}
		a.onclick = (e) => e.preventDefault();
	});
	document.querySelectorAll('form').forEach((f) => (f.onsubmit = (e) => e.preventDefault()));
}

export function tidyStyle() {
	document.documentElement.className = '';
	document.head.querySelectorAll('link[href][rel="stylesheet"]').forEach((ln) => ln.remove());
}

export function createChapterList(selector: string): HTMLElement {
	const chapterlist = document.createElement('div');
	chapterlist.classList.add('chapter-list');
	const maxChapterPerGroup = 50;
	let counter = 0;
	let details = document.createElement('details');
	let lastDetails = details;
	details.name = 'chapter-container';
	document.querySelectorAll(selector).forEach((a) => {
		if (a instanceof HTMLAnchorElement) {
			const anchor = document.createElement('a');
			anchor.href = a.href;
			anchor.text = a.text;
			anchor.title = a.title || a.text;
			counter++;
			if (counter === 1) {
				const summary = document.createElement('summary');
				summary.innerHTML = a.text;
				details.append(summary);
			}
			details.append(anchor);
			if (counter % maxChapterPerGroup === 0) {
				const summary = details.querySelector('summary');
				if (summary) {
					summary.innerHTML = summary.innerHTML + '&nbsp;~&nbsp;' + anchor.text;
				}
				chapterlist.append(details);
				counter = 0;
				lastDetails = details;
				details = document.createElement('details');
				details.name = 'chapter-container';
			}
		}
	});
	if (counter > 0) {
		chapterlist.append(details);
		lastDetails = details;
	}
	lastDetails.open = true;
	return chapterlist;
}

export function createChapterListRoot(selector: string): HTMLElement {
	const root = createArticleRoot();
	root.append(createChapterList(selector));
	return root;
}

export async function unregisterServiceWorkers() {
	if ('serviceWorker' in navigator) {
		const registrations = await navigator.serviceWorker.getRegistrations();
		for (let registration of registrations) {
			await registration.unregister();
		}
	}
}

function createArticleRoot(): HTMLDivElement {
	const r = document.createElement('div');
	r.className = 'article-root';
	return r;
}
