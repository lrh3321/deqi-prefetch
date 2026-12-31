import { GM_xmlhttpRequest } from '$';
import {
	buildArticleRoot,
	cleanContentElement,
	createChapterList,
	createSettingForm,
	isHostEndsWith,
	navLinksFromSelector,
	paragraphsFromElement,
	queryNavLinks,
	refreshInterval,
	registerSettingTabCommand,
	VM_log
} from '../common';
import { AbstractPartedRebuilder, PageType } from './base';

async function fetchParagraphsFallback(href: string): Promise<HTMLParagraphElement[]> {
	const u = new URL(href, location.href);
	// /52/4662012-2.html
	const segments = u.pathname.split(/[/\-.]/).filter((s) => s.length > 0 && s !== 'html');
	const url = new URL(
		`/i/a.aspx?id=${segments[1]}&p=${segments[2]}&bid=${segments[0]}`,
		location.href
	).toString();

	return new Promise<HTMLParagraphElement[]>((resolve, reject) => {
		GM_xmlhttpRequest({
			method: 'GET',
			url,
			onload: (response) => {
				const parser = new DOMParser();
				const s = response.responseText.replace('document.write("', '').replace('");', '');
				const realDoc = parser.parseFromString(s, 'text/html');
				resolve(paragraphsFromElement(realDoc.body));
			},
			onerror: (response) => {
				VM_log(['fetchChaperFragmentPage error', response]);
				reject(response);
			},
			ontimeout: () => {
				VM_log('fetchChaperFragmentPage timeout');
				reject('timeout');
			}
		});
	});
}

export class Deqi extends AbstractPartedRebuilder {
	protected override readonly tidyChapterStyle = false;
	protected readonly contentSelector = 'div.container .con';
	protected override readonly nextLinkSelector = 'div.container div.prenext a';

	public override canHandle(): boolean {
		const { hostname } = location;
		return (
			isHostEndsWith('shudugu.org') || hostname.includes('sudugu') || hostname.includes('deqixs')
		);
	}

	public getPageType(): PageType {
		registerSettingTabCommand('/history.html#script-setting');
		const { pathname } = location;
		if (pathname === '/history.html' || pathname.endsWith('.aspx')) {
			return PageType.Setting;
		} else if (pathname.startsWith('/xiaoshuo/') || /^\/\d+\/(p-\d+\.html)?$/.test(pathname)) {
			return PageType.Book;
		} else if (pathname.endsWith('.html')) {
			return PageType.Chapter;
		}
		return PageType.Unknown;
	}

	protected override async parseFragmentPage(doc: Document): Promise<FragmentPage> {
		const page = await super.parseFragmentPage(doc);
		if (page.paragraphs.length === 0) {
			page.paragraphs = await fetchParagraphsFallback(doc.documentElement.dataset.src!);
		}
		return page;
	}

	getChapterPage(): Page {
		const breadcrumbBar = document.querySelector('div.container > div.submenu h1') || undefined;
		const title = breadcrumbBar
			?.querySelector('a:last-child')
			?.nextSibling?.textContent?.replace(/(^ > |（\d+ \/ \d+）$)/g, '');

		const mainSection = cleanContentElement(this.getContentElement()!, {
			removeParagraphKeywords: ['官方纸飞机', '完整章节'],
			beforeDisguise: (con) => {
				if (title) {
					const firstParagraph = con.querySelector('p');
					const re = /[()（）\s]/g;
					if (firstParagraph?.textContent?.replace(re, '') === title.replace(re, '')) {
						firstParagraph.remove();
					}
				}
			}
		});

		return {
			breadcrumbBar,
			title,
			mainSection,
			navigationBar: navLinksFromSelector('div.prenext a')
		};
	}

	protected override async handleBookPage(): Promise<void> {
		VM_log('handleBookPage');

		const { root } = buildArticleRoot({
			mainSection: createChapterList('#list a'),
			navigationBar: queryNavLinks({
				prev: '#pages a.gl',
				jump: '#pages #pageSelect',
				next: '#pages a.gr',
				forPage: true
			})
		});
		document.getElementById('list')?.replaceWith(root);
		document.getElementById('pages')?.remove();

		const itemtxt = document.querySelector('.itemtxt')!;
		const finished = Array.from(itemtxt.querySelectorAll('p > span')).some(
			(span) => span.textContent?.trim() === '已完结'
		);
		if (finished || __LITE__) {
			return;
		}

		const title = itemtxt.querySelector('h1>a')!.textContent;
		const latestChapter = itemtxt.querySelector('ul>li>a')!.textContent;

		const current = document.createElement('p');
		current.innerText = `当前时间：${new Date().toTimeString()}`;
		itemtxt.appendChild(current);

		document.title = `${title} - ${latestChapter}`;

		if (refreshInterval > 0) {
			const next = document.createElement('p');
			next.innerText = `刷新时间：${new Date(Date.now() + refreshInterval).toTimeString()}`;
			itemtxt.appendChild(next);

			setTimeout(() => {
				location.reload();
			}, refreshInterval);
		}
	}

	protected override async handleSettingPage(): Promise<void> {
		VM_log('handleSettingPage');
		const container = document.querySelector('div.container')!;
		container.appendChild(createSettingForm());
	}
}
