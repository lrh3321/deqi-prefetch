import { createChapterList, paragraphsFromElement, rebuildChapterBody, tidyStyle } from '../common';
import { AbstractPartedRebuilder, PageType, pageURLFromSelector } from './base';

const aSelector = 'a[rel="next"]';
export class Aideao extends AbstractPartedRebuilder {
	protected parseFragmentPageURL(doc: Document): PageURL {
		return pageURLFromSelector(doc, aSelector);
	}
	protected async parseFragmentPage(doc: Document): Promise<FragmentPage> {
		const paragraphs = paragraphsFromElement(doc.getElementById('booktxt'));
		return {
			...this.parseFragmentPageURL(doc),
			paragraphs
		};
	}
	handleNextPage(_: Document, page: FragmentPage): void {
		document.getElementById('booktxt')?.append(...page.paragraphs);
		if (page.nextChapter || page.next) {
			const a = document.querySelector(aSelector);
			if (a && a instanceof HTMLAnchorElement) {
				a.href = page.nextChapter || page.next || a.href;
			}
		}
	}
	public canHandle(): boolean {
		return location.hostname.endsWith('aideao.com');
	}
	public getPageType(): PageType {
		const { pathname } = location;
		if (pathname.startsWith('/novel/')) {
			// /novel/kPhGzG
			return PageType.Book;
		} else if (pathname.startsWith('/contents/')) {
			// /contents/kPhGzG-1
			return PageType.Index;
		} else if (pathname.startsWith('/zhangjie/')) {
			// /zhangjie/kPhGzG-wYCkzGY
			return PageType.Chapter;
		}
		return PageType.Unknown;
	}
	getChapterPage(): Page {
		document.querySelectorAll('script[defer], script[async]').forEach((s) => s.remove());
		document.getElementById('readSet')?.remove();
		const mainSection = document.createElement('div');
		mainSection.append(...paragraphsFromElement(document.getElementById('booktxt')));
		let nextAnchor = document.querySelector(aSelector) as HTMLAnchorElement | null;
		if (nextAnchor) {
			if (nextAnchor.href.startsWith('javascript:')) {
				nextAnchor = null;
			}
		}
		return {
			breadcrumbBar: document.querySelector('.con_top'),
			title: document.querySelector('h1.bookname')?.textContent,
			mainSection,
			navigationBar: {
				prevAnchor: document.getElementById('prev_url') as HTMLAnchorElement,
				infoAnchor: document.getElementById('info_url') as HTMLAnchorElement,
				nextAnchor
			}
		};
	}

	protected override async handleIndexPage(): Promise<void> {
		const mainSection = createChapterList('#list dd a');
		const jump = document.getElementById('indexselect');
		jump?.removeAttribute('id');
		jump?.removeAttribute('class');
		jump?.removeAttribute('style');
		const navigationBar = {
			prevAnchor: document.querySelector(
				'.listpage a[href]:first-child'
			) as HTMLAnchorElement | null,
			jump,
			nextAnchor: document.querySelector(
				'.listpage a[href]:last-child'
			) as HTMLAnchorElement | null,
			forPage: true
		};
		if (navigationBar.prevAnchor && navigationBar.prevAnchor.href.startsWith('javascript:')) {
			navigationBar.prevAnchor = null;
		}
		if (navigationBar.nextAnchor && navigationBar.nextAnchor.href.startsWith('javascript:')) {
			navigationBar.nextAnchor = null;
		}
		rebuildChapterBody({
			mainSection,
			navigationBar
		});
	}

	protected override async afterRebuilt(): Promise<void> {
		tidyStyle();
	}
}
