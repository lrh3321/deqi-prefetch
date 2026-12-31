import { NAV_URL_IDS, paragraphsFromElement, queryNavLinks, rebuildIndexPage } from '../common';
import { AbstractPartedRebuilder, PageType } from './base';

export class Aideao extends AbstractPartedRebuilder {
	protected override readonly domains = ['aideao.com'];
	protected readonly contentSelector = '#booktxt';
	protected override readonly nextLinkSelector = 'a[rel="next"]';

	public getPageType(): PageType {
		const { pathname } = location;
		if (pathname.startsWith('/novel/')) {
			return PageType.Book;
		} else if (pathname.startsWith('/contents/')) {
			return PageType.Index;
		} else if (pathname.startsWith('/zhangjie/')) {
			return PageType.Chapter;
		}
		return PageType.Unknown;
	}

	getChapterPage(): Page {
		document.querySelectorAll('script[defer], script[async]').forEach((s) => s.remove());
		document.getElementById('readSet')?.remove();

		const mainSection = document.createElement('div');
		mainSection.append(...paragraphsFromElement(this.getContentElement()));

		return {
			breadcrumbBar: document.querySelector('.con_top'),
			title: document.querySelector('h1.bookname')?.textContent,
			mainSection,
			navigationBar: queryNavLinks({
				...NAV_URL_IDS,
				next: this.nextLinkSelector
			})
		};
	}

	protected override async handleIndexPage(): Promise<void> {
		rebuildIndexPage({
			chapterSelector: '#list dd a',
			prev: '.listpage a[href]:first-child',
			jump: '#indexselect',
			next: '.listpage a[href]:last-child',
			stripJumpAttrs: true
		});
	}
}
