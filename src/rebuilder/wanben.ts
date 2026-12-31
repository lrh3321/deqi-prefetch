import { cleanContentElement, queryNavLinks } from '../common';
import { AbstractRebuilder, PageType } from './base';

export class WanbenRebuilder extends AbstractRebuilder {
	protected override readonly domains = ['wanbenshenzhan.com'];

	public getPageType(): PageType {
		return location.pathname.endsWith('.html') ? PageType.Chapter : PageType.Unknown;
	}

	getChapterPage(): Page {
		return {
			breadcrumbBar: document.querySelector('.breadcrumb'),
			title: document.querySelector('h1.chapter-title')?.textContent,
			mainSection: cleanContentElement(document.querySelector<HTMLElement>('.chapter-content')!),
			navigationBar: queryNavLinks({
				prev: '.chapter-nav .nav-prev > a',
				info: '.chapter-nav .nav-center > a',
				next: '.chapter-nav .nav-next > a'
			})
		};
	}
}
