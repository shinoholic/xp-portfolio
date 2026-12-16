/*
 * Random desktop theme on each visit.
 * d = desktop colour, b = dark title-bar colour.
 * The colour list lives in js/profile.js (PROFILE.site.themes).
 * Loaded in <head> (no defer) so the colours apply before the first paint.
 */
(function () {
  'use strict';

  var fallback = [
    { d: '#1d7f7a', b: '#0a4f4b' },
    { d: '#2b4c9b', b: '#14275a' },
    { d: '#7a3b8f', b: '#451a57' },
    { d: '#2f7d4a', b: '#174a2b' },
    { d: '#b4532a', b: '#6e2a10' },
    { d: '#4b5d6e', b: '#26323d' }
  ];

  var themes = (window.PROFILE && window.PROFILE.site && window.PROFILE.site.themes) || fallback;
  if (!themes.length) {
    themes = fallback;
  }

  var theme = themes[Math.floor(Math.random() * themes.length)];
  var style = document.documentElement.style;

  style.setProperty('--d', theme.d);
  style.setProperty('--b', theme.b);
})();
