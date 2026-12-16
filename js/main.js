/*
 * Page builder + behaviour:
 * - Builds the whole page from js/profile.js (edit that file to change content)
 * - "Read more" toggle for the About timeline
 */
(function () {
  'use strict';

  var PROFILE = window.PROFILE;
  if (!PROFILE) {
    return;
  }

  var aboutOpen = false;

  var TITLE_IDS = {
    tools: 't-tools',
    mod: 't-mod',
    roles: 't-roles',
    contact: 't-contact',
    about: 't-about'
  };

  /* ------------------------------------------------------------------ */
  /* Helpers                                                             */
  /* ------------------------------------------------------------------ */

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function linkAttrs(href, external) {
    var out = ' href="' + esc(href || '#') + '"';
    if (external) {
      out += ' target="_blank" rel="noopener"';
    }
    return out;
  }

  function icon(name, extraClass, size) {
    var attrs = 'class="ic' + (extraClass ? ' ' + extraClass : '') + '" aria-hidden="true"';
    if (size) {
      attrs += ' width="' + size + '" height="' + size + '"';
    }
    return '<svg ' + attrs + '><use href="assets/icons.svg#i-' + esc(name) + '"/></svg>';
  }

  function winBars() {
    return '<div class="wbs" aria-hidden="true"><i></i><i></i><i></i></div>';
  }

  /* ------------------------------------------------------------------ */
  /* Sections                                                            */
  /* ------------------------------------------------------------------ */

  function renderNav() {
    var links = (PROFILE.nav || []).map(function (item) {
      return '<a class="btn" href="#' + esc(item.id) + '">' + esc(item.label) + '</a>';
    }).join('');

    return '<a href="#top" class="btn logo">' + esc(PROFILE.site.brand) + '</a>' +
      '<div class="links">' + links + '</div>';
  }

  function renderHero() {
    var h = PROFILE.hero || {};

    var buttons = (h.buttons || []).map(function (b) {
      var cls = 'btn' + (b.primary ? ' def' : '');
      var ic = icon(b.icon, b.icon === 'mail' ? 'ln' : '', 16);
      return '<a class="' + cls + '"' + linkAttrs(b.href, b.external) + '>' +
        ic + '<span>' + esc(b.label) + '</span></a>';
    }).join('');

    var facts = (h.facts || []).map(function (f) {
      return '<li><b>' + esc(f.year) + '</b>' +
        '<span>' + esc(f.text) + '</span></li>';
    }).join('');

    return '<section class="win rz hero" aria-labelledby="hname">' +
      '<div class="tb"><p>' + esc(h.windowTitle || '') + '</p>' + winBars() + '</div>' +
      '<div class="wb">' +
      '<div>' +
      '<h1 class="name" id="hname">' + esc(h.name) + '<span class="cur" aria-hidden="true"></span></h1>' +
      '<p class="addr sk">' + esc(h.handle) + '</p>' +
      '<p class="desc">' + esc(h.description) + '</p>' +
      '<div class="row">' + buttons + '</div>' +
      '</div>' +
      '<div class="side"><ul class="pane sk mini">' + facts + '</ul></div>' +
      '</div>' +
      '<div class="sbar"><p class="sk">' + esc(h.statusBar) + '</p></div>' +
      '</section>';
  }

  function windowShell(id, titleKey, title, bodyClass, body) {
    var titleId = TITLE_IDS[titleKey];
    return '<section class="win rz" id="' + id + '" aria-labelledby="' + titleId + '">' +
      '<div class="tb"><h2 id="' + titleId + '">' + esc(title) + '</h2>' + winBars() + '</div>' +
      '<div class="wb' + (bodyClass ? ' ' + bodyClass : '') + '">' + body + '</div>' +
      '</section>';
  }

  function renderTools() {
    var section = PROFILE.tools || {};
    var body = (section.items || []).map(function (t) {
      return '<a class="tool k-' + esc(t.icon) + '"' + linkAttrs(t.href, t.external) + '>' +
        '<span class="tile">' + icon(t.icon) + '</span>' +
        '<span class="tn">' + esc(t.name) + '</span>' +
        '<span class="tt">' + esc(t.kind) + '</span>' +
        '</a>';
    }).join('');

    return windowShell('tools', 'tools', section.title, '', '<div class="icons sk">' + body + '</div>');
  }

  function renderCommunities() {
    var section = PROFILE.communities || {};
    var body = (section.items || []).map(function (c) {
      return '<div class="card sk">' +
        (c.badge ? '<div class="kick">' + esc(c.badge) + '</div>' : '') +
        '<div class="cn">' + esc(c.name) + '</div>' +
        '<p class="cd">' + esc(c.text) + '</p>' +
        (c.quote ? '<p class="quote sk">' + esc(c.quote) + '</p>' : '') +
        '</div>';
    }).join('');

    return windowShell('mod', 'mod', section.title, 'grid2', body);
  }

  function renderRoles() {
    var section = PROFILE.roles || {};
    var body = (section.items || []).map(function (r) {
      var link = '';
      if (r.link) {
        link = '<a class="ext"' + linkAttrs(r.link.href, r.link.external !== false) + '>' +
          esc(r.link.label) + '</a>';
      }

      return '<div class="card sk">' +
        (r.pill ? '<span class="pill">' + esc(r.pill) + '</span>' : '') +
        '<div class="ct">' + esc(r.title) + '</div>' +
        '<p class="cd">' + esc(r.text) + '</p>' +
        link +
        '</div>';
    }).join('');

    return windowShell('roles', 'roles', section.title, 'grid2', body);
  }

  function renderContact() {
    var section = PROFILE.contact || {};
    var body = (section.items || []).map(function (c) {
      return '<a class="btn cbtn"' + linkAttrs(c.href, c.external) + '>' +
        '<span class="tile">' + icon(c.icon, c.icon === 'mail' ? 'ln' : '') + '</span>' +
        '<span>' +
        '<span class="cl">' + esc(c.label) + '</span><br>' +
        '<span class="cv">' + esc(c.value) + '</span>' +
        '</span>' +
        '</a>';
    }).join('');

    return windowShell('contact', 'contact', section.title, 'contact', body);
  }

  function renderAbout() {
    var section = PROFILE.about || {};
    var open = aboutOpen ? ' open' : '';

    var timeline = (section.timeline || []).map(function (t) {
      return '<li' + (t.now ? ' class="now"' : '') + '>' +
        '<b>' + esc(t.year) + '</b>' +
        '<span>' + esc(t.text) + '</span>' +
        '</li>';
    }).join('');

    var body =
      '<p class="intro">' + esc(section.intro) + '</p>' +
      '<div class="more' + open + '" id="more"><div>' +
      '<ol class="tl sk">' + timeline + '</ol>' +
      '</div></div>' +
      '<button type="button" class="btn' + open + '" id="atoggle" aria-expanded="' + aboutOpen + '" aria-controls="more">' +
      '<span class="tmore">' + esc(section.moreLabel) + '</span>' +
      '<span class="tless">' + esc(section.lessLabel) + '</span>' +
      icon('chev', 'ln', 12) +
      '</button>';

    return windowShell('about', 'about', section.title, '', body);
  }

  function renderFooter() {
    return '<div class="sbar"><p class="sk">' + esc(PROFILE.footer) + '</p></div>';
  }

  /* ------------------------------------------------------------------ */
  /* Render + events                                                     */
  /* ------------------------------------------------------------------ */

  function render() {
    document.title = PROFILE.site.title;

    document.getElementById('app-nav').innerHTML = renderNav();
    document.getElementById('app-main').innerHTML =
      renderHero() +
      renderTools() +
      renderCommunities() +
      renderRoles() +
      renderContact() +
      renderAbout();
    document.getElementById('app-footer').innerHTML = renderFooter();

    document.getElementById('atoggle').addEventListener('click', toggleAbout);
  }

  function toggleAbout() {
    var more = document.getElementById('more');
    var button = document.getElementById('atoggle');
    aboutOpen = !aboutOpen;

    more.classList.toggle('open', aboutOpen);
    button.classList.toggle('open', aboutOpen);
    button.setAttribute('aria-expanded', String(aboutOpen));
  }

  render();
})();
