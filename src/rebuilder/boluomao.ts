import {
	buildArticleRoot,
	cleanContentElement,
	createChapterListRoot,
	navLinksFromSelector,
	observeAndRemovePlainDivs,
	replaceWithChapterList
} from '../common';
import { AbstractPartedRebuilder, PageType } from './base';

export class Boluomao extends AbstractPartedRebuilder {
	protected override readonly domains = ['boluomao1.com', 'yxshufang.com'];
	protected readonly contentSelector = '.content';
	protected override readonly nextLinkSelector = '.readPage a';

	public getPageType(): PageType {
		const { pathname, search, hash } = location;
		if (/\/book\/[^/]+/.test(pathname)) {
			if (/-\d+\.html/.test(pathname)) {
				return search.includes('p=') ? PageType.ChapterNext : PageType.Chapter;
			}
			if (hash === '#chapters' && search.includes('cp=')) {
				return PageType.Index;
			}
			return PageType.Book;
		} else if (/\/read\/[^/]+\/[^/]+/.test(pathname)) {
			return search.includes('p=') ? PageType.ChapterNext : PageType.Chapter;
		}
		return PageType.Unknown;
	}

	protected override async parseFragmentPage(doc: Document): Promise<FragmentPage> {
		const con = this.getContentElement(doc);
		con?.querySelectorAll('p').forEach((p) => {
			if (p.dataset.obf && !p.textContent.trim()) {
				p.append(this.decode(p.dataset.obf));
			}
		});
		return super.parseFragmentPage(doc);
	}

	getChapterPage(): Page {
		const mainSection = cleanContentElement(this.getContentElement()!);
		const titleEl = document.querySelector('h1.title');
		titleEl?.querySelector('.pageLabel')?.remove();

		return {
			breadcrumbBar: document.querySelector('.position'),
			title: titleEl?.textContent,
			mainSection,
			navigationBar: navLinksFromSelector(this.nextLinkSelector)
		};
	}

	protected override async afterRebuilt() {
		observeAndRemovePlainDivs();
	}

	protected override async handleBookPage(): Promise<void> {
		replaceWithChapterList('.latestChapBox', '.latestChapList li a', { autoWidth: true });
		replaceWithChapterList('#chapters', '#chapters li a', { autoWidth: true });
	}

	protected override async handleIndexPage(): Promise<void> {
		const mainSection = createChapterListRoot('#chapters li a');
		const { root, main } = buildArticleRoot({
			mainSection,
			navigationBar: {
				jump: document.querySelector('#chapters .page-range-list'),
				forPage: true
			}
		});
		main.id = 'chapters';
		main.remove();
		document.getElementById('chapters')?.remove();
		document.querySelector('.bgCon')?.remove();
		document.querySelector('.wrap')?.append(main, root);
	}

	private decode(s: string): string {
		const raw = atob(s);
		const bytes = new Uint8Array(raw.length);
		for (let i = 0; i < raw.length; i++) {
			bytes[i] = raw.charCodeAt(i) ^ ((i % 127) + 1);
		}
		return new TextDecoder('utf-8').decode(bytes);
	}
}
