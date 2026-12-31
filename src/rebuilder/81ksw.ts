import {
	cleanContentElement,
	NAV_URL_IDS,
	observeAndRemovePlainDivs,
	queryNavLinks
} from '../common';
import { AbstractPartedRebuilder, PageType } from './base';

/**
 * 八一中文网
 */
export class KSW81 extends AbstractPartedRebuilder {
	protected override readonly domains = ['81ksw.com'];
	protected readonly contentSelector = '#content';
	protected override readonly nextLinkSelector = '#next_url';

	public getPageType(): PageType {
		if (/\/index\/[^/]+/.test(location.pathname)) {
			return PageType.Book;
		} else if (/\/read\/[^/]+\/[^/]+/.test(location.pathname)) {
			return PageType.Chapter;
		}
		return PageType.Unknown;
	}

	getChapterPage(): Page {
		const mainSection = cleanContentElement(document.querySelector<HTMLElement>('.content')!);
		const breadcrumbBar = document.querySelector('div.layout-tit');
		breadcrumbBar?.querySelector('.reader-fun')?.remove();

		return {
			breadcrumbBar,
			title: document.querySelector('h1.title')?.textContent,
			mainSection,
			navigationBar: queryNavLinks(NAV_URL_IDS)
		};
	}

	protected override async afterRebuilt() {
		observeAndRemovePlainDivs();
	}
}
