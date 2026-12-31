import {
	canvasToImage,
	cleanContentElement,
	ensureDoc,
	fetchChaperFragmentPage,
	isInIframe,
	mergeCanvases,
	NAV_URL_IDS,
	navLinksFromSelector,
	paragraphsFromElement,
	queryNavLinks,
	rebuildChapterBody,
	registerSettingTabCommand,
	VM_log
} from '../common';
import { AbstractRebuilder, PageType } from './base';

function cloneScript(script: Element): HTMLScriptElement {
	const scriptCopy = document.createElement('script');
	scriptCopy.innerHTML = script.innerHTML.split(';').join(';\r\n');
	return scriptCopy;
}

function getCanvasScript(doc: Document | string): HTMLScriptElement | undefined {
	const parsedDoc = ensureDoc(doc);
	const scripts = Array.from(parsedDoc.body.querySelectorAll('script:not([src])'));
	for (const script of scripts) {
		if (script.innerHTML.includes('if(!isMobile)') && !script.innerHTML.includes('qrcode')) {
			VM_log('有手机浏览器限制');
			return cloneScript(script);
		}
	}
	for (const script of scripts) {
		if (script.innerHTML.includes('display_img_line')) {
			return cloneScript(script);
		}
	}
	return undefined;
}

export class Biqu33 extends AbstractRebuilder {
	protected override readonly domains = ['beqg.cc', 'biqu33.cc'];
	protected override readonly tidyChapterStyle = false;

	private readonly scriptCopyArray: HTMLScriptElement[] = [];
	private scriptFirstInject = true;
	private readonly styleSet = new Set<string>();

	private getContentElement(doc: Document = document): HTMLElement {
		return (doc.getElementById('txtbody') || doc.getElementById('chaptercontent'))!;
	}

	public getPageType(): PageType {
		registerSettingTabCommand('/#script-setting');
		if (document.documentElement.lang === 'zh-TW') {
			document.documentElement.lang = 'zh-CN';
		}

		const segments = location.pathname.split('/').filter(Boolean);
		const lastSegment = segments[segments.length - 1];
		if (segments.length === 2 && (segments[0] === 'book' || segments[0] === 'xs')) {
			return PageType.Book;
		}
		if (segments.length === 3) {
			if (/[\d\w]+[_~]\d+$/.test(lastSegment)) {
				return PageType.ChapterNext;
			}
			return PageType.Chapter;
		}
		return PageType.Unknown;
	}

	protected override async handleChapterPage(): Promise<void> {
		VM_log('handleChapterPage');
		if (isInIframe) {
			return;
		}

		const con = this.getContentElement();
		const initialPage = this.parseFragmentPageURL(document);
		if (initialPage.next) {
			const firstHref = initialPage.next;
			let nextHref: string | undefined = firstHref;
			let counter = 0;
			while (nextHref && counter <= 20) {
				counter++;
				const fragment = await fetchChaperFragmentPage(nextHref, (doc) =>
					this.parseFragmentPage(doc)
				);
				VM_log(`result: ${firstHref} ${fragment.paragraphs.length}`);
				con.append(...fragment.paragraphs);
				nextHref = fragment.next;
			}
		}

		this.rebuildWithCanvas();
	}

	private appendImage(): void {
		const con = this.getContentElement();
		const canvases = Array.from(con.querySelectorAll('table canvas')).filter(
			(c): c is HTMLCanvasElement => c instanceof HTMLCanvasElement && c.width > 0 && c.height > 0
		);
		const merged = mergeCanvases(canvases);
		if (merged) {
			con.append(canvasToImage(merged));
		}
		con.querySelectorAll('table').forEach((t) => t.remove());
	}

	private rebuildWithCanvas(): void {
		const con = this.getContentElement();
		const loading = con.querySelector('[id^="loading_peu_p_"]');
		if (loading) {
			VM_log('loading');
			const ob = new MutationObserver((mutations: MutationRecord[]) => {
				for (const mutation of mutations) {
					if (mutation.type === 'childList' && mutation.removedNodes.length > 0) {
						if (!con.querySelector('[id^="loading_peu_p_"]')) {
							ob.disconnect();
							setTimeout(() => this.rebuildWithCanvas(), 20);
							break;
						}
					}
				}
			});
			ob.observe(loading.parentElement!, { childList: true });
			return;
		}

		if (this.scriptCopyArray.length > 0) {
			this.appendImage();

			const thisWin = document.defaultView as DocWindow;
			thisWin.isMobile = true;
			thisWin.ASM_CONSTS[1729] = () => 1;
			thisWin.ASM_CONSTS[1901] = (a) => {
				document.getElementById('box_' + a)?.setAttribute('class', 'img-box');
			};
			CanvasRenderingContext2D.prototype.fillText = () => {};

			const s = this.scriptCopyArray.shift()!;
			if (!this.scriptFirstInject) {
				s.innerHTML = s.innerHTML
					.split('\r\n')
					.filter((line) => !/^(function|var) /.test(line))
					.join('\r\n');
				this.scriptFirstInject = false;
			}
			document.body.appendChild(s);
			VM_log(s.innerHTML);

			VM_log('wait loading');
			setTimeout(() => this.rebuildWithCanvas(), 100);
			s.remove();
			return;
		}

		this.appendImage();
		rebuildChapterBody(this.getChapterPage());
	}

	private parseFragmentPageURL(doc: Document): PageURL {
		let next: HTMLAnchorElement | undefined;
		const nextChapter = (doc.getElementById('u_next') ||
			doc.getElementById('next_url')) as HTMLAnchorElement | null;

		const span = doc.querySelector('#pageseg > span, #sub-pages > span');
		const nextElementSibling = span?.nextElementSibling;
		if (nextElementSibling instanceof HTMLAnchorElement) {
			next = nextElementSibling;
		}

		return {
			next: next?.href,
			nextChapter: nextChapter?.href
		};
	}

	private async parseFragmentPage(doc: Document): Promise<FragmentPage> {
		const nestedCon = this.getContentElement(doc);
		const paragraphs = paragraphsFromElement(nestedCon);

		if (!nestedCon.firstElementChild) {
			VM_log('image page');
			const scriptCopy = getCanvasScript(doc);
			if (scriptCopy) {
				this.scriptCopyArray.push(scriptCopy);
			}
		} else {
			VM_log('text page');
			doc.body.querySelectorAll('style').forEach((s) => {
				if (!this.styleSet.has(s.innerHTML)) {
					document.head.append(s);
					this.styleSet.add(s.innerHTML);
				}
			});
		}

		return {
			...this.parseFragmentPageURL(doc),
			paragraphs
		};
	}

	getChapterPage(): Page {
		const mainSection = cleanContentElement(this.getContentElement());
		let navigationBar = queryNavLinks(NAV_URL_IDS);
		if (!navigationBar.infoAnchor) {
			navigationBar = navLinksFromSelector('.rdpg > a');
		}

		return {
			breadcrumbBar: document.querySelector('.crumb, .breadcrumb'),
			title: document.querySelector('h1.rd-ttl, h1.readTitle')?.textContent,
			mainSection,
			navigationBar
		};
	}
}

type DocWindow = (WindowProxy & typeof globalThis) & {
	isMobile?: boolean;
	cenabled(): boolean;
	ASM_CONSTS: {
		1729: () => 0 | 1;
		1901: (a: string | number) => void;
	};
};
