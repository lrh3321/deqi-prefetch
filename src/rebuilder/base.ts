import {
	fetchChaperFragmentPage,
	isHostEndsWith,
	nextAnchor,
	pageURLFromSelector,
	paragraphsFromElement,
	rebuildChapterBody,
	rewriteNextAnchor,
	tidyStyle,
	VM_log
} from '../common';

/**
 * 页面类型
 */
export enum PageType {
	Unknown,
	Home,
	Setting,
	/**
	 * 书本详情/章节列表页
	 */
	Book,
	/**
	 * 专门的索引页
	 */
	Index,
	/**
	 * 章节页
	 */
	Chapter,
	/**
	 * 章节页（非章节首页）
	 */
	ChapterNext
}

export abstract class AbstractRebuilder {
	/**
	 * 当前站点匹配的域名后缀列表
	 */
	protected readonly domains: readonly string[] = [];

	/**
	 * 重构章节页后是否自动清理原站点外部样式表
	 */
	protected readonly tidyChapterStyle: boolean = true;

	/**
	 * 是否能处理当前页面
	 */
	public canHandle(): boolean {
		return isHostEndsWith(...this.domains);
	}

	/**
	 * 页面类型
	 */
	public abstract getPageType(): PageType;

	abstract getChapterPage(): Page;

	protected async handleChapterPage() {
		const page = this.getChapterPage();
		rebuildChapterBody(page);
		if (this.tidyChapterStyle) {
			tidyStyle();
		}
	}

	protected async handleBookPage() {}
	protected async handleIndexPage() {}
	protected async handleSettingPage() {}
	protected async afterRebuilt() {}

	/**
	 * rebuild 重构页面
	 */
	public async rebuild() {
		const pt = this.getPageType();
		VM_log('PageType:', pt);
		if (pt === PageType.Chapter) {
			await this.handleChapterPage();
			await this.afterRebuilt();
		} else if (pt === PageType.Book) {
			await this.handleBookPage();
		} else if (pt === PageType.Index) {
			await this.handleIndexPage();
		} else if (pt === PageType.Setting) {
			await this.handleSettingPage();
		}
	}
}

/**
 * 处理章节可能被分页的站点
 */
export abstract class AbstractPartedRebuilder extends AbstractRebuilder {
	/**
	 * 章节正文容器选择器
	 */
	protected abstract readonly contentSelector: string;

	/**
	 * 分页/下一章链接选择器（可选，提供后可自动解析与改写链接）
	 */
	protected readonly nextLinkSelector?: string;

	protected getContentElement(root: ParentNode = document): HTMLElement | null {
		return root.querySelector<HTMLElement>(this.contentSelector);
	}

	protected override async handleChapterPage() {
		let nextURL = this.parseFragmentPageURL(document);
		let fetchedFragment = false;
		let counter = 0;
		while (nextURL.next && counter < 20) {
			counter++;
			fetchedFragment = true;
			nextURL = await fetchChaperFragmentPage(nextURL.next, async (doc) => {
				const p = await this.parseFragmentPage(doc);
				VM_log('FragmentPage:', p);
				this.handleNextPage(doc, p);
				return p;
			});
		}
		if (nextURL.nextChapter) {
			this.rewriteNextChapterLink(nextURL.nextChapter);
		} else if (fetchedFragment) {
			this.removeNextPageLink();
		}
		await super.handleChapterPage();
	}

	protected parseFragmentPageURL(doc: Document): PageURL {
		if (this.nextLinkSelector) {
			return pageURLFromSelector(doc, this.nextLinkSelector);
		}
		return {};
	}

	protected async parseFragmentPage(doc: Document): Promise<FragmentPage> {
		const paragraphs = paragraphsFromElement(this.getContentElement(doc));
		return {
			...this.parseFragmentPageURL(doc),
			paragraphs
		};
	}

	/**
	 * handleNextPage 处理下一页信息
	 */
	protected handleNextPage(_doc: Document, page: FragmentPage): void {
		if (page.paragraphs.length > 0) {
			this.getContentElement(document)?.append(...page.paragraphs);
		}
	}

	/**
	 * 更新下一章的链接
	 * @param href 下一章的 URL
	 */
	protected rewriteNextChapterLink(href: string): void {
		if (this.nextLinkSelector) {
			rewriteNextAnchor(this.nextLinkSelector, href);
		}
	}

	/**
	 * 当最后一章存在分页且已无下一章时，移除残留的“下一页”链接
	 */
	protected removeNextPageLink(): void {
		if (this.nextLinkSelector) {
			nextAnchor(document, this.nextLinkSelector)?.remove();
		}
	}
}
