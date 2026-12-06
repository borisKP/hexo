/* global hexo */

'use strict';

// Hexo 8 removed the built-in canonical() helper; provide it for NexT themes.
hexo.extend.helper.register('canonical', function() {
  const base = this.config.url.replace(/\/$/, '');
  const path = '/' + String(this.page.path || '').replace(/^\//, '');
  return `<link rel="canonical" href="${base}${path}">`;
});
