export {
	buildArticleRoot,
	createChapterList,
	createChapterListRoot,
	disguiseParagraphs,
	ensureDoc,
	fetchChaperFragmentPage,
	freezePage,
	isInIframe,
	paragraphsFromElement,
	rebuildChapterBody,
	releaseCopy,
	tidyStyle,
	VM_log
} from './utils';
export {
	createSettingForm,
	refreshInterval,
	registerSettingTabCommand,
	setDefaultStyle,
	showConfigDialog
} from './config';
export {
	canvasToImage,
	cleanContentElement,
	isHostEndsWith,
	mergeCanvases,
	NAV_LINK_IDS,
	NAV_URL_IDS,
	navLinksFromSelector,
	nextAnchor,
	observeAndRemovePlainDivs,
	pageURLFromSelector,
	queryNavLinks,
	rebuildIndexPage,
	replaceWithChapterList,
	replaceWithNextAnchor,
	rewriteNextAnchor,
	sanitizeAnchor,
	stripElementAttrs
} from './dom';
export type { CleanContentOptions, IndexPageOptions, NavSelectors } from './dom';
