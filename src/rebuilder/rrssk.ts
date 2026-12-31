import { cleanContentElement, navLinksFromSelector } from '../common';
import { AbstractPartedRebuilder, PageType } from './base';

// https://www.rrssk.com/
// 可乐小说的搜索服务
//
// https://www.bishuxsw.com/
// https://www.202book.com/
// https://www.piaohuaxs.com/
// https://www.96cbtxt.com/
export class RRSSK extends AbstractPartedRebuilder {
	protected override readonly domains = [
		'96cbtxt.com',
		'202book.com',
		'bishuxsw.com',
		'piaohuaxs.com'
	];
	protected readonly contentSelector = '.content';
	protected override readonly nextLinkSelector = '.readPage a, a.btnBlack';

	public getPageType(): PageType {
		// https://www.202book.com/book/2CTS.html
		// https://www.202book.com/book/2CTS-125.html
		// https://www.202book.com/book/2CTS-125-2.html
		switch (location.pathname.split('-').length) {
			case 1:
				return PageType.Book;
			case 2:
				return PageType.Chapter;
			case 3:
				return PageType.ChapterNext;
			default:
				return PageType.Unknown;
		}
	}

	getChapterPage(): Page {
		return {
			breadcrumbBar: document.querySelector('.position, .top > .conL'),
			title: document.querySelector('h1.title')?.textContent,
			mainSection: cleanContentElement(this.getContentElement()!),
			navigationBar: navLinksFromSelector(this.nextLinkSelector)
		};
	}
}
