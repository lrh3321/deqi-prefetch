import {
	cleanContentElement,
	NAV_LINK_IDS,
	queryNavLinks,
	registerSettingTabCommand,
	replaceWithChapterList,
	replaceWithNextAnchor,
	VM_log
} from '../common';
import { AbstractPartedRebuilder, PageType } from './base';

const DMXS_AD_KEYWORDS = [
	'退#出#阅#读#模#式',
	'你推荐他的其他作品',
	'米小说移动版',
	'本书精彩情节',
	'最新章节',
	'完整章节'
] as const;

function scriptFromDocument(doc: Document): HTMLScriptElement | undefined {
	const linkNext = doc.getElementById('linkNext')!;
	const cls = Array.from(linkNext.classList)
		.filter((it) => !it.startsWith('btn'))
		.join()
		.trim();
	VM_log(`CLS = ${cls}`);
	if (!cls) {
		return undefined;
	}

	const scripts = Array.from(
		doc.querySelectorAll('body > div.container.body-content.read-container > script[type]')
	).filter((it) => it.innerHTML.includes(cls));

	if (scripts.length === 0) {
		VM_log('No scripts');
		return undefined;
	}

	VM_log(`scripts ${scripts.length}`);
	const s = scripts.pop();
	const m = /var (__.*) = '';/.exec(s?.innerHTML || '');
	if (m && m.length > 1) {
		return s as HTMLScriptElement;
	}
	return undefined;
}

function varnameFromDocument(doc: Document): string {
	const s = scriptFromDocument(doc);
	const m = /var (__.*) = '';/.exec(s?.innerHTML || '');
	if (m && m.length > 1) {
		VM_log(`varName = ${m[1]}`);
		return m[1];
	}
	return '';
}

function varScriptsFromDocument(doc: Document): string[] {
	const s = scriptFromDocument(doc);
	return s ? s.innerHTML.split(/[\r\n]+/).slice(0, 4) : [];
}

/**
 * 大米小说
 */
export class Dmxs extends AbstractPartedRebuilder {
	protected override readonly domains = ['dmxs2.com'];
	protected readonly contentSelector = '#htmlContent';

	public getPageType(): PageType {
		registerSettingTabCommand('/history.html#script-setting');
		if (/^\/book\/[^/]+\.html$/.test(location.pathname)) {
			return PageType.Book;
		} else if (/^\/book\/[^/]+\/[^/]+\.html$/.test(location.pathname)) {
			return PageType.Chapter;
		}
		return PageType.Unknown;
	}

	protected override parseFragmentPageURL(doc: Document): PageURL {
		const linkNext = doc.getElementById('linkNext');
		const page: PageURL = {};
		if (linkNext instanceof HTMLAnchorElement) {
			page.nextChapter = linkNext.href;
			VM_log(`nextChapter: ${page.nextChapter}`);
		} else {
			const varName = varnameFromDocument(doc);
			if (doc.defaultView) {
				page.next = (doc.defaultView as any)[varName];
			} else {
				const line = doc.querySelector('body > script')?.innerHTML || '';
				const lines = [line, ...varScriptsFromDocument(doc)];
				VM_log(`fn = ${lines.join('\r\n')}`);

				const script = document.createElement('script');
				script.innerHTML = lines.join('\r\n');
				document.body.append(script);
				script.remove();

				page.next = (document.defaultView as any)[varName];
			}
			VM_log(`next: ${page.next}`);
		}
		return page;
	}

	getChapterPage(): Page {
		const mainSection = cleanContentElement(this.getContentElement()!, {
			removeEmptyParagraphs: true,
			removeParagraphKeywords: DMXS_AD_KEYWORDS,
			removeSelectors: 'p.pmore'
		});

		return {
			breadcrumbBar: document.querySelector('.breadcrumb'),
			title: document.querySelector('h1.readTitle')?.textContent,
			mainSection,
			navigationBar: queryNavLinks(NAV_LINK_IDS)
		};
	}

	protected override rewriteNextChapterLink(href: string): void {
		replaceWithNextAnchor('linkNext', href);
	}

	protected override async handleBookPage(): Promise<void> {
		replaceWithChapterList('#list-chapterAll', '#list-chapterAll a');
		document.getElementById('btn-All')?.parentElement?.remove();
	}
}
