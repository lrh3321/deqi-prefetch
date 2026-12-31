import { cleanContentElement, navLinksFromSelector, rewriteNextAnchor } from '../common';
import { AbstractPartedRebuilder, PageType } from './base';

const NAV_SELECTOR = '#novelbody ul li p a';

/**
 * 苦读书
 */
export class Kudushu extends AbstractPartedRebuilder {
	protected override readonly domains = ['kudushu.org'];
	protected override readonly tidyChapterStyle = false;
	protected readonly contentSelector = '#novelcontent';
	protected override readonly nextLinkSelector = '#novelcontent ul li a';

	public getPageType(): PageType {
		if (
			/\/book\/[^/]+/.test(location.pathname) ||
			/\/html\/[^/]+\/[^/]+\/index\.html/.test(location.pathname)
		) {
			return PageType.Book;
		} else if (
			/\/html\/[^/]+\/[^/]+/.test(location.pathname) ||
			/\/html\/[^/]+\/[^/]+\/[^/]+\.html/.test(location.pathname)
		) {
			return PageType.Chapter;
		}
		return PageType.Unknown;
	}

	getChapterPage(): Page {
		const mainSection = cleanContentElement(this.getContentElement()!, {
			clearId: true,
			removeEmptyParagraphs: true,
			removeParagraphKeywords: ['本章未完'],
			removeSelectors: 'img,.novelbutton,div[id]'
		});

		document.querySelectorAll('#content_tip').forEach((tip) => tip.remove());

		return {
			mainSection,
			title: document.getElementById('chaptertitle')?.textContent,
			navigationBar: navLinksFromSelector(NAV_SELECTOR)
		};
	}

	protected override rewriteNextChapterLink(href: string): void {
		rewriteNextAnchor(NAV_SELECTOR, href);
	}
}
