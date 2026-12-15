(function () {
  'use strict';

  var counterBase = 'https://countapi.mileshilliard.com/api/v1';
  var visitKey = 'valeronvibelab_site_visits_2026';
  var releaseApi = 'https://api.github.com/repos/ValeronVibeLab/BrainBox/releases/tags/v0.3.1-beta';
  var downloadName = 'BrainBox-Core-0.3.1-beta-win-x64.zip';

  function format(value) {
    return Number(value).toLocaleString(document.documentElement.lang === 'ru' ? 'ru-RU' : 'en-US');
  }

  function label(ru, en) {
    return document.documentElement.lang === 'ru' ? ru : en;
  }

  function addVisitCounter() {
    var footer = document.querySelector('footer .foot');
    if (!footer || document.querySelector('[data-site-visits]')) return;
    var element = document.createElement('span');
    element.dataset.siteVisits = 'true';
    element.className = 'site-counter';
    element.textContent = label('Посещения: …', 'Visits: …');
    footer.appendChild(element);
    fetch(counterBase + '/hit/' + visitKey, { cache: 'no-store' })
      .then(function (response) { return response.ok ? response.json() : null; })
      .then(function (data) {
        if (data && data.value !== undefined) element.textContent = label('Посещения: ', 'Visits: ') + format(data.value);
      })
      .catch(function () { element.remove(); });
  }

  function addDownloadCounter() {
    var links = Array.prototype.slice.call(document.querySelectorAll('a[href*="BrainBox-Core-0.3.1-beta-win-x64.zip"]'));
    if (!links.length || document.querySelector('[data-download-count]')) return;
    var link = links[0];
    var element = document.createElement('div');
    element.dataset.downloadCount = 'true';
    element.className = 'download-counter';
    element.textContent = label('Скачиваний: …', 'Downloads: …');
    link.insertAdjacentElement('afterend', element);
    fetch(releaseApi, { headers: { Accept: 'application/vnd.github+json' }, cache: 'no-store' })
      .then(function (response) { return response.ok ? response.json() : null; })
      .then(function (release) {
        var asset = release && release.assets && release.assets.find(function (item) { return item.name === downloadName; });
        if (asset) element.textContent = label('Скачиваний: ', 'Downloads: ') + format(asset.download_count);
      })
      .catch(function () { element.remove(); });
  }

  function updateLanguageCounters() {
    var visit = document.querySelector('[data-site-visits]');
    if (visit && visit.textContent.indexOf('…') >= 0) visit.textContent = label('Посещения: …', 'Visits: …');
    var download = document.querySelector('[data-download-count]');
    if (download && download.textContent.indexOf('…') >= 0) download.textContent = label('Скачиваний: …', 'Downloads: …');
  }

  function init() {
    var style = document.createElement('style');
    style.textContent = '.site-counter{color:#77798a;font-size:11px;white-space:nowrap}.download-counter{color:#9995aa;font-size:12px;margin-top:6px}.download .download-counter{flex-basis:100%;margin-top:-10px}';
    document.head.appendChild(style);
    var version = document.querySelector('#foot-version');
    if (version) version.textContent = 'Prototype v0.2.9';
    addVisitCounter();
    addDownloadCounter();
    // The site is a small hash-routed SPA. Observe route changes only;
    // watching the whole app DOM can interfere with rendering after navigation.
    window.addEventListener('hashchange', function () {
      window.setTimeout(function () {
        addDownloadCounter();
        updateLanguageCounters();
      }, 0);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
}());
