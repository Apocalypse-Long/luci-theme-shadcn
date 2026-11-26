"use strict";
/* Preserve smooth SPA navigation on MosDNS pages without colliding with
   router-shadcn.js's link[data-luci-patch="<patch>"] selector. */
(function () {
	var PATCH = "admin-services-mosdns";
	var observer = null;

	function tagDynamicSheets() {
		var s = document.getElementById("mosdns-statistics-styles");
		if (s) {
			if (!s.hasAttribute("data-luci-patch"))
				s.setAttribute("data-luci-patch", "mosdns-inline");
			s.disabled = false;
		}
		var links = document.head.querySelectorAll('link[rel="stylesheet"][href*="/codemirror5/"]');
		for (var i = 0; i < links.length; i++) {
			if (!links[i].hasAttribute("data-luci-patch"))
				links[i].setAttribute("data-luci-patch", "codemirror-inline");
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
		var s = document.getElementById("mosdns-statistics-styles");
		if (s) s.disabled = true;
	}

	(window.luciPatches ??= {})[PATCH] = { mount: mount, unmount: unmount };
	mount();
})();
