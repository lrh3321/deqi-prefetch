import {
	cleanContentElement,
	createSettingForm,
	NAV_LINK_IDS,
	queryNavLinks,
	rebuildIndexPage,
	registerSettingTabCommand
} from '../common';
import { AbstractRebuilder, PageType } from './base';

function mountBookSettingForm() {
	const settingForm = createSettingForm();
	const articleMain = document.createElement('div');
	articleMain.id = 'article_main';
	articleMain.classList.add('container');
	const container = document.querySelector('.wrap_bg')!;
	articleMain.appendChild(settingForm);
	container.appendChild(articleMain);
}

/**
 * 错层小说
 */
export class Cuoceng extends AbstractRebuilder {
	protected override readonly domains = ['cuoceng.org', 'cuoceng.com'];

	public getPageType(): PageType {
		const segments = location.pathname.split('/').filter(Boolean);
		switch (segments.length) {
			case 0:
				document.body.style.flexDirection = 'column';
				break;
			case 2:
				// /book/b5dd4ab4-6131-4867-9d80-d81ef7bcfe28.html
				mountBookSettingForm();
				return PageType.Book;
			case 3:
				if (location.pathname.startsWith('/book/chapter/')) {
					registerSettingTabCommand(location.pathname.replace('/book/chapter/', '/book/'));
					return PageType.Index;
				}
				registerSettingTabCommand(location.pathname.replace(/\/[\d\w-]+\.html/, '.html'));
				return PageType.Chapter;
			case 4:
				// /book/chapter/b5dd4ab4-6131-4867-9d80-d81ef7bcfe28/2.html
				return PageType.Index;
			default:
				break;
		}
		return PageType.Unknown;
	}

	getChapterPage(): Page {
		return {
			breadcrumbBar: document.querySelector('.breadcrumb'),
			title: document.querySelector('body > div.container > div > div > h1')?.textContent,
			mainSection: cleanContentElement(document.getElementById('content')!),
			navigationBar: queryNavLinks(NAV_LINK_IDS)
		};
	}

	protected override async handleIndexPage(): Promise<void> {
		rebuildIndexPage({
			chapterSelector: '#allchapter a',
			prev: '#linkPrev',
			jump: '#linkIndex',
			next: '#linkNext',
			stripJumpAttrs: true
		});
	}
}
