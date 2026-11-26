"use strict";
/* Tag Lucky's dynamically injected stylesheet so router-shadcn.js keeps
   same-document SPA navigation active across the rest of LuCI. */
(function () {
	var PATCH = "admin-services-lucky";
	var observer = null;

	function tagDynamicSheets() {
		var links = document.head.querySelectorAll('link[rel="stylesheet"][href*="/view/lucky/"]');
		for (var i = 0; i < links.length; i++) {
			if (!links[i].hasAttribute("data-luci-patch"))
				links[i].setAttribute("data-luci-patch", "lucky-inline");
			links[i].disabled = false;
		}
	}

	function mount() {
		tagDynamicSheets();
		if (observer) return;
		observer = new MutationObserver(tagDynamicSheets);
		observer.observe(document.head, { childList: true });
	}

	function unmount() {
		if (observer) {
			observer.disconnect();
			observer = null;
		}
	}

	(window.luciPatches ??= {})[PATCH] = { mount: mount, unmount: unmount };
	mount();
})();
