import { cleanContentElement, NAV_LINK_IDS, queryNavLinks, rebuildIndexPage } from '../common';
import { AbstractRebuilder, PageType } from './base';

/**
 * UU 看书
 */
export class UUKan extends AbstractRebuilder {
	protected override readonly domains = ['uukan.org'];

	public getPageType(): PageType {
		// https://www.uukan.org/book/1dFbOKkStaFk7Nw4I2vxDp.html
		// https://www.uukan.org/chapter/1dFbOKkStaFk7Nw4I2vxDp.html
		// https://www.uukan.org/chapter/1dFbOKkStaFk7Nw4I2vxDp/2.html
		// https://www.uukan.org/chapter/1dFbOKkStaFk7Nw4I2vxDp/cOK6S5eRaPSzXeyDxhn6n.html
		if (/\/book\/[^/]+/.test(location.pathname)) {
			return PageType.Book;
		} else if (/\/chapter\/[^/]+(\/\d+)?\.html/.test(location.pathname)) {
			return PageType.Index;
		} else if (/\/chapter\/[^/]+\/[^/]{3,}\.html/.test(location.pathname)) {
			return document.getElementById('allchapter') ? PageType.Index : PageType.Chapter;
		}
		return PageType.Unknown;
	}

	getChapterPage(): Page {
		const mainSection = cleanContentElement(document.getElementById('content')!, {
			clearId: true,
			removeEmptyParagraphs: true,
			removeParagraphKeywords: ['本章未完'],
			removeSelectors: 'img,.novelbutton,div[id]'
		});

		return {
			mainSection,
			breadcrumbBar: document.querySelector('ol.breadcrumb') || undefined,
			title: document.querySelector('h1.pt10')?.textContent,
			navigationBar: queryNavLinks(NAV_LINK_IDS)
		};
	}

	protected override async handleBookPage(): Promise<void> {
		document.querySelectorAll('a.bookchapter, dd > a').forEach((a) => {
			if (a instanceof HTMLAnchorElement) {
				const anchor = document.createElement('a');
				anchor.innerHTML = a.innerHTML;
				anchor.href = a.href;
				anchor.title = a.title;
				a.replaceWith(anchor);
			}
		});
	}

	protected override async handleIndexPage(): Promise<void> {
		rebuildIndexPage({
			chapterSelector: '#allchapter a[id][target="_blank"]',
			breadcrumbSelector: 'ol.breadcrumb',
			prev: '#linkPrev',
			jump: '#linkIndex',
			next: '#linkNext',
			tidy: true
		});
	}
}
