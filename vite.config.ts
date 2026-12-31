import { defineConfig } from 'vite-plus';
import monkey from 'vite-plugin-monkey';
import type { MonkeyOptions } from 'vite-plugin-monkey';

const monkeyOption: MonkeyOptions = {
	entry: 'src/main.ts',
	userscript: {
		name: 'Deqi Prefech',
		namespace: 'https://greasyfork.org/zh-CN/users/14997-lrh3321',
		homepageURL: 'https://greasyfork.org/zh-CN/scripts/537588-deqi-prefech',
		updateURL: 'https://update.greasyfork.org/scripts/537588/Deqi%20Prefech.user.js',
		downloadURL: 'https://update.greasyfork.org/scripts/537588/Deqi%20Prefech.user.js',
		source: 'https://github.com/lrh3321/deqi-prefetch',
		supportURL: 'https://github.com/lrh3321/deqi-prefetch/issues',
		version: '2026-11-270',
		description:
			'得奇小说网, biqu33.cc, ddxiaoshuo.cc, cuoceng.com 看单个章节免翻页，把小说伪装成代码',
		author: 'LRH3321',
		license: 'MIT',
		tag: ['novels'],
		icon: 'https://www.suduguu.com/favicon.ico',
		require: [
			'https://cdn.jsdelivr.net/npm/prismjs@1.30.0/prism.min.js',
			'https://cdn.jsdelivr.net/npm/prismjs@1.30.0/plugins/match-braces/prism-match-braces.min.js',
			'https://cdn.jsdelivr.net/npm/prismjs@1.30.0/plugins/line-numbers/prism-line-numbers.min.js'
		],
		match: [
			'*://*.shudugu.org/*',
			'*://*.sudugu.cc/*',
			'*://*.suduguu.com/*',
			'*://*.sudugu.org/*',
			'*://*.deqixs.org/*',
			'*://*.deqixs.com/pifu/',
			'*://*.deqixs.com/xiaoshuo/*/*.html',
			'*://*.deqixs.com/xiaoshuo/*/',
			'*://*.kudushu.org/*',
			'*://*.boluomao1.com/book/*',
			'*://*.boluomao1.com/read/*',
			'*://*.yxshufang.com/book/*',
			'*://*.biqu33.cc/*',
			'*://*.beqg.cc/*',
			'*://*.ddxiaoshuo.cc/*',
			'*://*.cuoceng.com/*',
			'*://*.cuoceng.org/*',
			'*://*.dmxs2.com/book/*',
			'*://*.wanbenshenzhan.com/*',
			'*://*.81ksw.com/index/*',
			'*://*.81ksw.com/read/*',
			'*://*.bishuxsw.com/book/*',
			'*://*.piaohuaxs.com/book/*',
			'*://*.96cbtxt.com/book/*',
			'*://*.202book.com/book/*',
			'*://*.aideao.com/*',
			'*://*.uukan.org/book/*',
			'*://*.uukan.org/chapter/*'
		],
		connect: ['self'],
		grant: [
			'GM_addElement',
			'GM_addStyle',
			'GM_getResourceURL',
			'GM_getValue',
			'GM_info',
			'GM_log',
			'GM_openInTab',
			'GM_registerMenuCommand',
			'GM_setValue',
			'GM_xmlhttpRequest'
		],
		'run-at': 'document-end'
	}
};

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
	if (command === 'build' && mode.includes('lite')) {
		// monkeyOption.build = {
		// 	fileName: 'deqi-prefetch-lite.user.js'
		// };
		monkeyOption.scriptFile = 'deqi-prefetch-lite.user.js';
		if (monkeyOption.userscript) {
			monkeyOption.userscript.name = 'Deqi Prefech Lite';
			monkeyOption.userscript.require = undefined;
			if (mode.includes('vconsole')) {
				monkeyOption.userscript.connect = ['self', 'cdn.jsdelivr.net'];
			}
		}
	}
	return {
		define: {
			__LITE__: mode.includes('lite'),
			__VSCONSOLE__: mode.includes('vconsole')
		},
		lint: { options: { typeAware: true, typeCheck: true }, ignorePatterns: ['dist/**'] },
		fmt: {
			useTabs: true,
			singleQuote: true,
			trailingComma: 'none',
			printWidth: 100,
			sortPackageJson: false,
			ignorePatterns: ['*.user.js']
		},
		build: {
			emptyOutDir: false
		},
		plugins: [monkey(monkeyOption)]
	};
});
