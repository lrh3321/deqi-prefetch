// ==UserScript==
// @name         Deqi Prefech
// @namespace    https://greasyfork.org/zh-CN/users/14997-lrh3321
// @version      2026-11-270
// @author       LRH3321
// @description  得奇小说网, biqu33.cc, ddxiaoshuo.cc, cuoceng.com 看单个章节免翻页，把小说伪装成代码
// @license      MIT
// @icon         https://www.suduguu.com/favicon.ico
// @homepageURL  https://greasyfork.org/zh-CN/scripts/537588-deqi-prefech
// @source       https://github.com/lrh3321/deqi-prefetch
// @supportURL   https://github.com/lrh3321/deqi-prefetch/issues
// @downloadURL  https://update.greasyfork.org/scripts/537588/Deqi%20Prefech.user.js
// @updateURL    https://update.greasyfork.org/scripts/537588/Deqi%20Prefech.user.js
// @match        *://*.shudugu.org/*
// @match        *://*.sudugu.cc/*
// @match        *://*.suduguu.com/*
// @match        *://*.sudugu.org/*
// @match        *://*.deqixs.org/*
// @match        *://*.deqixs.com/pifu/
// @match        *://*.deqixs.com/xiaoshuo/*/*.html
// @match        *://*.deqixs.com/xiaoshuo/*/
// @match        *://*.kudushu.org/*
// @match        *://*.boluomao1.com/book/*
// @match        *://*.boluomao1.com/read/*
// @match        *://*.yxshufang.com/book/*
// @match        *://*.biqu33.cc/*
// @match        *://*.beqg.cc/*
// @match        *://*.ddxiaoshuo.cc/*
// @match        *://*.cuoceng.com/*
// @match        *://*.cuoceng.org/*
// @match        *://*.dmxs2.com/book/*
// @match        *://*.wanbenshenzhan.com/*
// @match        *://*.81ksw.com/index/*
// @match        *://*.81ksw.com/read/*
// @match        *://*.bishuxsw.com/book/*
// @match        *://*.piaohuaxs.com/book/*
// @match        *://*.96cbtxt.com/book/*
// @match        *://*.202book.com/book/*
// @match        *://*.aideao.com/*
// @match        *://*.uukan.org/book/*
// @match        *://*.uukan.org/chapter/*
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/prism.min.js
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/plugins/match-braces/prism-match-braces.min.js
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/plugins/line-numbers/prism-line-numbers.min.js
// @tag          novels
// @connect      self
// @grant        GM_addElement
// @grant        GM_addStyle
// @grant        GM_getResourceURL
// @grant        GM_getValue
// @grant        GM_info
// @grant        GM_log
// @grant        GM_openInTab
// @grant        GM_registerMenuCommand
// @grant        GM_setValue
// @grant        GM_xmlhttpRequest
// @run-at       document-end
// ==/UserScript==

