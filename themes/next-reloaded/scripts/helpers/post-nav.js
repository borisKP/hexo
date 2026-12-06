/* global hexo */

'use strict';

hexo.extend.helper.register('post_nav', function(post) {
  const prev = post.prev, next = post.next;
  if (!prev && !next) return '';
  const url_for = this.url_for;
  const __ = this.__;
  let html = '<nav class="nav-post" aria-label="Post navigation"><div class="nav-post-inner">';
  if (prev) {
    html += `<div class="nav-post-prev"><span class="post-meta-item-text">${__('prev_post') || 'Previous'}</span><a href="${url_for(prev.path)}">${prev.title || ''}</a></div>`;
  }
  if (next) {
    html += `<div class="nav-post-next"><span class="post-meta-item-text">${__('next_post') || 'Next'}</span><a href="${url_for(next.path)}">${next.title || ''}</a></div>`;
  }
  html += '</div></nav>';
  return html;
});
