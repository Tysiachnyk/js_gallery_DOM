"use strict";var gallery=document.querySelector("#thumbs"),largeImg=document.querySelector("#largeImg");gallery&&largeImg&&gallery.addEventListener("click",function(e){var r=e.target.closest("a");r&&gallery.contains(r)&&(e.preventDefault(),largeImg.src=r.href,largeImg.alt=r.title||"")});
//# sourceMappingURL=js_gallery_DOM.ada835cc.js.map