(function(_rt) {
	"use strict";
	_rt.css(":root{--card-shadow:0 1px 2px #0000000a, 0 10px 30px #0000000f}[data-comment=normal] span.token.comment{font-style:normal}img[alt],.menu,.header p,h2:not(.bookname) a,div.footer,div.container>ul.list{display:none!important}h2.op a{display:block}body>div.container,body>div.header,#article_main,#ss-reader-main{width:min(calc(100svw - 1em), var(--container-width,\"1200px\"))}span.token.comment{font-family:var(--novel-font-family)!important}body{--primary-color:black;--primary-bg-color:#f5f2f0;--secondary-color:gray;background:var(--primary-bg-color)}img{visibility:hidden}details#script-setting>summary,form{color:var(--primary-color)}details#script-setting>summary{font-size:x-large;font-weight:700}form fieldset{margin-inline:2px;border:2px groove gray;border-image:initial;min-inline-size:min-content;margin-top:1rem;margin-bottom:1rem;padding-block:.35em .625em;padding-inline:.75em;display:block}form fieldset>div{flex-wrap:wrap;gap:.5rem;display:flex}fieldset label{white-space:nowrap;gap:.4rem;width:fit-content;display:flex}@media (orientation:portrait){fieldset label{flex-wrap:wrap;width:100%}}label input{border:1px solid var(--lightningcss-light,#767676)var(--lightningcss-dark,#858585);max-width:75svw;padding-left:.5rem}editable-list li{align-items:baseline;width:fit-content;height:fit-content;display:flex}editable-list figure{margin:0}editable-list figcaption{-webkit-backdrop-filter:contrast(120%);backdrop-filter:contrast(120%);text-align:end}editable-list .icon{cursor:pointer;border:none;font-size:1.8rem}editable-list textarea{border-radius:.75rem;width:95%;padding-block:.25rem;padding-inline:.75rem}editable-list ul{flex-wrap:wrap;justify-content:flex-start;column-gap:1rem;max-width:80svw;display:flex}#header,#main .container-fluid,#article_main .row,body>[id][style]:not(#gmenu),body>[style*=display]:not(#gmenu),body>[style*=position\\:fixed]{display:none!important}#article_main{background:0 0}#article_main #page-links a,#article_main #page-links span{text-align:center;background:#1a73e8;width:28px;height:28px;margin-right:10px;padding:1px 10px;line-height:25px;display:inline-block;color:#fff!important;text-decoration:none!important}#article_main #page-links span{background:#ccc}#main a[role=button]{color:#555}#main a[role=button]:hover{color:#fa2080;text-decoration:none}#ss-reader-main,.info-title{border-width:0;background-color:#0000!important}#ss-reader-main .info-commend,#ss-reader-main .reader-hr,#ss-reader-main .readSet,#ss-reader-main .info-chapters-title,#ss-reader-main h1,body.read_style_1 .header,body.read_style_1 #showDetail,#readcontent .textbox.cf,body.read_style_1 .textinfo{display:none!important}@media screen and (width<=1200px){#list.dir{width:calc(100svw - 30px);margin:0}#list.dir ul li{float:left;width:33%}.container .itemtxt{float:unset;padding-right:unset;width:unset}}#captcha-form>div.ui-image>img#ui-captcha-image{visibility:visible!important;display:inline!important}.urn-float{display:none!important}body:has(.article-root){--primary-color:#2b2b2b;--primary-bg-color:#f3efe8;--secondary-color:#9b9184;--card-bg-color:#fffdf8;--accent-color:#a4774b;--separator-color:color-mix(in srgb, var(--secondary-color) 25%, transparent);--novel-line-height:1.9;--novel-para-spacing:.9em;min-height:100svh;color:var(--primary-color);background-color:color-mix(in srgb, var(--primary-bg-color) 82%, var(--secondary-color) 18%);margin:0}.article-root{width:min(100svw, var(--container-width,1200px));color:var(--primary-color);text-align:start;margin-inline:auto;padding-bottom:1.5rem}.article-root>header{opacity:.75;border-bottom:1px solid var(--separator-color);background-color:color-mix(in srgb, var(--primary-bg-color) 90%, var(--primary-color) 10%);margin-top:.5rem;padding-inline:1rem;line-height:2rem}.article-root>header:empty{display:none}.article-root .breadcrumb{flex-wrap:wrap;gap:.4rem 1rem;margin-inline:auto;padding-inline:0;list-style:none}.article-root .breadcrumb,.article-root .breadcrumb a{color:var(--secondary-color);background-color:#0000;flex-wrap:wrap;align-items:center;gap:.4rem;margin:0;display:flex}.article-root .breadcrumb li{text-wrap:nowrap;text-overflow:ellipsis;list-style-type:none;overflow-x:hidden}.article-root .breadcrumb li[aria-hidden]{opacity:.5}.article-root .breadcrumb a:hover{opacity:.6;text-decoration:underline}.article-root>main{min-height:0}.article-root article{background:var(--card-bg-color);border:1px solid var(--separator-color);box-shadow:var(--card-shadow);border-radius:.9rem;margin-block:1rem;margin-inline:auto;padding:clamp(1rem,3.5vw,2rem) clamp(1rem,4vw,2.5rem) 2.5rem}.article-root .article-title{border-bottom:1px dashed var(--separator-color);white-space:nowrap;text-overflow:ellipsis;min-width:0;max-width:100%;margin-bottom:1rem;padding-bottom:.75rem;font-size:clamp(1.3rem,4.5vw,1.7rem);font-weight:700;line-height:1.4;display:block;overflow:hidden}.article-root .article-title code{background-color:#0000}.article-root section.img-container{flex-direction:column;display:flex}.article-root section.img-container img{visibility:initial;border-radius:.5rem;width:100%}.article-root section p{text-indent:2em;margin:0 0 var(--novel-para-spacing,.9em);line-height:var(--novel-line-height,1.9);letter-spacing:.015em;color:var(--primary-color);overflow-wrap:anywhere;word-break:break-word;font-size:1.0625rem}.article-root pre{tab-size:4;text-indent:0;color:var(--primary-color);background:color-mix(in srgb, var(--primary-bg-color) 45%, var(--card-bg-color) 55%);border:1px solid var(--separator-color);border-radius:.6rem;margin-block:.5rem;padding:1rem 1.25rem;font-family:ui-monospace,SF Mono,Cascadia Code,JetBrains Mono,Menlo,Consolas,Courier New,monospace;font-size:.875rem;line-height:1.75;overflow-x:auto}.article-root pre code{text-indent:0;white-space:inherit;display:block}.article-root pre.line-numbers .line-numbers-rows{border-right-color:var(--separator-color)}.article-root>footer{opacity:.9;padding-block:.5rem;line-height:2rem}.article-root .article-nav{background-color:lch(from var(--primary-bg-color) l c h / .8);border:1px solid var(--separator-color);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);border-radius:999px;flex-wrap:wrap;justify-content:center;justify-self:center;gap:.4rem;width:fit-content;margin-inline:auto;padding:.35rem;display:flex}.article-root .article-nav a,.article-root .article-nav span{color:var(--secondary-color);background-color:#0000;border-radius:999px;padding:.35rem 1rem;text-decoration:none;transition:background-color .15s,color .15s}.article-root .article-nav a:hover{background-color:var(--accent-color);color:#fff}.article-root .article-nav span.cur{color:var(--fab-accent);background-color:var(--primary-bg-color)}.article-root .article-nav select{appearance:none;border:1px solid var(--separator-color);max-width:min(16rem,55svw);color:var(--primary-color);font:inherit;line-height:inherit;text-align:center;text-overflow:ellipsis;white-space:nowrap;cursor:pointer;background-color:#0000;background-image:linear-gradient(45deg, transparent 50%, var(--secondary-color) 50%), linear-gradient(135deg, var(--secondary-color) 50%, transparent 50%);background-position:calc(100% - 1.05rem),calc(100% - .75rem);background-repeat:no-repeat;background-size:.3rem .3rem,.3rem .3rem;border-radius:999px;padding:.35rem 2rem .35rem 1rem;transition:background-color .15s,border-color .15s,color .15s}.article-root .article-nav select:hover{background-color:var(--accent-color);color:#fff;background-image:linear-gradient(45deg,#0000 50%,#fff 50%),linear-gradient(135deg,#fff 50%,#0000 50%);border-color:#0000}.article-root .article-nav select:focus-visible{outline:2px solid var(--accent-color);outline-offset:2px}.article-root .article-nav select:disabled{opacity:.5;cursor:not-allowed}.article-root hr{background:linear-gradient(90deg, transparent, var(--secondary-color) 20%, var(--secondary-color) 80%, transparent);opacity:.4;border:0;width:100%;height:1px;margin-block:0}body[data-theme=dark] .article-root section.img-container img{filter:invert(90%)}@media (orientation:landscape){.article-root section.img-container{align-items:center}.article-root section.img-container img{max-width:35rem}}body[hidden]{display:none!important}@media (prefers-color-scheme:dark){body:has(.article-root){--primary-color:#d7d3cb;--primary-bg-color:#1c1b19;--secondary-color:#8d8577;--card-bg-color:#262420;--accent-color:#c08d5e;background-color:color-mix(in srgb, var(--primary-bg-color) 82%, var(--secondary-color) 18%)}.article-root section.img-container img{filter:invert(90%)}}body[data-theme=dark]:has(.article-root){--primary-color:#d7d3cb;--primary-bg-color:#1c1b19;--secondary-color:#8d8577;--card-bg-color:#262420;--accent-color:#c08d5e;background-color:color-mix(in srgb, var(--primary-bg-color) 82%, var(--secondary-color) 18%)}body[data-theme=light]:has(.article-root){--primary-color:#2b2b2b;--primary-bg-color:#f3efe8;--secondary-color:#9b9184;--card-bg-color:#fffdf8;--accent-color:#a4774b;background-color:color-mix(in srgb, var(--primary-bg-color) 82%, var(--secondary-color) 18%)}body:has(.article-root):before{content:\"\";z-index:9999;background-color:var(--accent-color,#a4774b);transform-origin:0;width:100%;height:3px;animation:linear both deqi-read-progress;animation-timeline:scroll();animation-range:0 100%;position:fixed;top:0;left:0;transform:scaleX(0)}@keyframes deqi-read-progress{0%{transform:scaleX(0)}to{transform:scaleX(1)}}");
	_rt.css("*{box-sizing:border-box;margin:0;padding:0}.chapter-list{background-color:var(--card-bg-color);border:1px solid var(--separator-color);width:100%;min-width:0;max-width:1200px;box-shadow:var(--card-shadow);border-radius:12px;grid-template-columns:1fr;gap:10px;margin:0 auto;padding:16px;display:grid}.chapter-list>details{border:1px solid var(--separator-color);background-color:color-mix(in srgb, var(--primary-bg-color) 45%, var(--card-bg-color) 55%);border-radius:10px;grid-column:1/-1;min-width:0;padding:8px}.chapter-list>details>summary{cursor:pointer;color:var(--accent-color);-webkit-user-select:none;user-select:none;white-space:nowrap;text-overflow:ellipsis;border-radius:8px;width:100%;min-width:0;max-width:100%;padding:8px 12px;font-size:15px;font-weight:600;list-style:none;transition:background-color .15s;display:block;overflow:hidden}.chapter-list>details>summary:hover{background-color:color-mix(in srgb, var(--accent-color) 12%, transparent)}.chapter-list>details>summary:before{content:\"\";border-top:.32em solid var(--accent-color);vertical-align:middle;border-left:.32em solid #0000;border-right:.32em solid #0000;width:0;height:0;margin-right:.5em;transition:transform .15s;display:inline-block}.chapter-list>details>summary::-webkit-details-marker{display:none}.chapter-list>details[open]>summary:before{transform:rotate(180deg)}.chapter-list>details>a{min-width:0;color:var(--primary-color);font-size:14px;line-height:var(--novel-line-height,1.9);white-space:nowrap;text-overflow:ellipsis;border:1px solid #0000;border-radius:8px;padding:10px 14px;text-decoration:none;transition:background-color .15s,color .15s,border-color .15s;display:block;overflow:hidden}.chapter-list>details>a:hover{background-color:color-mix(in srgb, var(--accent-color) 12%, transparent);color:var(--accent-color);border-color:color-mix(in srgb, var(--accent-color) 30%, transparent)}@media (width<=640px){.chapter-list{gap:8px;padding:12px}.chapter-list>details{padding:6px}.chapter-list>details>summary{font-size:14px}.chapter-list>details>a{padding:9px 12px;font-size:13px}}@media (width>=768px){.chapter-list>details{grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:4px 6px;display:grid}.chapter-list>details>summary{grid-column:1/-1}.chapter-list>details::details-content{grid-column:1/-1;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:4px 6px;display:grid}}");
	_rt.css(":root{--fab-accent:#a4774b;--fab-bg:#f3efe8}body[data-theme=dark]{--fab-accent:#c08d5e;--fab-bg:#262420}#deqi-fab{z-index:2147483000;align-items:flex-end;gap:.6rem;display:flex;position:fixed;bottom:1.75rem;right:1.25rem}#deqi-fab .fab-menu{pointer-events:none;flex-direction:column;align-items:flex-end;gap:.5rem;transition:opacity .18s,transform .18s;display:none;transform:translateY(.5rem)}#deqi-fab.open .fab-menu{pointer-events:auto;display:flex;transform:translateY(0)}#deqi-fab .fab-menu button{border:1px solid color-mix(in srgb, var(--fab-accent) 25%, transparent);background:color-mix(in srgb, var(--fab-bg) 88%, white);color:var(--primary-color,#2b2b2b);cursor:pointer;white-space:nowrap;border-radius:999px;align-items:center;gap:.4rem;padding:.45rem .9rem;font-size:.9rem;transition:background-color .15s,transform .1s;display:inline-flex;box-shadow:0 3px 10px #0000002e}#deqi-fab .fab-menu button:hover{background:var(--fab-accent);color:#fff}#deqi-fab .fab-menu button:active{transform:scale(.95)}#deqi-fab .fab-menu button .fab-icon{font-size:1rem;line-height:1}#deqi-fab .fab-toggle{cursor:pointer;color:#fff;background:linear-gradient(135deg, #b08968, var(--fab-accent));border:none;border-radius:50%;place-items:center;width:3.15rem;height:3.15rem;font-size:1.6rem;transition:transform .2s;display:grid;box-shadow:0 5px 16px #00000047}#deqi-fab .fab-toggle:hover{transform:scale(1.06)}#deqi-fab .fab-toggle:active{transform:scale(.94)}#deqi-settings-dialog{background:0 0;border:0;width:100vw;max-width:none;height:100dvh;max-height:none;margin:0;padding:0}#deqi-settings-dialog::backdrop{-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);background:#00000073}#deqi-settings-dialog .settings-panel{background:var(--card-bg-color,#fffdf8);width:min(90vw,40rem);max-height:88dvh;color:var(--primary-color,#2b2b2b);border:1px solid var(--separator-color,#9b918440);border-radius:.9rem;margin:5dvh auto auto;font-size:.95rem;overflow:auto;box-shadow:0 20px 60px #0000004d}#deqi-settings-dialog .settings-head{border-bottom:1px solid var(--separator-color,#9b918440);background:inherit;z-index:1;justify-content:space-between;align-items:center;padding:.9rem 1.2rem;font-size:1.05rem;font-weight:700;display:flex;position:sticky;top:0}#deqi-settings-dialog .settings-close{color:inherit;cursor:pointer;background:0 0;border:0;border-radius:.4rem;padding:.2rem .4rem;font-size:1.4rem;line-height:1}#deqi-settings-dialog .settings-close:hover{background:color-mix(in srgb, var(--primary-color) 12%, transparent)}#deqi-settings-dialog .settings-body{flex-direction:column;gap:.9rem;padding:1.1rem 1.2rem 1.4rem;display:flex}#deqi-settings-dialog .settings-row{align-items:center;gap:.6rem;display:flex}#deqi-settings-dialog .settings-row label{flex:none;min-width:4.5rem}#deqi-settings-dialog .settings-row input[type=text],#deqi-settings-dialog .settings-row input[type=number],#deqi-settings-dialog .settings-row select{border:1px solid var(--separator-color,#9b918466);background:var(--primary-bg-color,#f3efe8);min-width:0;color:inherit;border-radius:.45rem;flex:auto;padding:.4rem .6rem}#deqi-settings-dialog .settings-row input[type=range]{min-width:0;accent-color:var(--fab-accent,#a4774b);flex:auto}#deqi-settings-dialog .settings-val{text-align:right;opacity:.7;font-variant-numeric:tabular-nums;flex:0 0 2.8rem}#deqi-settings-dialog .settings-hint{opacity:.65;font-size:.82rem}#deqi-settings-dialog .settings-font-quick{flex-wrap:wrap;gap:.45rem;display:flex}#deqi-settings-dialog .settings-font-quick button{border:1px solid var(--separator-color,#9b918466);background:var(--primary-bg-color,#f3efe8);color:inherit;cursor:pointer;border-radius:.45rem;padding:.3rem .75rem;font-size:.85rem;transition:background-color .15s,color .15s,border-color .15s}#deqi-settings-dialog .settings-font-quick button:hover{border-color:var(--fab-accent,#a4774b)}#deqi-settings-dialog .settings-font-quick button.active{background:var(--fab-accent,#a4774b);border-color:var(--fab-accent,#a4774b);color:#fff}");
	var _GM_addElement = (() => typeof GM_addElement != "undefined" ? GM_addElement : void 0)();
	var _GM_getValue = (() => typeof GM_getValue != "undefined" ? GM_getValue : void 0)();
	var _GM_info = (() => typeof GM_info != "undefined" ? GM_info : void 0)();
	var _GM_log = (() => typeof GM_log != "undefined" ? GM_log : void 0)();
	var _GM_openInTab = (() => typeof GM_openInTab != "undefined" ? GM_openInTab : void 0)();
	var _GM_registerMenuCommand = (() => typeof GM_registerMenuCommand != "undefined" ? GM_registerMenuCommand : void 0)();
	var _GM_setValue = (() => typeof GM_setValue != "undefined" ? GM_setValue : void 0)();
	var _GM_xmlhttpRequest = (() => typeof GM_xmlhttpRequest != "undefined" ? GM_xmlhttpRequest : void 0)();
	var EditableList = class extends HTMLElement {
		itemList = null;
		textInput = null;
		codeSnippetsStore;
		counter;
		constructor() {
			super();
			this.addListItem = this.addListItem.bind(this);
			this.handleRemoveItemListeners = this.handleRemoveItemListeners.bind(this);
			this.removeListItem = this.removeListItem.bind(this);
			this.counter = 0;
			this.codeSnippetsStore = new Map();
		}
		lazyInit() {
			this.innerHTML = `<h3>伪装代码段</h3>
<div>
    <label>输入代码片段：</label>
    <textarea rows="20" class="add-new-list-item-input"></textarea>
    <button class="editable-list-add-item icon">&oplus;</button>
</div>
<ul class="item-list"></ul>`;
			this.itemList = this.querySelector("ul.item-list");
			this.textInput = this.querySelector(".add-new-list-item-input");
			this.textInput.onkeydown = this.onKeydown.bind(this);
		}
		connectedCallback() {
			this.lazyInit();
			this.querySelector(".editable-list-add-item")?.addEventListener("click", this.addListItem, false);
		}
		onKeydown(e) {
			if (e.ctrlKey && e.key === "Enter") {
				e.preventDefault();
				this.addListItem();
			}
		}
		addListItem() {
			const textInput = this.textInput;
			let snippet = textInput?.value.trim();
			if (snippet) {
				this.counter++;
				const idx = this.counter.toString();
				this.codeSnippetsStore.set(idx, snippet);
				snippet = this.trimSnippet(snippet);
				this.addCodeSnippet(idx, snippet);
				textInput.value = "";
				this.dispatchEvent(new CustomEvent("add-item"));
			}
		}
		trimSnippet(s) {
			return s.split(/[\r\n]+/).filter((l) => l.trim()).join("\n");
		}
		updateCodeSnippets(snippets) {
			this.codeSnippetsStore.clear();
			snippets.forEach((snippet) => {
				this.counter++;
				snippet = this.trimSnippet(snippet);
				this.codeSnippetsStore.set(this.counter.toString(), snippet);
			});
			this.render();
		}
		get codeSnippets() {
			return Array.from(this.codeSnippetsStore.values());
		}
		render() {
			if (!this.itemList) this.lazyInit();
			this.itemList.innerHTML = ``;
			this.codeSnippetsStore.forEach((snippet, idx) => {
				this.addCodeSnippet(idx, snippet);
			});
		}
		addCodeSnippet(idx, snippet) {
			const li = document.createElement("li");
			li.dataset.snippetId = idx;
			const figure = document.createElement("figure");
			const figcaption = document.createElement("figcaption");
			const button = document.createElement("button");
			const pre = createPreformattedCode(snippet);
			button.classList.add("editable-list-remove-item", "icon");
			button.innerHTML = "&ominus;";
			figcaption.appendChild(button);
			figure.appendChild(figcaption);
			figure.appendChild(pre);
			li.appendChild(figure);
			this.itemList?.appendChild(li);
			this.handleRemoveItemListeners([button]);
			highlightElement(pre, false);
		}
		handleRemoveItemListeners(arrayOfElements) {
			arrayOfElements.forEach((element) => {
				element.addEventListener("click", this.removeListItem, false);
			});
		}
		removeListItem(e) {
			const parent = e.target?.parentNode;
			if (parent) {
				parent?.parentElement?.parentElement?.remove();
				this.codeSnippetsStore.delete(parent?.parentElement?.parentElement?.dataset.snippetId || "");
				this.dispatchEvent(new CustomEvent("remove-item"));
			}
		}
	};
	function setupEditableList() {
		customElements.define("editable-list", EditableList);
	}
	_GM_getValue("disguiseDebug", false);
	var novelFontSize = _GM_getValue("novel-font-size", "16px");
	var novelFontFamily = _GM_getValue("novel-font-family", `system-ui, -apple-system, '微软雅黑', 'PingFang SC', 'Lantinghei SC', BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif`);
	_GM_getValue("novel-line-height", "1.9");
	_GM_getValue("novel-para-spacing", "0.9em");
	var disguiseMode = _GM_getValue("disguise-mode", "none");
	var codeLang = _GM_getValue("code-lang", "javascript");
	var codeTheme = _GM_getValue("code-theme", "prism");
	var codeParagraphItalic = _GM_getValue("code-italic", true);
	var codeShowLineNumbers = _GM_getValue("line-numbers", false);
	var refreshInterval = _GM_getValue("refreshInterval", -1);
	var themeMode = _GM_getValue("theme-mode", "");
	function changeCodeTheme(theme) {
		_GM_setValue("code-theme", theme);
		codeTheme = theme;
		codeThemeElement?.remove();
		codeThemeElement = _GM_addElement(document.head, "link", {
			href: getCodeThemeURL(theme),
			rel: "stylesheet",
			type: "text/css"
		});
	}
	var codeThemeElement = null;
	var bookPageAccessKey = _GM_getValue("bookPageAccessKey", "h");
	var previousChapterAccessKey = _GM_getValue("previousChapterAccessKey", "b");
	var nextChapterAccessKey = _GM_getValue("nextChapterAccessKey", "n");
	function createAccessKeysFieldset() {
		const accessKeysFieldset = document.createElement("fieldset");
		accessKeysFieldset.innerHTML = `<legend>快捷键设置
	<a href="https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Global_attributes/accesskey#%E5%B0%9D%E8%AF%95%E4%B8%80%E4%B8%8B" target="_blank" style="margin-left: 5rem;">快捷键使用帮助</a>
</legend>
<div>
    <label>上一章:
        <select id="previousChapterAccessKey"></select>
    </label>
    <label>目录:
        <select id="bookPageAccessKey"></select>
    </label>
    <label>下一章:
        <select id="nextChapterAccessKey"></select>
    </label>
</div>`;
		const previousChapterAccessKey = accessKeysFieldset.querySelector("#previousChapterAccessKey");
		const bookPageAccessKey = accessKeysFieldset.querySelector("#bookPageAccessKey");
		const nextChapterAccessKey = accessKeysFieldset.querySelector("#nextChapterAccessKey");
		for (let i = 0; i < 10; i++) {
			const option = document.createElement("option");
			const charCode = 48 + i;
			option.value = String.fromCharCode(charCode);
			option.text = String.fromCharCode(charCode);
			previousChapterAccessKey.appendChild(option);
			bookPageAccessKey.appendChild(option.cloneNode(true));
			nextChapterAccessKey.appendChild(option.cloneNode(true));
		}
		for (let i = 0; i < 26; i++) {
			const option = document.createElement("option");
			const charCode = 97 + i;
			option.value = String.fromCharCode(charCode);
			option.text = String.fromCharCode(charCode);
			previousChapterAccessKey.appendChild(option);
			bookPageAccessKey.appendChild(option.cloneNode(true));
			nextChapterAccessKey.appendChild(option.cloneNode(true));
		}
		bookPageAccessKey.value = _GM_getValue("bookPageAccessKey", "h");
		previousChapterAccessKey.value = _GM_getValue("previousChapterAccessKey", "b");
		nextChapterAccessKey.value = _GM_getValue("nextChapterAccessKey", "n");
		previousChapterAccessKey.onchange = () => {
			if (previousChapterAccessKey.selectedOptions.length > 0) _GM_setValue("previousChapterAccessKey", previousChapterAccessKey.value);
		};
		bookPageAccessKey.onchange = () => {
			if (bookPageAccessKey.selectedOptions.length > 0) _GM_setValue("bookPageAccessKey", bookPageAccessKey.value);
		};
		nextChapterAccessKey.onchange = () => {
			if (nextChapterAccessKey.selectedOptions.length > 0) _GM_setValue("nextChapterAccessKey", nextChapterAccessKey.value);
		};
		return accessKeysFieldset;
	}
	var inlineLengthMax = _GM_getValue("inlineLengthMax", 40);
	function createDisguiseCodeFieldset() {
		setupExtendLanguageSupport();
		const disguiseFieldset = document.createElement("fieldset");
		const div = document.createElement("div");
		disguiseFieldset.appendChild(div);
		const codeThemeInput = document.createElement("select");
		codeThemeInput.name = "theme";
		avalibleCodeThemes.forEach((theme) => {
			const option = document.createElement("option");
			option.value = theme.code;
			option.text = theme.Name;
			codeThemeInput.appendChild(option);
		});
		codeThemeInput.value = codeTheme;
		codeThemeInput.onchange = () => {
			VM_log("change");
			const theme = codeThemeInput.value;
			if (codeThemeInput.selectedIndex >= 0 && theme && theme != codeTheme) {
				VM_log(`Change code theme to ${theme}`);
				changeCodeTheme(theme);
			}
		};
		let editableList = null;
		const codeThemeLabel = document.createElement("label");
		codeThemeLabel.innerText = "代码主题：";
		codeThemeLabel.appendChild(codeThemeInput);
		div.appendChild(codeThemeLabel);
		const codeDemo = `<code class="language-javascript match-braces rainbow-braces">/*
	让我们说中文
 */
function foo(bar) {
	// 短的注释
	var a = 42,
		b = 'Prism';
	return a + bar(b);
}</code>`;
		let preDemo = document.createElement("pre");
		const renderDemo = () => {
			let newPre = document.createElement("pre");
			newPre.innerHTML = codeDemo;
			newPre.className = `language-javascript match-braces ${codeShowLineNumbers ? "line-numbers" : ""}`;
			if (codeShowLineNumbers) newPre.querySelector("code").classList.add("line-numbers");
			highlightElement(newPre);
			disguiseFieldset.replaceChild(newPre, preDemo);
			preDemo = newPre;
			VM_log("update demo");
		};
		const codeLangInput = document.createElement("select");
		codeLangInput.name = "lang";
		avalibleCodeLanguages.forEach((theme) => {
			const option = document.createElement("option");
			option.value = theme.code;
			option.text = theme.Name;
			codeLangInput.appendChild(option);
		});
		codeLangInput.value = codeLang;
		codeLangInput.onchange = () => {
			if (codeLangInput.selectedIndex >= 0) {
				codeLang = codeLangInput.value;
				_GM_setValue("code-lang", codeLang);
				setupExtendLanguageSupport();
				editableList?.render();
				renderDemo();
			}
		};
		const codeLangLabel = document.createElement("label");
		codeLangLabel.innerText = "代码语言：";
		codeLangLabel.appendChild(codeLangInput);
		div.appendChild(codeLangLabel);
		const codeShowLineNumbersInput = document.createElement("input");
		codeShowLineNumbersInput.type = "checkbox";
		codeShowLineNumbersInput.name = "line-numbers";
		codeShowLineNumbersInput.checked = codeShowLineNumbers;
		codeShowLineNumbersInput.onchange = () => {
			codeShowLineNumbers = codeShowLineNumbersInput.checked;
			_GM_setValue("line-numbers", codeShowLineNumbers);
			VM_log(`Change code show line numbers to ${codeShowLineNumbers}`, editableList);
			editableList?.render();
			renderDemo();
		};
		const codeShowLineNumbersLabel = document.createElement("label");
		codeShowLineNumbersLabel.appendChild(codeShowLineNumbersInput);
		codeShowLineNumbersLabel.append(" 显示行号");
		div.appendChild(codeShowLineNumbersLabel);
		const codeItalicInput = document.createElement("input");
		codeItalicInput.type = "checkbox";
		codeItalicInput.name = "font-italic";
		codeItalicInput.checked = codeParagraphItalic;
		codeItalicInput.onchange = () => {
			const checked = codeItalicInput.checked;
			_GM_setValue("code-italic", checked);
			if (checked) document.body.dataset.comment = void 0;
			else document.body.dataset.comment = "normal";
		};
		const codeItalicLabel = document.createElement("label");
		codeItalicLabel.appendChild(codeItalicInput);
		codeItalicLabel.append(" 小说斜体");
		div.appendChild(codeItalicLabel);
		const codeInlineLengthInput = document.createElement("input");
		codeInlineLengthInput.name = "comment-lenth-limit";
		codeInlineLengthInput.type = "number";
		codeInlineLengthInput.min = "15";
		codeInlineLengthInput.max = "200";
		codeInlineLengthInput.valueAsNumber = inlineLengthMax;
		codeInlineLengthInput.onchange = () => {
			_GM_setValue("inlineLengthMax", codeInlineLengthInput.value);
		};
		const codeInlineLengthLabel = document.createElement("label");
		codeInlineLengthLabel.innerText = "单行注释长度限制：";
		codeInlineLengthLabel.appendChild(codeInlineLengthInput);
		div.appendChild(codeInlineLengthLabel);
		const demoCodeTitle = document.createElement("h3");
		demoCodeTitle.innerText = "主题效果：";
		disguiseFieldset.appendChild(demoCodeTitle);
		disguiseFieldset.appendChild(preDemo);
		setupEditableList();
		setTimeout(() => {
			editableList = document.createElement("editable-list");
			disguiseFieldset.appendChild(editableList);
			editableList.updateCodeSnippets(fakeCodeSnippet.split("====\n"));
			renderDemo();
			const onItemChange = () => {
				_GM_setValue("fake-codes", editableList?.codeSnippets.join("====\n"));
			};
			editableList.addEventListener("add-item", onItemChange);
			editableList.addEventListener("remove-item", onItemChange);
		}, 500);
		return disguiseFieldset;
	}
	var containerWidth = _GM_getValue("container-width", "1200px");
	function createSettingForm() {
		const form = document.createElement("form");
		{
			const intervalInput = document.createElement("input");
			intervalInput.type = "number";
			intervalInput.min = "0";
			intervalInput.valueAsNumber = refreshInterval / 6e4;
			intervalInput.style.width = "4rem";
			const intervalLabel = document.createElement("label");
			intervalLabel.innerText = "刷新间隔（分钟）：";
			intervalLabel.appendChild(intervalInput);
			form.appendChild(intervalLabel);
			const button = document.createElement("button");
			button.type = "submit";
			button.innerText = "保存刷新设置";
			button.style.marginLeft = "0.75rem";
			form.appendChild(button);
			form.onsubmit = (e) => {
				e.preventDefault();
				const interval = parseInt(intervalInput.value) * 6e4;
				if (interval >= 0 && interval != refreshInterval) {
					_GM_setValue("refreshInterval", interval);
					refreshInterval = interval;
				}
			};
			setTimeout(() => {
				const pre = document.querySelector("pre");
				if (pre) updateStyle(pre);
			}, 1e3);
		}
		form.appendChild(createAccessKeysFieldset());
		appendDisguiseCodeFieldset(form);
		const details = document.createElement("details");
		details.id = "script-setting";
		if (location.hash === "#script-setting") {
			details.open = true;
			setTimeout(() => {
				details.scrollIntoView(true);
			}, 500);
		}
		const summary = document.createElement("summary");
		summary.innerText = "脚本设置";
		details.appendChild(summary);
		details.appendChild(form);
		return details;
	}
	function appendDisguiseCodeFieldset(form) {
		const disguiseCodeFieldset = createDisguiseCodeFieldset();
		const updateFieldSetsState = (label) => {
			switch (label) {
				case "none":
					disguiseCodeFieldset.style.display = "none";
					break;
				case "code": disguiseCodeFieldset.style.display = "block";
			}
		};
		updateFieldSetsState(disguiseMode);
		const radioDiv = document.createElement("div");
		radioDiv.style.display = "flex";
		radioDiv.innerHTML = `<p>伪装模式：</p>`;
		[["none", "无"], ["code", "代码"]].forEach(([label, placeholder]) => {
			const disguiseInput = document.createElement("input");
			disguiseInput.name = "disguise-radio";
			disguiseInput.type = "radio";
			disguiseInput.value = label;
			disguiseInput.checked = disguiseMode == label;
			disguiseInput.style.marginLeft = "0.5rem";
			disguiseInput.style.marginRight = "0.5rem";
			disguiseInput.onchange = () => {
				if (disguiseInput.checked) {
					_GM_setValue("disguise-mode", label);
					updateFieldSetsState(label);
				}
			};
			const disguiseLabel = document.createElement("label");
			disguiseLabel.style.display = "flex";
			disguiseLabel.style.alignItems = "center";
			disguiseLabel.appendChild(disguiseInput);
			const disguiseP = document.createElement("p");
			disguiseP.innerText = placeholder;
			disguiseLabel.appendChild(disguiseP);
			radioDiv.appendChild(disguiseLabel);
		});
		form.appendChild(radioDiv);
		form.appendChild(disguiseCodeFieldset);
	}
	function setDefaultStyle() {
		document.body.style.setProperty("--container-width", containerWidth);
		document.body.style.setProperty("--novel-font-size", novelFontSize);
		document.body.style.setProperty("--novel-font-family", novelFontFamily);
	}
	var FAB_ID = "deqi-fab";
	var DIALOG_ID = "deqi-settings-dialog";
	var applyTheme = (mode) => {
		if (!mode) mode = themeMode;
		if (mode === "dark" || mode === "light") document.body.setAttribute("data-theme", mode);
		else document.body.removeAttribute("data-theme");
		if (themeMode != mode) {
			themeMode = mode;
			_GM_setValue("theme-mode", mode);
		}
	};
	function buildSettingsDialog() {
		const dialog = document.createElement("dialog");
		dialog.id = DIALOG_ID;
		const panel = document.createElement("div");
		panel.className = "settings-panel";
		const head = document.createElement("div");
		head.className = "settings-head";
		const title = document.createElement("span");
		title.textContent = "页面设置";
		const close = document.createElement("button");
		close.className = "settings-close";
		close.type = "button";
		close.setAttribute("aria-label", "关闭");
		close.textContent = "✕";
		close.addEventListener("click", () => dialog.close());
		head.append(title, close);
		const body = document.createElement("div");
		body.className = "settings-body";
		const mkRow = (labelText) => {
			const row = document.createElement("div");
			row.className = "settings-row";
			const label = document.createElement("label");
			label.textContent = labelText;
			const input = document.createElement("input");
			row.append(label, input);
			return {
				row,
				input
			};
		};
		const mkRangeRow = (labelText, min, max, step, unit, varName, storeKey, fallback) => {
			const row = document.createElement("div");
			row.className = "settings-row";
			const label = document.createElement("label");
			label.textContent = labelText;
			const input = document.createElement("input");
			input.type = "range";
			input.min = String(min);
			input.max = String(max);
			input.step = String(step);
			input.value = String(_GM_getValue(varName, fallback) || min);
			const valText = document.createElement("span");
			valText.className = "settings-val";
			const apply = () => {
				document.body.style.setProperty(varName, unit ? `${input.value}${unit}` : input.value);
				valText.textContent = `${input.value}${unit ?? ""}`;
				try {
					_GM_setValue(storeKey, input.value);
				} catch {}
			};
			input.addEventListener("input", apply);
			row.append(label, input, valText);
			return {
				row,
				input,
				apply
			};
		};
		const themeRow = document.createElement("div");
		themeRow.className = "settings-row";
		const themeLabel = document.createElement("label");
		themeLabel.textContent = "夜间模式";
		const themeSelect = document.createElement("select");
		[
			["", "跟随系统"],
			["dark", "夜间"],
			["light", "日间"]
		].forEach(([v, text]) => {
			const o = document.createElement("option");
			o.value = v;
			o.textContent = text;
			themeSelect.appendChild(o);
		});
		themeSelect.value = themeMode;
		themeSelect.addEventListener("change", () => {
			applyTheme(themeSelect.value);
		});
		themeRow.append(themeLabel, themeSelect);
		const widthRow = mkRow("宽度");
		widthRow.input.type = "text";
		widthRow.input.value = containerWidth;
		widthRow.input.addEventListener("change", () => {
			const v = widthRow.input.value.trim() || "1200px";
			document.body.style.setProperty("--container-width", v);
			try {
				_GM_setValue("container-width", v);
			} catch {}
		});
		const fontSizeRow = mkRow("字体大小");
		fontSizeRow.input.type = "text";
		fontSizeRow.input.value = novelFontSize;
		fontSizeRow.input.addEventListener("change", () => {
			const v = fontSizeRow.input.value.trim() || "16px";
			document.body.style.setProperty("--novel-font-size", v);
			try {
				_GM_setValue("novel-font-size", v);
			} catch {}
		});
		const fontFamilyRow = mkRow("字体");
		fontFamilyRow.input.type = "text";
		fontFamilyRow.input.value = novelFontFamily;
		fontFamilyRow.input.placeholder = "系统默认";
		const DEFAULT_FAMILY = `system-ui, -apple-system, '微软雅黑', 'PingFang SC', 'Segoe UI', Roboto, sans-serif`;
		fontFamilyRow.input.addEventListener("change", () => {
			const family = fontFamilyRow.input.value.trim();
			document.body.style.setProperty("--novel-font-family", family || DEFAULT_FAMILY);
			try {
				_GM_setValue("novel-font-family", family);
			} catch {}
		});
		const fontQuickRow = document.createElement("div");
		fontQuickRow.className = "settings-font-quick";
		const fontPresets = [
			["系统默认", DEFAULT_FAMILY],
			["宋体", `SimSun, '宋体', serif`],
			["黑体", `SimHei, '黑体', sans-serif`],
			["楷体", `KaiTi, '楷体', serif`],
			["微软雅黑", `'Microsoft YaHei', '微软雅黑', sans-serif`],
			["苹方", `'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif`],
			["宋体-简", `'Songti SC', 'STSong', 'SimSun', serif`],
			["楷体-简", `'Kaiti SC', 'STKaiti', 'KaiTi', serif`],
			["华文黑体", `'STHeiti', 'Heiti SC', 'PingFang SC', sans-serif`],
			["华文宋体", `'STSong', 'Songti SC', 'SimSun', serif`],
			["思源黑体", `'Noto Sans CJK SC', 'Source Han Sans SC', 'HarmonyOS Sans SC', sans-serif`],
			["思源宋体", `'Noto Serif CJK SC', 'Source Han Serif SC', 'SimSun', serif`],
			["鸿蒙", `'HarmonyOS Sans SC', 'HarmonyOS Sans', 'Noto Sans CJK SC', sans-serif`],
			["霞鹜文楷", `'LXGW WenKai', 'Kaiti SC', 'KaiTi', serif`]
		];
		const syncFontQuick = () => {
			const current = novelFontFamily;
			fontQuickRow.querySelectorAll("button").forEach((b) => {
				b.classList.toggle("active", b.dataset.family?.trim() === current);
			});
		};
		fontPresets.forEach(([label, family]) => {
			const b = document.createElement("button");
			b.type = "button";
			b.textContent = label;
			b.dataset.family = family;
			b.addEventListener("click", () => {
				document.body.style.setProperty("--novel-font-family", family);
				fontFamilyRow.input.value = family;
				try {
					_GM_setValue("novel-font-family", family);
				} catch {}
				syncFontQuick();
			});
			fontQuickRow.appendChild(b);
		});
		fontFamilyRow.input.addEventListener("change", syncFontQuick);
		const lineHeightRow = mkRangeRow("行间距", 1, 3, .05, "", "--novel-line-height", "novel-line-height", "1.9");
		const paraSpacingRow = mkRangeRow("段间距", 0, 3, .1, "em", "--novel-para-spacing", "novel-para-spacing", "0.9em");
		body.append(themeRow, widthRow.row, fontSizeRow.row, fontFamilyRow.row, fontQuickRow, lineHeightRow.row, paraSpacingRow.row);
		syncFontQuick();
		const hint = document.createElement("div");
		hint.className = "settings-hint";
		hint.textContent = "宽度单位可为 rem、px、%、svw、vw；修改后即时生效。";
		body.appendChild(hint);
		panel.append(head, body);
		dialog.appendChild(panel);
		document.body.appendChild(dialog);
		return dialog;
	}
	function showConfigDialog() {
		const dialog = document.getElementById(DIALOG_ID);
		if (dialog && typeof dialog.showModal === "function") dialog.showModal();
	}
	function buildFab() {
		const wrap = document.createElement("div");
		wrap.id = FAB_ID;
		const menu = document.createElement("div");
		menu.className = "fab-menu";
		const mkSub = (icon, label, onClick) => {
			const b = document.createElement("button");
			b.type = "button";
			b.innerHTML = `<span class="fab-icon">${icon}</span><span>${label}</span>`;
			b.addEventListener("click", onClick);
			menu.appendChild(b);
			return b;
		};
		mkSub("⬆", "滚动到顶部", () => window.scrollTo({
			top: 0,
			left: 0,
			behavior: "smooth"
		}));
		mkSub("⬇", "滚动到底部", () => window.scrollTo({
			top: document.documentElement.scrollHeight,
			left: 0,
			behavior: "smooth"
		}));
		mkSub("⚙", "页面设置", showConfigDialog);
		const toggle = document.createElement("button");
		toggle.className = "fab-toggle";
		toggle.type = "button";
		toggle.setAttribute("aria-label", "展开操作");
		toggle.textContent = "+";
		toggle.addEventListener("click", () => wrap.classList.toggle("open"));
		document.addEventListener("click", (e) => {
			if (e.target instanceof Node) {
				if (wrap.classList.contains("open") && !wrap.contains(e.target)) wrap.classList.remove("open");
			}
		});
		menu.addEventListener("click", () => wrap.classList.remove("open"));
		wrap.append(menu, toggle);
		document.body.appendChild(wrap);
	}
	function setupConfigButton() {
		if (document.getElementById(FAB_ID)) return;
		buildSettingsDialog();
		buildFab();
	}
	function registerSettingTabCommand(pathOrUrl, label = "脚本设置") {
		_GM_registerMenuCommand(label, () => {
			_GM_openInTab(new URL(pathOrUrl, location.origin).href);
		});
	}
	var extendLanguageElement = null;
	function setupExtendLanguageSupport() {
		if (!coreLanguages.has(codeLang)) {
			VM_log("loading language", codeLang);
			const src = `https://dev.prismjs.com/components/prism-${codeLang}.js`;
			if (extendLanguageElement?.src == src) return;
			extendLanguageElement?.remove();
			extendLanguageElement = _GM_addElement("script", { src });
		}
	}
	function disguiseToCode(container) {
		const fakeCodes = fakeCodeSnippet.split("====");
		const getRandomCode = () => fakeCodes[Math.floor(Math.random() * fakeCodes.length)];
		var lines = [];
		const paragraphs = Array.from(container.querySelectorAll("p"));
		let blockCommentStart = "/*";
		let blockCommentEnd = "*/";
		let shortCommnet = "";
		switch (codeLang) {
			case "clike":
			case "javascript":
			case "c":
			case "csharp":
			case "cpp":
			case "go":
			case "java":
			case "kotlin":
			case "rust":
			case "php":
				shortCommnet = "// ";
				break;
			case "python":
				shortCommnet = "# ";
				break;
			case "markup":
				blockCommentStart = "<!--";
				blockCommentEnd = "-->";
		}
		const codeSegments = [];
		paragraphs.forEach((p) => {
			const textContent = p.textContent.trim();
			let line = "";
			while (line.trim() == "") {
				if (lines.length == 0) lines.push(...getRandomCode().split(/[\r]?\n/));
				line = lines.shift();
				if (line.trim().length === 1) {
					codeSegments.push(line);
					line = "";
				}
			}
			const trimed = line.replace(/^[\s\t]+/, "");
			if (trimed !== line) {
				const prefix = line.substring(0, line.length - trimed.length);
				if (textContent.length + shortCommnet.length + prefix.length < inlineLengthMax && shortCommnet != "") codeSegments.push(`${prefix}${shortCommnet}${textContent}`);
				else codeSegments.push(`${prefix}${blockCommentStart}\n${prefix}  ${textContent}\n${prefix}${blockCommentEnd}`);
			} else if (textContent.length + shortCommnet.length < inlineLengthMax && shortCommnet != "") codeSegments.push(`${shortCommnet}${textContent}`);
			else codeSegments.push(`${blockCommentStart}\n  ${textContent}\n${blockCommentEnd}`);
			codeSegments.push(line);
			p.remove();
		});
		codeSegments.push(...lines);
		const pre = createPreformattedCode(codeSegments.join("\n"));
		container.parentElement.replaceChild(pre, container);
		highlightElement(pre, false, () => {
			updateStyle(pre);
		});
		return pre;
	}
	function createPreformattedCode(snippet) {
		const code = document.createElement("code");
		code.className = `language-${codeLang} match-braces rainbow-braces`;
		code.innerHTML = snippet;
		const pre = document.createElement("pre");
		pre.style.whiteSpace = "pre-wrap";
		pre.style.textWrap = "pretty";
		pre.style.overflowX = "auto";
		pre.className = `language-${codeLang} match-braces rainbow-braces ${codeShowLineNumbers ? "line-numbers" : ""}`;
		if (pre.firstChild) pre.replaceChild(code, pre.firstChild);
		else pre.appendChild(code);
		return pre;
	}
	function highlightElement(el, async, callback) {
		if (el instanceof HTMLElement) el.style.fontSize = "var(--novel-font-size)";
		const codes = Array.from(el.querySelectorAll("code"));
		const highlightAll = () => {
			codes.forEach((code) => {
				Prism.highlightElement(code, async, callback);
			});
		};
		if (coreLanguages.has(codeLang)) highlightAll();
		else {
			let count = 0;
			const lazyHighlightElement = () => {
				count++;
				if (codeLang in Prism.languages) {
					highlightAll();
					return;
				}
				if (count > 10) return;
				setTimeout(lazyHighlightElement, 200);
			};
			setTimeout(lazyHighlightElement, 200);
		}
	}
	var avalibleCodeThemes = [
		{
			Name: "Default",
			code: "prism"
		},
		{
			Name: "Dark",
			code: "prism-dark"
		},
		{
			Name: "Funky",
			code: "prism-funky"
		},
		{
			Name: "Okaidia",
			code: "prism-okaidia"
		},
		{
			Name: "Twilight",
			code: "prism-twilight"
		},
		{
			Name: "Coy",
			code: "prism-coy"
		},
		{
			Name: "Solarized Light",
			code: "prism-solarizedlight"
		},
		{
			Name: "Tomorrow Night",
			code: "prism-tomorrow"
		},
		{
			Name: "CB",
			code: "prism-cb"
		},
		{
			Name: "GHColors",
			code: "prism-ghcolors"
		},
		{
			Name: "Pojoaque",
			code: "prism-pojoaque"
		},
		{
			Name: "Xonokai",
			code: "prism-xonokai"
		},
		{
			Name: "Ateliersulphurpool-light",
			code: "prism-base16-ateliersulphurpool.light"
		},
		{
			Name: "Hopscotch",
			code: "prism-hopscotch"
		},
		{
			Name: "Atom Dark",
			code: "prism-atom-dark"
		},
		{
			Name: "Duotone Dark",
			code: "prism-duotone-dark"
		},
		{
			Name: "Duotone Sea",
			code: "prism-duotone-sea"
		},
		{
			Name: "Duotone Space",
			code: "prism-duotone-space"
		},
		{
			Name: "Duotone Earth",
			code: "prism-duotone-earth"
		},
		{
			Name: "Duotone Forest",
			code: "prism-duotone-forest"
		},
		{
			Name: "Duotone Light",
			code: "prism-duotone-light"
		},
		{
			Name: "VS",
			code: "prism-vs"
		},
		{
			Name: "VS Code Dark+",
			code: "prism-vsc-dark-plus"
		},
		{
			Name: "Darcula",
			code: "prism-darcula"
		},
		{
			Name: "a11y Dark",
			code: "prism-a11y-dark"
		},
		{
			Name: "Dracula",
			code: "prism-dracula"
		},
		{
			Name: "Synthwave '84",
			code: "prism-synthwave84"
		},
		{
			Name: "Shades of Purple",
			code: "prism-shades-of-purple"
		},
		{
			Name: "Material Dark",
			code: "prism-material-dark"
		},
		{
			Name: "Material Light",
			code: "prism-material-light"
		},
		{
			Name: "Material Oceanic",
			code: "prism-oceanic"
		},
		{
			Name: "Nord",
			code: "prism-nord"
		},
		{
			Name: "Coldark Cold",
			code: "prism-coldark-cold"
		},
		{
			Name: "Coldark Dark",
			code: "prism-coldark-dark"
		},
		{
			Name: "Coy without shadows",
			code: "prism-coy-without-shadows"
		},
		{
			Name: "Gruvbox Dark",
			code: "prism-gruvbox-dark"
		},
		{
			Name: "Gruvbox Light",
			code: "prism-gruvbox-light"
		},
		{
			Name: "Lucario",
			code: "prism-lucario"
		},
		{
			Name: "Night Owl",
			code: "prism-night-owl"
		},
		{
			Name: "Holi Theme",
			code: "prism-holi-theme"
		},
		{
			Name: "Z-Touch",
			code: "prism-z-touch"
		},
		{
			Name: "Solarized Dark Atom",
			code: "prism-solarized-dark-atom"
		},
		{
			Name: "One Dark",
			code: "prism-one-dark"
		},
		{
			Name: "One Light",
			code: "prism-one-light"
		},
		{
			Name: "Laserwave",
			code: "prism-laserwave"
		}
	];
	var avalibleCodeLanguages = [
		{
			Name: "Markup — markup, html, xml, svg, mathml, ssml, atom, rss",
			code: "markup"
		},
		{
			Name: "CSS — css",
			code: "css"
		},
		{
			Name: "C-like — clike",
			code: "clike"
		},
		{
			Name: "JavaScript — javascript, js",
			code: "javascript"
		},
		{
			Name: "C —c",
			code: "c"
		},
		{
			Name: "C# —csharp, cs, dotnet",
			code: "csharp"
		},
		{
			Name: "C++ —cpp",
			code: "cpp"
		},
		{
			Name: "Go —go",
			code: "go"
		},
		{
			Name: "Java —java",
			code: "java"
		},
		{
			Name: "Kotlin —kotlin, kt, kts",
			code: "kotlin"
		},
		{
			Name: "PHP —php",
			code: "php"
		},
		{
			Name: "Python —python, py",
			code: "python"
		},
		{
			Name: "Rust —rust",
			code: "rust"
		}
	];
	var coreLanguages = new Set([
		"markup",
		"css",
		"clike",
		"javascript"
	]);
	var defaultCodeSnippet = `var x = 1;
switch (x) {
  case 1:
    console.log('x 等于1');
  case 2:
    console.log('x 等于2');
  default:
    console.log('x 等于其他值');
}
====
switch (x) {
  case 1:
    console.log('x 等于1');
    break;
  case 2:
    console.log('x 等于2');
    break;
  default:
    console.log('x 等于其他值');
}
====
switch (1 + 3) {
  case 2 + 2:
    f();
    break;
  default:
    neverHappens();
}
====
var x = 1;
switch (x) {
  case true:
    console.log('x 发生类型转换');
    break;
  default:
    console.log('x 没有发生类型转换');
}
`;
	var fakeCodeSnippet = _GM_getValue("fake-codes", defaultCodeSnippet);
	if (fakeCodeSnippet.trim() == "") fakeCodeSnippet = defaultCodeSnippet;
	var isViaBrowser = _GM_info.scriptHandler === "Via";
	var VM_log = _GM_log;
	function getCodeThemeURL(theme) {
		if (new Set([
			"prism",
			"prism-dark",
			"prism-funky",
			"prism-okaidia",
			"prism-twilight",
			"prism-coy",
			"prism-solarizedlight",
			"prism-tomorrow"
		]).has(theme)) return `https://dev.prismjs.com/themes/${theme}.min.css`;
		return `https://cdnjs.cloudflare.com/ajax/libs/prism-themes/1.9.0/${theme}.min.css`;
	}
	function disguiseParagraphs(container) {
		switch (disguiseMode) {
			case "none":
				container.style.fontSize = "var(--novel-font-size)";
				container.style.fontFamily = "var(--novel-font-family)";
				break;
			default: return disguiseToCode(container);
		}
		return container;
	}
	function releaseCopy() {
		const $ = document.defaultView.$;
		if ($) {
			_GM_log("has jQuery");
			const doc = $(document);
			doc.off("contextmenu");
			doc.off("copy");
			doc.off("cut");
		}
		document.onclick = null;
		document.oncontextmenu = null;
		document.oncopy = null;
		document.oncut = null;
		document.body.onclick = null;
		document.body.oncontextmenu = null;
		document.body.oncopy = null;
		document.body.oncut = null;
		const native_replaceState = history.replaceState;
		history.replaceState = function(data, unused, url) {
			if (url) {
				if (url instanceof URL) {
					if (url.hostname != location.hostname) return;
				} else if (url.startsWith("http://") || url.startsWith("https://")) {
					if (new URL(url).hostname != location.hostname) return;
				}
			}
			native_replaceState(data, unused, url);
		};
		unregisterServiceWorkers();
	}
	var isInIframe = window.self !== window.top;
	function ensureDoc(doc) {
		if (typeof doc === "string") return new DOMParser().parseFromString(doc, "text/html");
		return doc;
	}
	function setAccessKeys(nav) {
		const { prevAnchor, infoAnchor, nextAnchor } = nav;
		if (prevAnchor) {
			prevAnchor.accessKey = previousChapterAccessKey;
			prevAnchor.ariaKeyShortcuts = `Alt+${previousChapterAccessKey}`;
		}
		if (infoAnchor) {
			infoAnchor.accessKey = bookPageAccessKey;
			infoAnchor.ariaKeyShortcuts = `Alt+${bookPageAccessKey}`;
		}
		if (nextAnchor) {
			nextAnchor.accessKey = nextChapterAccessKey;
			nextAnchor.ariaKeyShortcuts = `Alt+${nextChapterAccessKey}`;
		}
	}
	function rebuildChapterBody(page) {
		const newBody = document.createElement("body");
		newBody.style = document.body.style.cssText;
		newBody.dataset.comment = document.body.dataset.comment;
		const { root, header, main, footer } = buildArticleRoot(page);
		newBody.append(root);
		document.body.querySelectorAll("pre.debug").forEach((pre) => root.append(pre));
		document.body.replaceWith(newBody);
		Array.from(document.head.querySelectorAll("script")).forEach((it) => it.remove());
		setupConfigButton();
		boilerplate();
		return {
			root,
			header,
			main,
			footer
		};
	}
	function buildArticleRoot(page) {
		const root = createArticleRoot();
		page.title = page.title?.trim();
		const header = buildNovelHeader(page);
		const main = buildNovelMain(page);
		const footer = buildNovelFooter(page.navigationBar);
		if (page.breadcrumbBar || page.title) root.append(header, document.createElement("hr"));
		root.append(main);
		const { prevAnchor, infoAnchor, jump, nextAnchor } = page.navigationBar;
		if (prevAnchor || infoAnchor || jump || nextAnchor) root.append(document.createElement("hr"), footer);
		return {
			root,
			header,
			main,
			footer
		};
	}
	function boilerplate() {
		ensureMeta("viewport", "width=device-width");
		ensureMeta("text-scale", "scale");
	}
	function ensureMeta(name, content) {
		const docHeader = document.head;
		const meta = docHeader.querySelector(`meta[name="${name}"]`);
		if (meta) meta.content = content;
		else {
			const meta = document.createElement("meta");
			meta.name = name;
			meta.content = content;
			docHeader.appendChild(meta);
		}
	}
	function updateStyle(pre) {
		const computedStyle = getComputedStyle(pre);
		document.body.style.setProperty("--primary-color", computedStyle.color);
		document.body.style.setProperty("--primary-bg-color", computedStyle.backgroundColor);
		const comment = pre.querySelector("span.token.comment");
		if (comment) {
			const computedStyle = getComputedStyle(comment);
			document.body.style.setProperty("--secondary-color", computedStyle.color);
		}
	}
	function paragraphsFromElement(el) {
		const paragraphs = [];
		if (!el) return paragraphs;
		let paragraph = el.ownerDocument.createElement("p");
		const appendParagraph = () => {
			if (paragraph.textContent?.trim() || paragraph.children.length > 0) {
				if (paragraph.querySelector("p")) Array.from(paragraph.children).forEach((it) => {
					if (it instanceof HTMLParagraphElement) paragraphs.push(it);
					else if (it.textContent?.trim() || it instanceof HTMLImageElement) {
						const p = el.ownerDocument.createElement("p");
						paragraphs.push(p);
					}
				});
				else paragraphs.push(paragraph);
			}
			paragraph = el.ownerDocument.createElement("p");
		};
		for (const node of Array.from(el.childNodes)) if (node.nodeType === Node.ELEMENT_NODE && node.matches("br")) appendParagraph();
		else if (node.nodeType === Node.TEXT_NODE && node.textContent) paragraph.append(node.textContent.trim());
		else if (!(node instanceof HTMLAnchorElement || node instanceof HTMLScriptElement || node instanceof HTMLUListElement)) {
			if (node instanceof HTMLParagraphElement) {
				if (node.querySelector("br")) {
					for (const subNode of Array.from(node.childNodes)) if (subNode.nodeType === Node.ELEMENT_NODE && subNode.matches("br")) appendParagraph();
					else if (subNode.nodeType === Node.TEXT_NODE && subNode.textContent) paragraph.append(subNode.textContent.trim());
					node.innerHTML = "";
				}
			}
			paragraph.append(node.cloneNode(true));
		}
		appendParagraph();
		paragraphs.forEach((p) => {
			p.innerHTML = p.textContent.trim();
		});
		const demo = paragraphs.filter((p) => p.querySelector("p"));
		if (demo.length > 0) _GM_log("nest", demo);
		return paragraphs;
	}
	async function fetchChaperFragmentPage(href, callback) {
		VM_log(`fetchChaperFragmentPage: ${href}`);
		return new Promise((resolve, reject) => {
			_GM_xmlhttpRequest({
				method: "GET",
				url: href,
				responseType: "document",
				onload: (response) => {
					if (isViaBrowser) {
						if (response.finalUrl != href && response.finalUrl.includes("login")) {
							fetch(href).then((res) => {
								res.text().then((text) => {
									const doc = ensureDoc(text);
									doc.documentElement.dataset.src = href;
									resolve(callback(doc));
								}).catch(reject);
							}).catch(reject);
							return;
						}
					}
					const doc = ensureDoc(response.response);
					doc.documentElement.dataset.src = href;
					resolve(callback(doc));
				},
				onerror: (response) => {
					VM_log("fetchChaperFragmentPage error", response);
					reject(response);
				},
				ontimeout: () => {
					VM_log("fetchChaperFragmentPage timeout");
					reject("timeout");
				}
			});
		});
	}
	function buildNovelHeader(page) {
		const { breadcrumbBar, title } = page;
		const header = document.createElement("header");
		header.ariaHidden = "true";
		if (breadcrumbBar) {
			const breadcrumb = document.createElement("ol");
			breadcrumb.className = "breadcrumb";
			breadcrumbBar.querySelectorAll("a").forEach((a) => {
				if (!a.textContent.trim()) return;
				const li = document.createElement("li");
				const newA = a.cloneNode(true);
				li.appendChild(newA);
				breadcrumb.appendChild(li);
				const li2 = document.createElement("li");
				li2.ariaHidden = "";
				li2.innerHTML = "&rsaquo;";
				breadcrumb.appendChild(li2);
			});
			breadcrumb.lastElementChild?.remove();
			if (title) {
				const li = document.createElement("li");
				if (title.length > 20) li.innerHTML = title.substring(0, 20) + "...";
				else li.innerHTML = title;
				breadcrumb.appendChild(li);
			}
			header.appendChild(breadcrumb);
		}
		return header;
	}
	function buildNovelMain(page) {
		const { title, mainSection } = page;
		const main = document.createElement("main");
		if (mainSection.classList.contains("chapter-list")) {
			main.appendChild(mainSection);
			return main;
		}
		const article = document.createElement("article");
		if (title) {
			const h2 = document.createElement("h2");
			h2.className = "article-title";
			h2.innerText = title;
			h2.title = title;
			article.appendChild(h2);
		}
		const section = document.createElement("section");
		section.appendChild(mainSection);
		article.appendChild(section);
		if (mainSection.querySelector("img")) {
			const imgSection = document.createElement("section");
			imgSection.classList.add("img-container");
			mainSection.querySelectorAll("img").forEach((img) => imgSection.appendChild(img));
			article.appendChild(imgSection);
		}
		main.appendChild(article);
		return main;
	}
	function buildNovelFooter(nav) {
		const footer = document.createElement("footer");
		footer.ariaHidden = "true";
		const navBar = document.createElement("nav");
		navBar.className = "article-nav";
		if (nav.prevAnchor) navBar.appendChild(cloneAnchor(nav.prevAnchor, "上一" + (nav.forPage ? "页" : "章")));
		if (nav.infoAnchor) navBar.appendChild(cloneAnchor(nav.infoAnchor, "目录"));
		if (nav.jump) navBar.appendChild(nav.jump);
		if (nav.nextAnchor && nav.nextAnchor.href != nav.infoAnchor?.href) navBar.appendChild(cloneAnchor(nav.nextAnchor, "下一" + (nav.forPage ? "页" : "章")));
		if (!nav.forPage) navBar.insertAdjacentHTML("beforeend", "<a href=\"/\">小说列表</a>");
		footer.appendChild(navBar);
		setAccessKeys(nav);
		return footer;
	}
	function cloneAnchor(a, title) {
		const aa = document.createElement("a");
		aa.href = a.href;
		aa.title = title;
		aa.innerHTML = title;
		aa.classList.add("clear-anchor");
		return aa;
	}
	function tidyStyle() {
		document.documentElement.className = "";
		document.head.querySelectorAll("link[href][rel=\"stylesheet\"]").forEach((ln) => ln.remove());
	}
	function createChapterList(selector) {
		const chapterlist = document.createElement("div");
		chapterlist.classList.add("chapter-list");
		const maxChapterPerGroup = 50;
		let counter = 0;
		let details = document.createElement("details");
		let lastDetails = details;
		details.name = "chapter-container";
		document.querySelectorAll(selector).forEach((a) => {
			if (a instanceof HTMLAnchorElement) {
				const anchor = document.createElement("a");
				anchor.href = a.href;
				anchor.text = a.text;
				anchor.title = a.title || a.text;
				counter++;
				if (counter === 1) {
					const summary = document.createElement("summary");
					summary.innerHTML = a.text;
					details.append(summary);
				}
				details.append(anchor);
				if (counter % maxChapterPerGroup === 0) {
					const summary = details.querySelector("summary");
					if (summary) summary.innerHTML = summary.innerHTML + "&nbsp;~&nbsp;" + anchor.text;
					chapterlist.append(details);
					counter = 0;
					lastDetails = details;
					details = document.createElement("details");
					details.name = "chapter-container";
				}
			}
		});
		if (counter > 0) {
			chapterlist.append(details);
			lastDetails = details;
		}
		lastDetails.open = true;
		return chapterlist;
	}
	function createChapterListRoot(selector) {
		const root = createArticleRoot();
		root.append(createChapterList(selector));
		return root;
	}
	async function unregisterServiceWorkers() {
		if ("serviceWorker" in navigator) {
			const registrations = await navigator.serviceWorker.getRegistrations();
			for (let registration of registrations) await registration.unregister();
		}
	}
	function createArticleRoot() {
		const r = document.createElement("div");
		r.className = "article-root";
		return r;
	}
	var NAV_URL_IDS = {
		prev: "#prev_url",
		info: "#info_url",
		next: "#next_url"
	};
	var NAV_LINK_IDS = {
		prev: "#linkPrev",
		info: "#linkIndex",
		next: "#linkNext"
	};
	function isHostEndsWith(...domains) {
		const { hostname } = location;
		return domains.some((domain) => hostname.endsWith(domain));
	}
	function normalizeNavText(text) {
		return (text ?? "").replace(/—/g, "一").replace(/\s+/g, "");
	}
	function sanitizeAnchor(el) {
		if (!(el instanceof HTMLAnchorElement)) return null;
		const rawHref = el.getAttribute("href")?.trim();
		if (!rawHref || rawHref.toLowerCase().startsWith("javascript:")) return null;
		return el;
	}
	function nextAnchor(root, selector) {
		const anchors = root.querySelectorAll(selector);
		for (const el of anchors) {
			const anchor = sanitizeAnchor(el);
			if (anchor && normalizeNavText(anchor.textContent).includes("下一")) return anchor;
		}
	}
	function pageURLFromSelector(root, selector) {
		const el = nextAnchor(root, selector);
		if (el) {
			if (normalizeNavText(el.textContent).includes("下一页")) return { next: el.href };
			return { nextChapter: el.href };
		}
		return {};
	}
	function navLinksFromSelector(selector, root = document) {
		const anchors = root.querySelectorAll(selector);
		const nav = {};
		for (const el of anchors) {
			const anchor = sanitizeAnchor(el);
			if (!anchor) continue;
			const text = normalizeNavText(anchor.textContent);
			if (text.includes("上一")) nav.prevAnchor = anchor;
			else if (text.includes("目录")) nav.infoAnchor = anchor;
			else if (text.includes("下一")) nav.nextAnchor = anchor;
		}
		return nav;
	}
	function stripElementAttrs(el, attrs = [
		"id",
		"class",
		"style"
	]) {
		if (!el) return null;
		for (const attr of attrs) el.removeAttribute(attr);
		return el;
	}
	function queryNavLinks(selectors, root = document) {
		let jump = selectors.jump ? root.querySelector(selectors.jump) : null;
		if (jump && selectors.stripJumpAttrs) jump = stripElementAttrs(jump);
		return {
			prevAnchor: selectors.prev ? sanitizeAnchor(root.querySelector(selectors.prev)) : void 0,
			infoAnchor: selectors.info ? sanitizeAnchor(root.querySelector(selectors.info)) : void 0,
			jump,
			nextAnchor: selectors.next ? sanitizeAnchor(root.querySelector(selectors.next)) : void 0,
			forPage: selectors.forPage
		};
	}
	function rewriteNextAnchor(selector, href, root = document) {
		const a = nextAnchor(root, selector);
		if (a) {
			a.textContent = "下一章";
			a.href = href;
		}
	}
	function replaceWithNextAnchor(id, href) {
		const target = document.getElementById(id);
		if (!target) return;
		const nextLink = document.createElement("a");
		nextLink.id = id;
		nextLink.href = href;
		nextLink.textContent = "下一章";
		target.replaceWith(nextLink);
	}
	function cleanContentElement(el, options = {}) {
		let target = el;
		target.className = "";
		if (options.clearId) target.id = "";
		if (options.unwrapTag && target.tagName === options.unwrapTag.toUpperCase()) {
			const div = document.createElement("div");
			div.innerHTML = target.innerHTML;
			target.replaceWith(div);
			target = div;
		}
		const keywords = options.removeParagraphKeywords;
		if (options.removeEmptyParagraphs || keywords && keywords.length > 0) target.querySelectorAll("p").forEach((p) => {
			const raw = p.textContent ?? "";
			if (options.removeEmptyParagraphs && raw.trim().length === 0) {
				p.remove();
				return;
			}
			if (keywords?.some((kw) => raw.includes(kw))) p.remove();
		});
		if (options.removeSelectors) target.querySelectorAll(options.removeSelectors).forEach((it) => it.remove());
		options.beforeDisguise?.(target);
		return options.disguise === false ? target : disguiseParagraphs(target);
	}
	function replaceWithChapterList(targetSelector, linkSelector, options = {}) {
		const target = document.querySelector(targetSelector);
		if (!target) return null;
		const root = createChapterListRoot(linkSelector);
		if (options.autoWidth) root.style.width = "auto";
		target.replaceWith(root);
		return root;
	}
	function rebuildIndexPage(options) {
		if (options.tidy) tidyStyle();
		return rebuildChapterBody({
			mainSection: createChapterList(options.chapterSelector),
			breadcrumbBar: options.breadcrumbSelector ? document.querySelector(options.breadcrumbSelector) || void 0 : void 0,
			navigationBar: queryNavLinks({
				...options,
				forPage: true
			})
		});
	}
	function observeAndRemovePlainDivs(target = document.body) {
		const ob = new MutationObserver((mutations) => {
			for (const mutation of mutations) if (mutation.type === "childList") mutation.addedNodes.forEach((it) => {
				if (it instanceof HTMLDivElement && it.classList.length === 0) it.remove();
			});
		});
		ob.observe(target, { childList: true });
		return ob;
	}
	function mergeCanvases(canvases) {
		VM_log("canvases", canvases.length);
		const validCanvases = canvases.filter((c) => c.width > 0 && c.height > 0);
		VM_log("canvases trimed", validCanvases.length);
		if (validCanvases.length === 0) return;
		const result = document.createElement("canvas");
		let totalWidth = 0;
		let totalHeight = 0;
		for (const canvas of validCanvases) {
			totalHeight += canvas.height;
			totalWidth = Math.max(totalWidth, canvas.width);
		}
		result.width = totalWidth;
		result.height = totalHeight;
		const ctx = result.getContext("2d");
		let heightOffset = 0;
		for (const canvas of validCanvases) {
			ctx?.drawImage(canvas, 0, heightOffset);
			heightOffset += canvas.height;
		}
		return result;
	}
	function canvasToImage(canvas) {
		const image = new Image();
		image.src = canvas.toDataURL();
		image.style.visibility = "visible";
		return image;
	}
	var PageType = function(PageType) {
		PageType[PageType["Unknown"] = 0] = "Unknown";
		PageType[PageType["Home"] = 1] = "Home";
		PageType[PageType["Setting"] = 2] = "Setting";
		PageType[PageType["Book"] = 3] = "Book";
		PageType[PageType["Index"] = 4] = "Index";
		PageType[PageType["Chapter"] = 5] = "Chapter";
		PageType[PageType["ChapterNext"] = 6] = "ChapterNext";
		return PageType;
	}({});
	var AbstractRebuilder = class {
		domains = [];
		tidyChapterStyle = true;
		canHandle() {
			return isHostEndsWith(...this.domains);
		}
		async handleChapterPage() {
			rebuildChapterBody(this.getChapterPage());
			if (this.tidyChapterStyle) tidyStyle();
		}
		async handleBookPage() {}
		async handleIndexPage() {}
		async handleSettingPage() {}
		async afterRebuilt() {}
		async rebuild() {
			const pt = this.getPageType();
			VM_log("PageType:", pt);
			if (pt === 5) {
				await this.handleChapterPage();
				await this.afterRebuilt();
			} else if (pt === 3) await this.handleBookPage();
			else if (pt === 4) await this.handleIndexPage();
			else if (pt === 2) await this.handleSettingPage();
		}
	};
	var AbstractPartedRebuilder = class extends AbstractRebuilder {
		nextLinkSelector;
		getContentElement(root = document) {
			return root.querySelector(this.contentSelector);
		}
		async handleChapterPage() {
			let nextURL = this.parseFragmentPageURL(document);
			let fetchedFragment = false;
			let counter = 0;
			while (nextURL.next && counter < 20) {
				counter++;
				fetchedFragment = true;
				nextURL = await fetchChaperFragmentPage(nextURL.next, async (doc) => {
					const p = await this.parseFragmentPage(doc);
					VM_log("FragmentPage:", p);
					this.handleNextPage(doc, p);
					return p;
				});
			}
			if (nextURL.nextChapter) this.rewriteNextChapterLink(nextURL.nextChapter);
			else if (fetchedFragment) this.removeNextPageLink();
			await super.handleChapterPage();
		}
		parseFragmentPageURL(doc) {
			if (this.nextLinkSelector) return pageURLFromSelector(doc, this.nextLinkSelector);
			return {};
		}
		async parseFragmentPage(doc) {
			const paragraphs = paragraphsFromElement(this.getContentElement(doc));
			return {
				...this.parseFragmentPageURL(doc),
				paragraphs
			};
		}
		handleNextPage(_doc, page) {
			if (page.paragraphs.length > 0) this.getContentElement(document)?.append(...page.paragraphs);
		}
		rewriteNextChapterLink(href) {
			if (this.nextLinkSelector) rewriteNextAnchor(this.nextLinkSelector, href);
		}
		removeNextPageLink() {
			if (this.nextLinkSelector) nextAnchor(document, this.nextLinkSelector)?.remove();
		}
	};
	var KSW81 = class extends AbstractPartedRebuilder {
		domains = ["81ksw.com"];
		contentSelector = "#content";
		nextLinkSelector = "#next_url";
		getPageType() {
			if (/\/index\/[^/]+/.test(location.pathname)) return PageType.Book;
			else if (/\/read\/[^/]+\/[^/]+/.test(location.pathname)) return PageType.Chapter;
			return PageType.Unknown;
		}
		getChapterPage() {
			const mainSection = cleanContentElement(document.querySelector(".content"));
			const breadcrumbBar = document.querySelector("div.layout-tit");
			breadcrumbBar?.querySelector(".reader-fun")?.remove();
			return {
				breadcrumbBar,
				title: document.querySelector("h1.title")?.textContent,
				mainSection,
				navigationBar: queryNavLinks(NAV_URL_IDS)
			};
		}
		async afterRebuilt() {
			observeAndRemovePlainDivs();
		}
	};
	var Aideao = class extends AbstractPartedRebuilder {
		domains = ["aideao.com"];
		contentSelector = "#booktxt";
		nextLinkSelector = "a[rel=\"next\"]";
		getPageType() {
			const { pathname } = location;
			if (pathname.startsWith("/novel/")) return PageType.Book;
			else if (pathname.startsWith("/contents/")) return PageType.Index;
			else if (pathname.startsWith("/zhangjie/")) return PageType.Chapter;
			return PageType.Unknown;
		}
		getChapterPage() {
			document.querySelectorAll("script[defer], script[async]").forEach((s) => s.remove());
			document.getElementById("readSet")?.remove();
			const mainSection = document.createElement("div");
			mainSection.append(...paragraphsFromElement(this.getContentElement()));
			return {
				breadcrumbBar: document.querySelector(".con_top"),
				title: document.querySelector("h1.bookname")?.textContent,
				mainSection,
				navigationBar: queryNavLinks({
					...NAV_URL_IDS,
					next: this.nextLinkSelector
				})
			};
		}
		async handleIndexPage() {
			rebuildIndexPage({
				chapterSelector: "#list dd a",
				prev: ".listpage a[href]:first-child",
				jump: "#indexselect",
				next: ".listpage a[href]:last-child",
				stripJumpAttrs: true
			});
		}
	};
	function cloneScript(script) {
		const scriptCopy = document.createElement("script");
		scriptCopy.innerHTML = script.innerHTML.split(";").join(";\r\n");
		return scriptCopy;
	}
	function getCanvasScript(doc) {
		const parsedDoc = ensureDoc(doc);
		const scripts = Array.from(parsedDoc.body.querySelectorAll("script:not([src])"));
		for (const script of scripts) if (script.innerHTML.includes("if(!isMobile)") && !script.innerHTML.includes("qrcode")) {
			VM_log("有手机浏览器限制");
			return cloneScript(script);
		}
		for (const script of scripts) if (script.innerHTML.includes("display_img_line")) return cloneScript(script);
	}
	var Biqu33 = class extends AbstractRebuilder {
		domains = ["beqg.cc", "biqu33.cc"];
		tidyChapterStyle = false;
		scriptCopyArray = [];
		scriptFirstInject = true;
		styleSet = new Set();
		getContentElement(doc = document) {
			return doc.getElementById("txtbody") || doc.getElementById("chaptercontent");
		}
		getPageType() {
			registerSettingTabCommand("/#script-setting");
			if (document.documentElement.lang === "zh-TW") document.documentElement.lang = "zh-CN";
			const segments = location.pathname.split("/").filter(Boolean);
			const lastSegment = segments[segments.length - 1];
			if (segments.length === 2 && (segments[0] === "book" || segments[0] === "xs")) return PageType.Book;
			if (segments.length === 3) {
				if (/[\d\w]+[_~]\d+$/.test(lastSegment)) return PageType.ChapterNext;
				return PageType.Chapter;
			}
			return PageType.Unknown;
		}
		async handleChapterPage() {
			VM_log("handleChapterPage");
			if (isInIframe) return;
			const con = this.getContentElement();
			const initialPage = this.parseFragmentPageURL(document);
			if (initialPage.next) {
				const firstHref = initialPage.next;
				let nextHref = firstHref;
				let counter = 0;
				while (nextHref && counter <= 20) {
					counter++;
					const fragment = await fetchChaperFragmentPage(nextHref, (doc) => this.parseFragmentPage(doc));
					VM_log(`result: ${firstHref} ${fragment.paragraphs.length}`);
					con.append(...fragment.paragraphs);
					nextHref = fragment.next;
				}
			}
			this.rebuildWithCanvas();
		}
		appendImage() {
			const con = this.getContentElement();
			const merged = mergeCanvases(Array.from(con.querySelectorAll("table canvas")).filter((c) => c instanceof HTMLCanvasElement && c.width > 0 && c.height > 0));
			if (merged) con.append(canvasToImage(merged));
			con.querySelectorAll("table").forEach((t) => t.remove());
		}
		rebuildWithCanvas() {
			const con = this.getContentElement();
			const loading = con.querySelector("[id^=\"loading_peu_p_\"]");
			if (loading) {
				VM_log("loading");
				const ob = new MutationObserver((mutations) => {
					for (const mutation of mutations) if (mutation.type === "childList" && mutation.removedNodes.length > 0) {
						if (!con.querySelector("[id^=\"loading_peu_p_\"]")) {
							ob.disconnect();
							setTimeout(() => this.rebuildWithCanvas(), 20);
							break;
						}
					}
				});
				ob.observe(loading.parentElement, { childList: true });
				return;
			}
			if (this.scriptCopyArray.length > 0) {
				this.appendImage();
				const thisWin = document.defaultView;
				thisWin.isMobile = true;
				thisWin.ASM_CONSTS[1729] = () => 1;
				thisWin.ASM_CONSTS[1901] = (a) => {
					document.getElementById("box_" + a)?.setAttribute("class", "img-box");
				};
				CanvasRenderingContext2D.prototype.fillText = () => {};
				const s = this.scriptCopyArray.shift();
				if (!this.scriptFirstInject) {
					s.innerHTML = s.innerHTML.split("\r\n").filter((line) => !/^(function|var) /.test(line)).join("\r\n");
					this.scriptFirstInject = false;
				}
				document.body.appendChild(s);
				VM_log(s.innerHTML);
				VM_log("wait loading");
				setTimeout(() => this.rebuildWithCanvas(), 100);
				s.remove();
				return;
			}
			this.appendImage();
			rebuildChapterBody(this.getChapterPage());
		}
		parseFragmentPageURL(doc) {
			let next;
			const nextChapter = doc.getElementById("u_next") || doc.getElementById("next_url");
			const nextElementSibling = doc.querySelector("#pageseg > span, #sub-pages > span")?.nextElementSibling;
			if (nextElementSibling instanceof HTMLAnchorElement) next = nextElementSibling;
			return {
				next: next?.href,
				nextChapter: nextChapter?.href
			};
		}
		async parseFragmentPage(doc) {
			const nestedCon = this.getContentElement(doc);
			const paragraphs = paragraphsFromElement(nestedCon);
			if (!nestedCon.firstElementChild) {
				VM_log("image page");
				const scriptCopy = getCanvasScript(doc);
				if (scriptCopy) this.scriptCopyArray.push(scriptCopy);
			} else {
				VM_log("text page");
				doc.body.querySelectorAll("style").forEach((s) => {
					if (!this.styleSet.has(s.innerHTML)) {
						document.head.append(s);
						this.styleSet.add(s.innerHTML);
					}
				});
			}
			return {
				...this.parseFragmentPageURL(doc),
				paragraphs
			};
		}
		getChapterPage() {
			const mainSection = cleanContentElement(this.getContentElement());
			let navigationBar = queryNavLinks(NAV_URL_IDS);
			if (!navigationBar.infoAnchor) navigationBar = navLinksFromSelector(".rdpg > a");
			return {
				breadcrumbBar: document.querySelector(".crumb, .breadcrumb"),
				title: document.querySelector("h1.rd-ttl, h1.readTitle")?.textContent,
				mainSection,
				navigationBar
			};
		}
	};
	var Boluomao = class extends AbstractPartedRebuilder {
		domains = ["boluomao1.com", "yxshufang.com"];
		contentSelector = ".content";
		nextLinkSelector = ".readPage a";
		getPageType() {
			const { pathname, search, hash } = location;
			if (/\/book\/[^/]+/.test(pathname)) {
				if (/-\d+\.html/.test(pathname)) return search.includes("p=") ? PageType.ChapterNext : PageType.Chapter;
				if (hash === "#chapters" && search.includes("cp=")) return PageType.Index;
				return PageType.Book;
			} else if (/\/read\/[^/]+\/[^/]+/.test(pathname)) return search.includes("p=") ? PageType.ChapterNext : PageType.Chapter;
			return PageType.Unknown;
		}
		async parseFragmentPage(doc) {
			this.getContentElement(doc)?.querySelectorAll("p").forEach((p) => {
				if (p.dataset.obf && !p.textContent.trim()) p.append(this.decode(p.dataset.obf));
			});
			return super.parseFragmentPage(doc);
		}
		getChapterPage() {
			const mainSection = cleanContentElement(this.getContentElement());
			const titleEl = document.querySelector("h1.title");
			titleEl?.querySelector(".pageLabel")?.remove();
			return {
				breadcrumbBar: document.querySelector(".position"),
				title: titleEl?.textContent,
				mainSection,
				navigationBar: navLinksFromSelector(this.nextLinkSelector)
			};
		}
		async afterRebuilt() {
			observeAndRemovePlainDivs();
		}
		async handleBookPage() {
			replaceWithChapterList(".latestChapBox", ".latestChapList li a", { autoWidth: true });
			replaceWithChapterList("#chapters", "#chapters li a", { autoWidth: true });
		}
		async handleIndexPage() {
			const { root, main } = buildArticleRoot({
				mainSection: createChapterListRoot("#chapters li a"),
				navigationBar: {
					jump: document.querySelector("#chapters .page-range-list"),
					forPage: true
				}
			});
			main.id = "chapters";
			main.remove();
			document.getElementById("chapters")?.remove();
			document.querySelector(".bgCon")?.remove();
			document.querySelector(".wrap")?.append(main, root);
		}
		decode(s) {
			const raw = atob(s);
			const bytes = new Uint8Array(raw.length);
			for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i) ^ i % 127 + 1;
			return new TextDecoder("utf-8").decode(bytes);
		}
	};
	function mountBookSettingForm() {
		const settingForm = createSettingForm();
		const articleMain = document.createElement("div");
		articleMain.id = "article_main";
		articleMain.classList.add("container");
		const container = document.querySelector(".wrap_bg");
		articleMain.appendChild(settingForm);
		container.appendChild(articleMain);
	}
	var Cuoceng = class extends AbstractRebuilder {
		domains = ["cuoceng.org", "cuoceng.com"];
		getPageType() {
			switch (location.pathname.split("/").filter(Boolean).length) {
				case 0:
					document.body.style.flexDirection = "column";
					break;
				case 2:
					mountBookSettingForm();
					return PageType.Book;
				case 3:
					if (location.pathname.startsWith("/book/chapter/")) {
						registerSettingTabCommand(location.pathname.replace("/book/chapter/", "/book/"));
						return PageType.Index;
					}
					registerSettingTabCommand(location.pathname.replace(/\/[\d\w-]+\.html/, ".html"));
					return PageType.Chapter;
				case 4: return PageType.Index;
			}
			return PageType.Unknown;
		}
		getChapterPage() {
			return {
				breadcrumbBar: document.querySelector(".breadcrumb"),
				title: document.querySelector("body > div.container > div > div > h1")?.textContent,
				mainSection: cleanContentElement(document.getElementById("content")),
				navigationBar: queryNavLinks(NAV_LINK_IDS)
			};
		}
		async handleIndexPage() {
			rebuildIndexPage({
				chapterSelector: "#allchapter a",
				prev: "#linkPrev",
				jump: "#linkIndex",
				next: "#linkNext",
				stripJumpAttrs: true
			});
		}
	};
	function cleanBookPage() {
		const articleMain = document.createElement("div");
		articleMain.id = "ss-reader-main";
		Array.from(document.body.querySelectorAll(".container")).forEach((container) => {
			container.className = "";
			articleMain.appendChild(container);
		});
		document.body.appendChild(articleMain);
		Array.from(document.body.children).filter((it) => it.id !== "ss-reader-main").forEach((it) => it.remove());
	}
	var DDxs = class extends AbstractPartedRebuilder {
		domains = ["ddxiaoshuo.cc"];
		contentSelector = "#article";
		nextLinkSelector = "#next_url";
		getPageType() {
			document.body.style.display = "flex";
			document.body.style.justifyContent = "center";
			const segments = location.pathname.split("/").filter(Boolean);
			const lastSegment = segments[segments.length - 1];
			switch (segments.length) {
				case 0:
					document.body.style.flexDirection = "column";
					break;
				case 1: return location.pathname === "/history.html" ? PageType.Setting : PageType.Book;
				case 2: return /[\d\w]+_\d+$/.test(lastSegment) ? PageType.ChapterNext : PageType.Chapter;
			}
			return PageType.Unknown;
		}
		getChapterPage() {
			return {
				breadcrumbBar: document.querySelector(".info-title"),
				title: document.title.split("-").shift(),
				mainSection: cleanContentElement(this.getContentElement(), { unwrapTag: "ARTICLE" }),
				navigationBar: queryNavLinks(NAV_URL_IDS)
			};
		}
		async handleBookPage() {
			cleanBookPage();
		}
		async handleSettingPage() {
			document.getElementById("ss-reader-main").appendChild(createSettingForm());
		}
	};
	async function fetchParagraphsFallback(href) {
		const segments = new URL(href, location.href).pathname.split(/[/\-.]/).filter((s) => s.length > 0 && s !== "html");
		const url = new URL(`/i/a.aspx?id=${segments[1]}&p=${segments[2]}&bid=${segments[0]}`, location.href).toString();
		return new Promise((resolve, reject) => {
			_GM_xmlhttpRequest({
				method: "GET",
				url,
				onload: (response) => {
					const parser = new DOMParser();
					const s = response.responseText.replace("document.write(\"", "").replace("\");", "");
					resolve(paragraphsFromElement(parser.parseFromString(s, "text/html").body));
				},
				onerror: (response) => {
					VM_log(["fetchChaperFragmentPage error", response]);
					reject(response);
				},
				ontimeout: () => {
					VM_log("fetchChaperFragmentPage timeout");
					reject("timeout");
				}
			});
		});
	}
	var Deqi = class extends AbstractPartedRebuilder {
		tidyChapterStyle = false;
		contentSelector = "div.container .con";
		nextLinkSelector = "div.container div.prenext a";
		canHandle() {
			const { hostname } = location;
			return isHostEndsWith("shudugu.org") || hostname.includes("sudugu") || hostname.includes("deqixs");
		}
		getPageType() {
			registerSettingTabCommand("/history.html#script-setting");
			const { pathname } = location;
			if (pathname === "/history.html" || pathname.endsWith(".aspx")) return PageType.Setting;
			else if (pathname.startsWith("/xiaoshuo/") || /^\/\d+\/(p-\d+\.html)?$/.test(pathname)) return PageType.Book;
			else if (pathname.endsWith(".html")) return PageType.Chapter;
			return PageType.Unknown;
		}
		async parseFragmentPage(doc) {
			const page = await super.parseFragmentPage(doc);
			if (page.paragraphs.length === 0) page.paragraphs = await fetchParagraphsFallback(doc.documentElement.dataset.src);
			return page;
		}
		getChapterPage() {
			const breadcrumbBar = document.querySelector("div.container > div.submenu h1") || void 0;
			const title = breadcrumbBar?.querySelector("a:last-child")?.nextSibling?.textContent?.replace(/(^ > |（\d+ \/ \d+）$)/g, "");
			return {
				breadcrumbBar,
				title,
				mainSection: cleanContentElement(this.getContentElement(), {
					removeParagraphKeywords: ["官方纸飞机", "完整章节"],
					beforeDisguise: (con) => {
						if (title) {
							const firstParagraph = con.querySelector("p");
							const re = /[()（）\s]/g;
							if (firstParagraph?.textContent?.replace(re, "") === title.replace(re, "")) firstParagraph.remove();
						}
					}
				}),
				navigationBar: navLinksFromSelector("div.prenext a")
			};
		}
		async handleBookPage() {
			VM_log("handleBookPage");
			const { root } = buildArticleRoot({
				mainSection: createChapterList("#list a"),
				navigationBar: queryNavLinks({
					prev: "#pages a.gl",
					jump: "#pages #pageSelect",
					next: "#pages a.gr",
					forPage: true
				})
			});
			document.getElementById("list")?.replaceWith(root);
			document.getElementById("pages")?.remove();
			const itemtxt = document.querySelector(".itemtxt");
			if (Array.from(itemtxt.querySelectorAll("p > span")).some((span) => span.textContent?.trim() === "已完结") || false) return;
			const title = itemtxt.querySelector("h1>a").textContent;
			const latestChapter = itemtxt.querySelector("ul>li>a").textContent;
			const current = document.createElement("p");
			current.innerText = `当前时间：${new Date().toTimeString()}`;
			itemtxt.appendChild(current);
			document.title = `${title} - ${latestChapter}`;
			if (refreshInterval > 0) {
				const next = document.createElement("p");
				next.innerText = `刷新时间：${new Date(Date.now() + refreshInterval).toTimeString()}`;
				itemtxt.appendChild(next);
				setTimeout(() => {
					location.reload();
				}, refreshInterval);
			}
		}
		async handleSettingPage() {
			VM_log("handleSettingPage");
			document.querySelector("div.container").appendChild(createSettingForm());
		}
	};
	var DMXS_AD_KEYWORDS = [
		"退#出#阅#读#模#式",
		"你推荐他的其他作品",
		"米小说移动版",
		"本书精彩情节",
		"最新章节",
		"完整章节"
	];
	function scriptFromDocument(doc) {
		const linkNext = doc.getElementById("linkNext");
		const cls = Array.from(linkNext.classList).filter((it) => !it.startsWith("btn")).join().trim();
		VM_log(`CLS = ${cls}`);
		if (!cls) return;
		const scripts = Array.from(doc.querySelectorAll("body > div.container.body-content.read-container > script[type]")).filter((it) => it.innerHTML.includes(cls));
		if (scripts.length === 0) {
			VM_log("No scripts");
			return;
		}
		VM_log(`scripts ${scripts.length}`);
		const s = scripts.pop();
		const m = /var (__.*) = '';/.exec(s?.innerHTML || "");
		if (m && m.length > 1) return s;
	}
	function varnameFromDocument(doc) {
		const s = scriptFromDocument(doc);
		const m = /var (__.*) = '';/.exec(s?.innerHTML || "");
		if (m && m.length > 1) {
			VM_log(`varName = ${m[1]}`);
			return m[1];
		}
		return "";
	}
	function varScriptsFromDocument(doc) {
		const s = scriptFromDocument(doc);
		return s ? s.innerHTML.split(/[\r\n]+/).slice(0, 4) : [];
	}
	var Dmxs = class extends AbstractPartedRebuilder {
		domains = ["dmxs2.com"];
		contentSelector = "#htmlContent";
		getPageType() {
			registerSettingTabCommand("/history.html#script-setting");
			if (/^\/book\/[^/]+\.html$/.test(location.pathname)) return PageType.Book;
			else if (/^\/book\/[^/]+\/[^/]+\.html$/.test(location.pathname)) return PageType.Chapter;
			return PageType.Unknown;
		}
		parseFragmentPageURL(doc) {
			const linkNext = doc.getElementById("linkNext");
			const page = {};
			if (linkNext instanceof HTMLAnchorElement) {
				page.nextChapter = linkNext.href;
				VM_log(`nextChapter: ${page.nextChapter}`);
			} else {
				const varName = varnameFromDocument(doc);
				if (doc.defaultView) page.next = doc.defaultView[varName];
				else {
					const lines = [doc.querySelector("body > script")?.innerHTML || "", ...varScriptsFromDocument(doc)];
					VM_log(`fn = ${lines.join("\r\n")}`);
					const script = document.createElement("script");
					script.innerHTML = lines.join("\r\n");
					document.body.append(script);
					script.remove();
					page.next = document.defaultView[varName];
				}
				VM_log(`next: ${page.next}`);
			}
			return page;
		}
		getChapterPage() {
			const mainSection = cleanContentElement(this.getContentElement(), {
				removeEmptyParagraphs: true,
				removeParagraphKeywords: DMXS_AD_KEYWORDS,
				removeSelectors: "p.pmore"
			});
			return {
				breadcrumbBar: document.querySelector(".breadcrumb"),
				title: document.querySelector("h1.readTitle")?.textContent,
				mainSection,
				navigationBar: queryNavLinks(NAV_LINK_IDS)
			};
		}
		rewriteNextChapterLink(href) {
			replaceWithNextAnchor("linkNext", href);
		}
		async handleBookPage() {
			replaceWithChapterList("#list-chapterAll", "#list-chapterAll a");
			document.getElementById("btn-All")?.parentElement?.remove();
		}
	};
	var NAV_SELECTOR = "#novelbody ul li p a";
	var Kudushu = class extends AbstractPartedRebuilder {
		domains = ["kudushu.org"];
		tidyChapterStyle = false;
		contentSelector = "#novelcontent";
		nextLinkSelector = "#novelcontent ul li a";
		getPageType() {
			if (/\/book\/[^/]+/.test(location.pathname) || /\/html\/[^/]+\/[^/]+\/index\.html/.test(location.pathname)) return PageType.Book;
			else if (/\/html\/[^/]+\/[^/]+/.test(location.pathname) || /\/html\/[^/]+\/[^/]+\/[^/]+\.html/.test(location.pathname)) return PageType.Chapter;
			return PageType.Unknown;
		}
		getChapterPage() {
			const mainSection = cleanContentElement(this.getContentElement(), {
				clearId: true,
				removeEmptyParagraphs: true,
				removeParagraphKeywords: ["本章未完"],
				removeSelectors: "img,.novelbutton,div[id]"
			});
			document.querySelectorAll("#content_tip").forEach((tip) => tip.remove());
			return {
				mainSection,
				title: document.getElementById("chaptertitle")?.textContent,
				navigationBar: navLinksFromSelector(NAV_SELECTOR)
			};
		}
		rewriteNextChapterLink(href) {
			rewriteNextAnchor(NAV_SELECTOR, href);
		}
	};
	var RRSSK = class extends AbstractPartedRebuilder {
		domains = [
			"96cbtxt.com",
			"202book.com",
			"bishuxsw.com",
			"piaohuaxs.com"
		];
		contentSelector = ".content";
		nextLinkSelector = ".readPage a, a.btnBlack";
		getPageType() {
			switch (location.pathname.split("-").length) {
				case 1: return PageType.Book;
				case 2: return PageType.Chapter;
				case 3: return PageType.ChapterNext;
				default: return PageType.Unknown;
			}
		}
		getChapterPage() {
			return {
				breadcrumbBar: document.querySelector(".position, .top > .conL"),
				title: document.querySelector("h1.title")?.textContent,
				mainSection: cleanContentElement(this.getContentElement()),
				navigationBar: navLinksFromSelector(this.nextLinkSelector)
			};
		}
	};
	var UUKan = class extends AbstractRebuilder {
		domains = ["uukan.org"];
		getPageType() {
			if (/\/book\/[^/]+/.test(location.pathname)) return PageType.Book;
			else if (/\/chapter\/[^/]+(\/\d+)?\.html/.test(location.pathname)) return PageType.Index;
			else if (/\/chapter\/[^/]+\/[^/]{3,}\.html/.test(location.pathname)) return document.getElementById("allchapter") ? PageType.Index : PageType.Chapter;
			return PageType.Unknown;
		}
		getChapterPage() {
			return {
				mainSection: cleanContentElement(document.getElementById("content"), {
					clearId: true,
					removeEmptyParagraphs: true,
					removeParagraphKeywords: ["本章未完"],
					removeSelectors: "img,.novelbutton,div[id]"
				}),
				breadcrumbBar: document.querySelector("ol.breadcrumb") || void 0,
				title: document.querySelector("h1.pt10")?.textContent,
				navigationBar: queryNavLinks(NAV_LINK_IDS)
			};
		}
		async handleBookPage() {
			document.querySelectorAll("a.bookchapter, dd > a").forEach((a) => {
				if (a instanceof HTMLAnchorElement) {
					const anchor = document.createElement("a");
					anchor.innerHTML = a.innerHTML;
					anchor.href = a.href;
					anchor.title = a.title;
					a.replaceWith(anchor);
				}
			});
		}
		async handleIndexPage() {
			rebuildIndexPage({
				chapterSelector: "#allchapter a[id][target=\"_blank\"]",
				breadcrumbSelector: "ol.breadcrumb",
				prev: "#linkPrev",
				jump: "#linkIndex",
				next: "#linkNext",
				tidy: true
			});
		}
	};
	var WanbenRebuilder = class extends AbstractRebuilder {
		domains = ["wanbenshenzhan.com"];
		getPageType() {
			return location.pathname.endsWith(".html") ? PageType.Chapter : PageType.Unknown;
		}
		getChapterPage() {
			return {
				breadcrumbBar: document.querySelector(".breadcrumb"),
				title: document.querySelector("h1.chapter-title")?.textContent,
				mainSection: cleanContentElement(document.querySelector(".chapter-content")),
				navigationBar: queryNavLinks({
					prev: ".chapter-nav .nav-prev > a",
					info: ".chapter-nav .nav-center > a",
					next: ".chapter-nav .nav-next > a"
				})
			};
		}
	};
	var rebuilders = [
		new Aideao(),
		new Biqu33(),
		new Boluomao(),
		new Cuoceng(),
		new DDxs(),
		new Deqi(),
		new Dmxs(),
		new KSW81(),
		new Kudushu(),
		new WanbenRebuilder(),
		new UUKan(),
		new RRSSK()
	];
	document.defaultView.Prism = globalThis.Prism;
	VM_log("init");
	function handleRoute() {
		_GM_registerMenuCommand("脚本设置", showConfigDialog);
		for (const rb of rebuilders) if (rb.canHandle()) {
			rb.rebuild();
			break;
		}
	}
	setDefaultStyle();
	handleRoute();
	releaseCopy();
})((() => {
	"use strict";
	return { css: async (value) => void (value && (typeof GM_addStyle === "function" ? GM_addStyle(value) : (document.head || document.documentElement).appendChild(document.createElement("style")).append(value))) };
})());
