// Typesets the simulations' live equations with KaTeX (falls back to plain text if KaTeX failed to load).
(function () {
  window.mbTex = function (el, tex, plain) {
    if (typeof el === 'string') el = document.querySelector(el);
    if (!el) return;
    if (window.katex) {
      try { window.katex.render(tex, el, { throwOnError: false, displayMode: false }); return; } catch (e) { /* fall through */ }
    }
    el.textContent = plain || tex;
  };
  // number for TeX: thousands separator without extra spacing, true minus sign
  window.mbNum = function (v, d) {
    d = d || 0;
    if (Math.abs(v) < 1e-9) v = 0;
    return v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }).replace(/,/g, '{,}');
  };
  window.mbCol = function (color, tex) { return '\\textcolor{' + color + '}{\\boldsymbol{' + tex + '}}'; };
})();
