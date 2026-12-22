/* مصدر الزيارة على موبايل العميل (21/12): أول لمسة (90 يوم) وآخر لمسة من برا الموقع.
   s=?src · r=دومين اللي جه منه · m=utm_medium · g=إعلان جوجل · t=وقتها. بيتبعت مع الطلب بس. */
(function () {
  var now = Date.now(), ft = null, lt = null;
  try {
    var q = new URLSearchParams(location.search), r = '';
    try { r = new URL(document.referrer).hostname; } catch (e) {}
    if (r === location.hostname) r = '';
    var x = { s: q.get('src') || q.get('utm_source') || '', r: r, m: q.get('utm_medium') || '', g: q.get('gclid') ? 1 : 0, t: now };
    ft = JSON.parse(localStorage.getItem('anas_ft'));
    if (!ft || now - ft.t > 90 * 864e5) { ft = x; localStorage.setItem('anas_ft', JSON.stringify(x)); }
    lt = JSON.parse(localStorage.getItem('anas_lt'));
    if (x.s || x.r || x.m || x.g) { lt = x; localStorage.setItem('anas_lt', JSON.stringify(x)); }
  } catch (e) {}
  window.anasTouch = function () { var o = {}; if (ft) o.ft = ft; if (lt) o.lt = lt; return o; };
})();
