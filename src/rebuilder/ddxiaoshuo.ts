import { cleanContentElement, createSettingForm, NAV_URL_IDS, queryNavLinks } from '../common';
import { AbstractPartedRebuilder, PageType } from './base';

function cleanBookPage() {
	const articleMain = document.createElement('div');
	articleMain.id = 'ss-reader-main';

	Array.from(document.body.querySelectorAll('.container')).forEach((container) => {
		container.className = '';
		articleMain.appendChild(container);
	});
	document.body.appendChild(articleMain);

	Array.from(document.body.children)
		.filter((it) => it.id !== 'ss-reader-main')
		.forEach((it) => it.remove());
}

/**
 * 顶点小说
 */
export class DDxs extends AbstractPartedRebuilder {
	protected override readonly domains = ['ddxiaoshuo.cc'];
	protected readonly contentSelector = '#article';
	protected override readonly nextLinkSelector = '#next_url';

	public getPageType(): PageType {
		document.body.style.display = 'flex';
		document.body.style.justifyContent = 'center';

		const segments = location.pathname.split('/').filter(Boolean);
		const lastSegment = segments[segments.length - 1];
		switch (segments.length) {
			case 0:
				document.body.style.flexDirection = 'column';
				break;
			case 1:
				return location.pathname === '/history.html' ? PageType.Setting : PageType.Book;
			case 2:
				return /[\d\w]+_\d+$/.test(lastSegment) ? PageType.ChapterNext : PageType.Chapter;
			default:
				break;
		}
		return PageType.Unknown;
	}

	getChapterPage(): Page {
		return {
			breadcrumbBar: document.querySelector('.info-title'),
			title: document.title.split('-').shift(),
			mainSection: cleanContentElement(this.getContentElement()!, { unwrapTag: 'ARTICLE' }),
			navigationBar: queryNavLinks(NAV_URL_IDS)
		};
	}

	protected override async handleBookPage() {
		cleanBookPage();
	}

	protected override async handleSettingPage() {
		const articleMain = document.getElementById('ss-reader-main')!;
		articleMain.appendChild(createSettingForm());
	}
}
