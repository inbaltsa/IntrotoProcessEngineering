// Reports this page's height to the book page that embeds it, so the iframe fits without scrolling.
(function () {
  if (window.parent === window) return;
  var last = 0;
  function send() {
    var h = Math.ceil(document.documentElement.scrollHeight);
    if (h !== last) { last = h; window.parent.postMessage({ mbSimHeight: h }, '*'); }
  }
  if ('ResizeObserver' in window) new ResizeObserver(send).observe(document.body);
  window.addEventListener('load', send);
  document.addEventListener('toggle', send, true);
  send();
})();
