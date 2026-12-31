import './style/style.css';
import './style/index.css';
import './style/config-dialog.css';

import { GM_registerMenuCommand } from '$';
import { releaseCopy, setDefaultStyle, showConfigDialog, VM_log } from './common';
import { rebuilders } from './rebuilder';

if (!__LITE__) {
	(document.defaultView as any).Prism = (globalThis as any).Prism;
}

VM_log('init');

function handleRoute() {
	GM_registerMenuCommand('脚本设置', showConfigDialog);

	for (const rb of rebuilders) {
		if (rb.canHandle()) {
			void rb.rebuild();
			break;
		}
	}
}

setDefaultStyle();
handleRoute();
releaseCopy();
