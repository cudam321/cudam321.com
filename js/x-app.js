/* ==========================================================================
   cudam321.com | Profile and timeline
   ========================================================================== */
(function () {
  'use strict';

  const D = window.CUDAM_DATA;
  if (!D) return;

  /* ---- Monochrome Fist Brand Mark (matches site/favicon.svg in pure B&W) ---- */
  const FIST_LOGO = `<svg viewBox="6 6 52 52" aria-hidden="true">
    <defs>
      <mask id="cdm-fist-cut" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
        <rect width="64" height="64" fill="#fff"/>
        <path fill="none" stroke="#000" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" d="M9 35 L38.18 31.42 A5.75 5.75 0 0 1 39.58 42.83 L18.74 45.39"/>
      </mask>
    </defs>
    <g transform="translate(32 32.75) rotate(-8) scale(1.04) translate(-32 -32.75)">
      <path fill="currentColor" mask="url(#cdm-fist-cut)" d="M10 19.375a4.375 4.375 0 0 1 8.75 0V22.5 a1.5 1.5 0 0 0 3 0 V15.875a4.375 4.375 0 0 1 8.75 0V22.5 a1.5 1.5 0 0 0 3 0 V16.875a4.375 4.375 0 0 1 8.75 0V22.5 a1.5 1.5 0 0 0 3 0 V20.875a4.375 4.375 0 0 1 8.75 0V40 a14 14 0 0 1 -14 14 H22 a12 12 0 0 1 -12 -12 Z"/>
    </g>
  </svg>`;

  /* ---- Kubai Animated Line Icon Helper (same geometry for outline & fill!) ---- */
  const ki = (name, size = 20, { fill = false, stroke = 1.85, trigger = 'parent' } = {}) =>
    `<kubai-icon name="${name}" icon-style="line" variant="${fill ? 'fill' : 'outline'}" size="${size}" stroke-width="${stroke}" color="currentColor" trigger="${trigger}"></kubai-icon>`;

  const ICO = {
    brand: FIST_LOGO,
    github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`,
    verified: (sm) => `<svg class="x-verified${sm ? ' x-verified-sm' : ''}" viewBox="0 0 22 22" fill="currentColor" aria-label="Verified"><path d="M20.396 11c-.018-.646-.215-1.275-.57-1.816-.354-.54-.852-.972-1.438-1.246.223-.607.27-1.264.14-1.897-.131-.634-.437-1.218-.882-1.687-.47-.445-1.053-.75-1.687-.882-.633-.13-1.29-.083-1.897.14-.273-.587-.704-1.086-1.245-1.44S11.647 1.62 11 1.604c-.646.017-1.273.213-1.813.568s-.969.854-1.24 1.44c-.608-.223-1.267-.272-1.902-.14-.635.13-1.22.436-1.69.882-.445.47-.749 1.055-.878 1.688-.13.633-.08 1.29.144 1.896-.587.274-1.087.705-1.443 1.245-.356.54-.555 1.17-.574 1.817.02.647.218 1.276.574 1.817.356.54.856.972 1.443 1.245-.224.606-.274 1.263-.144 1.896.13.634.433 1.218.877 1.688.47.443 1.054.747 1.687.878.633.132 1.29.084 1.897-.136.274.586.705 1.084 1.246 1.439.54.354 1.17.551 1.816.569.647-.016 1.276-.213 1.817-.567s.972-.854 1.245-1.44c.604.239 1.266.296 1.903.164.636-.132 1.22-.447 1.68-.907.46-.46.776-1.044.908-1.681s.075-1.299-.165-1.903c.586-.274 1.084-.705 1.439-1.246.354-.54.551-1.17.569-1.816zM9.662 14.85l-3.429-3.428 1.293-1.302 2.072 2.072 4.4-4.794 1.347 1.246z"/></svg>`,
    home: (on) => ki('home', 26, { fill: on, stroke: on ? 2.1 : 1.9 }),
    search: (sz = 26) => ki('search', sz, { stroke: 1.9 }),
    work: (on) => ki('briefcase', 26, { fill: on, stroke: on ? 2.1 : 1.9 }),
    builds: (on) => ki('terminal', 26, { fill: on, stroke: on ? 2.1 : 1.9 }),
    about: (on) => ki('user', 26, { fill: on, stroke: on ? 2.1 : 1.9 }),
    love: (on) => ki('heart', 26, { fill: on, stroke: on ? 2.1 : 1.9 }),
    mail: (sz = 26) => ki('mail', sz, { stroke: 1.9 }),
    display: (sz = 26) => ki('sun-moon', sz, { stroke: 1.9 }),
    warning: (sz = 26) => ki('triangle-alert', sz, { stroke: 1.9 }),
    quill: ki('feather', 22, { stroke: 1.9 }),
    /* Native X post icons (exact x.com SVGs) */
    more: () => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 12c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2-2-.9-2-2zm9 2c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm7 0c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5C7 3.12 8.12 2 9.5 2h5C15.88 2 17 3.12 17 4.5v5.26L20.12 16H13v5l-1 2-1-2v-5H3.88L7 9.76V4.5z"/></svg>`,
    repost: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.5 3.88l4.432 4.14-1.364 1.46L5.5 7.55V16c0 1.1.896 2 2 2H13v2H7.5c-2.209 0-4-1.79-4-4V7.55L1.432 9.48.068 8.02 4.5 3.88zM16.5 6H11V4h5.5c2.209 0 4 1.79 4 4v8.45l2.068-1.93 1.364 1.46-4.432 4.14-4.432-4.14 1.364-1.46 2.068 1.93V8c0-1.1-.896-2-2-2z"/></svg>`,
    repostCtx: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.5 3.88l4.432 4.14-1.364 1.46L5.5 7.55V16c0 1.1.896 2 2 2H13v2H7.5c-2.209 0-4-1.79-4-4V7.55L1.432 9.48.068 8.02 4.5 3.88zM16.5 6H11V4h5.5c2.209 0 4 1.79 4 4v8.45l2.068-1.93 1.364 1.46-4.432 4.14-4.432-4.14 1.364-1.46 2.068 1.93V8c0-1.1-.896-2-2-2z"/></svg>`,
    reply: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M1.751 10c0-4.42 3.584-8 8.005-8h4.366c4.49 0 8.129 3.64 8.129 8.13 0 2.96-1.607 5.68-4.196 7.11l-8.054 4.46v-3.69h-.067c-4.49.1-8.183-3.51-8.183-8.01zm8.005-6c-3.317 0-6.005 2.69-6.005 6 0 3.37 2.77 6.08 6.138 6.01l.351-.01h1.761v2.3l5.087-2.81c1.951-1.08 3.163-3.13 3.163-5.36 0-3.39-2.744-6.13-6.129-6.13H9.756z"/></svg>`,
    like: (on) => on
      ? `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.884 13.19c-1.351 2.48-4.001 5.12-8.379 7.67l-.503.3-.504-.3c-4.379-2.55-7.029-5.19-8.382-7.67-1.36-2.5-1.41-4.86-.514-6.67.887-1.79 2.647-2.91 4.601-3.01 1.651-.09 3.368.56 4.798 2.01 1.429-1.45 3.146-2.1 4.796-2.01 1.954.1 3.714 1.22 4.601 3.01.896 1.81.846 4.17-.514 6.67z"/></svg>`
      : `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.697 5.5c-1.222-.06-2.679.51-3.89 2.16l-.805 1.09-.806-1.09C9.984 6.01 8.526 5.44 7.304 5.5c-1.243.07-2.349.78-2.91 1.91-.552 1.12-.633 2.78.479 4.82 1.074 1.97 3.257 4.27 7.129 6.61 3.87-2.34 6.052-4.64 7.126-6.61 1.111-2.04 1.03-3.7.477-4.82-.561-1.13-1.666-1.84-2.908-1.91zm4.187 7.69c-1.351 2.48-4.001 5.12-8.379 7.67l-.503.3-.504-.3c-4.379-2.55-7.029-5.19-8.382-7.67-1.36-2.5-1.41-4.86-.514-6.67.887-1.79 2.647-2.91 4.601-3.01 1.651-.09 3.368.56 4.798 2.01 1.429-1.45 3.146-2.1 4.796-2.01 1.954.1 3.714 1.22 4.601 3.01.896 1.81.846 4.17-.514 6.67z"/></svg>`,
    views: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8.75 21V3h2v18h-2zM18 21V8.5h2V21h-2zM4 21l.004-10h2L6 21H4zm9.248 0v-7h2v7h-2z"/></svg>`,
    bookmark: (on) => on
      ? `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 4.5C4 3.12 5.119 2 6.5 2h11C18.881 2 20 3.12 20 4.5v18.44l-8-5.71-8 5.71V4.5z"/></svg>`
      : `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 4.5C4 3.12 5.119 2 6.5 2h11C18.881 2 20 3.12 20 4.5v18.44l-8-5.71-8 5.71V4.5zM6.5 4c-.276 0-.5.22-.5.5v14.56l6-4.29 6 4.29V4.5c0-.28-.224-.5-.5-.5h-11z"/></svg>`,
    share: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.59l5.7 5.7-1.41 1.42L13 6.41V16h-2V6.41l-3.3 3.3-1.41-1.42L12 2.59zM21 15l-.02 3.51c0 1.38-1.12 2.49-2.5 2.49H5.5C4.11 21 3 19.88 3 18.5V15h2v3.5c0 .28.22.5.5.5h12.98c.28 0 .5-.22.5-.5L19 15h2z"/></svg>`,
    briefcase: ki('briefcase', 16, { stroke: 1.8, trigger: 'none' }),
    location: ki('map-pin', 16, { stroke: 1.8, trigger: 'none' }),
    link: ki('link', 16, { stroke: 1.8, trigger: 'none' }),
    calendar: ki('calendar', 16, { stroke: 1.8, trigger: 'none' }),
    check: ki('check', 15, { stroke: 2.2, trigger: 'none' }),
    play: ki('play', 14, { fill: true, stroke: 1.8 }),
    ext: ki('external-link', 14, { stroke: 1.85, trigger: 'none' })
  };

  /* ---- Persistent UI State ---- */
  const lsGet = (k, fallback) => {
    try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
  };
  const lsSet = (k, v) => {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch {}
  };

  const initHash = location.hash.slice(1) === 'media' ? 'love' : location.hash.slice(1);
  const state = {
    tab: ['posts', 'work', 'builds', 'about', 'love'].includes(initHash) ? initHash : 'posts',
    bioLang: 'en',
    theme: lsGet('cdm_x_theme', 'dark'),
    accent: lsGet('cdm_x_accent', 'blue'),
    following: lsGet('cdm_x_following', false),
    likes: lsGet('cdm_x_likes', {}),
    reposts: lsGet('cdm_x_reposts', {}),
    bookmarks: lsGet('cdm_x_bookmarks', {}),
    pollVote: lsGet('cdm_x_poll_cats', null),
    search: '',
    expandedPosts: false,
    expandedOrigin: false,
    expandedLore: false,
    musicIdx: 0,
    musicOpen: false,
    dmOpen: false,
    focusIdx: -1
  };

  const UI = D.uiCopy;

  /* ---- Utilities ---- */
  const esc = (s) => String(s || '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  function linkify(text) {
    return esc(text).replace(
      /(@[A-Za-z0-9_]+|\$[A-Za-z]{2,8}|(?<!&)#[A-Za-z0-9_]+|https?:\/\/[^\s<]+|(?:unrlzd\.trade|bullet\.xyz|giac\.ai|amige\.app|everythingisnrg\.xyz|cudam321\.com|github\.com\/cudam321))/g,
      (m) => {
        if (m.startsWith('@')) {
          const handleKey = m.slice(1);
          const h = D.handles[handleKey];
          const href = h ? h.url : `https://x.com/${handleKey}`;
          const hoverAttr = h ? ` data-hover-handle="${esc(handleKey)}"` : '';
          return `<a class="x-mention" href="${esc(href)}" target="_blank" rel="noopener noreferrer"${hoverAttr}>${m}</a>`;
        }
        if (m.startsWith('$')) {
          return `<a class="x-cashtag" href="https://x.com/search?q=${encodeURIComponent(m)}" target="_blank" rel="noopener noreferrer">${m}</a>`;
        }
        if (m.startsWith('#')) {
          return `<a class="x-hashtag" href="https://x.com/hashtag/${encodeURIComponent(m.slice(1))}" target="_blank" rel="noopener noreferrer">${m}</a>`;
        }
        const url = m.startsWith('http') ? m : `https://${m}`;
        return `<a class="x-link" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${m}</a>`;
      }
    );
  }

  function renderParagraphs(text) {
    return String(text || '').split('\n\n').map((p) => `<p>${linkify(p).replace(/\n/g, '<br>')}</p>`).join('');
  }

  function renderMediaAttachment(item) {
    if (!item) return '';
    if (item.video && item.video.src) {
      const posterAttr = item.video.poster ? ` poster="${esc(item.video.poster)}"` : '';
      return `
        <div class="x-post-video">
          <video src="${esc(item.video.src)}"${posterAttr} aria-label="${esc(item.alt || item.text)}" ${window.matchMedia('(prefers-reduced-motion: reduce)').matches ? '' : 'autoplay'} loop muted playsinline controls preload="metadata"></video>
        </div>`;
    }
    if (Array.isArray(item.images) && item.images.length >= 2) {
      const imgs = item.images.slice(0, 4);
      const cls = imgs.length >= 4 ? 'cols-4' : 'cols-2';
      return `
        <div class="x-post-media-grid ${cls}">
          ${imgs.map((img, i) => {
            const src = typeof img === 'string' ? img : img.src;
            const cap = typeof img === 'string' ? '' : (img.cap || '');
            const title = typeof img === 'string' ? (item.alt?.[i] || '') : (img.title || '');
            return `<button data-act="lightbox" data-src="${esc(src)}" data-title="${esc(title)}" data-cap="${esc(cap)}" aria-label="View ${esc(title || i + 1)}"><img src="${esc(src)}" alt="${esc(title || 'Photo')}" loading="lazy"></button>`;
          }).join('')}
        </div>`;
    }
    if (item.image) {
      return `
        <button class="x-post-media" style="width:100%;display:block;text-align:left;" data-act="lightbox" data-src="${esc(item.image)}" data-title="${esc(item.imageTitle || D.profile.name)}" data-cap="${esc(item.imageCap || '')}" aria-label="View photo · ${esc(item.alt || item.text)}">
          <img src="${esc(item.image)}" alt="${esc(item.alt || item.imageTitle || item.text)}" loading="lazy">
        </button>`;
    }
    return '';
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    document.documentElement.setAttribute('data-accent', state.accent);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.content = state.theme === 'light' ? '#ffffff' : state.theme === 'dim' ? '#15202b' : '#000000';
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('x-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('open');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('open'), 2600);
  }

  /* ---- Post Renderer ---- */
  function postActionsHtml(id, counts = {}, replyTitle = '') {
    const liked = !!state.likes[id];
    const reposted = !!state.reposts[id];
    const bookmarked = !!state.bookmarks[id];
    const r = counts.replies || '';
    const rp = (counts.reposts || 0) + (reposted ? 1 : 0);
    const lk = (counts.likes || 0) + (liked ? 1 : 0);
    const vw = counts.views || '';
    return `
      <div class="x-actions" role="group" aria-label="Post actions">
        <span class="x-act-slot">
          <button class="x-act reply" data-act="reply" data-reply-to="${esc(replyTitle || D.profile.handle)}" aria-label="Reply">
            <span class="x-act-ico">${ICO.reply}</span>${r ? `<span class="x-act-num">${esc(r)}</span>` : ''}
          </button>
        </span>
        <span class="x-act-slot">
          <button class="x-act repost${reposted ? ' on' : ''}" data-act="repost" data-post="${esc(id)}" aria-pressed="${reposted}" aria-label="Repost">
            <span class="x-act-ico">${ICO.repost}</span>${rp ? `<span class="x-act-num">${esc(rp)}</span>` : ''}
          </button>
        </span>
        <span class="x-act-slot">
          <button class="x-act like${liked ? ' on' : ''}" data-act="like" data-post="${esc(id)}" aria-pressed="${liked}" aria-label="Like">
            <span class="x-act-ico">${ICO.like(liked)}</span>${lk ? `<span class="x-act-num">${esc(lk)}</span>` : ''}
          </button>
        </span>
        <span class="x-act-slot">
          <button class="x-act views" data-act="views" aria-label="Views">
            <span class="x-act-ico">${ICO.views}</span>${vw ? `<span class="x-act-num">${esc(vw)}</span>` : ''}
          </button>
        </span>
        <span class="x-act-pair">
          <button class="x-act bookmark${bookmarked ? ' on' : ''}" data-act="bookmark" data-post="${esc(id)}" aria-pressed="${bookmarked}" aria-label="Bookmark">
            <span class="x-act-ico">${ICO.bookmark(bookmarked)}</span>
          </button>
          <button class="x-act share" data-act="share" data-post="${esc(id)}" aria-label="Share link">
            <span class="x-act-ico">${ICO.share}</span>
          </button>
        </span>
      </div>`;
  }

  function renderPost({
    id,
    ctxIcon,
    ctxLabel,
    author,
    time,
    timeUrl,
    bodyHtml,
    counts,
    thread,
    threadCont,
    searchText = ''
  }) {
    const a = author || {
      name: D.profile.name,
      handle: D.profile.handle,
      avatar: D.profile.avatar,
      verified: true,
      hoverKey: 'cudam321'
    };
    const cls = `x-post${thread ? ' in-thread' : ''}${threadCont ? ' thread-cont' : ''}`;
    const avatarHtml = `<img class="x-avatar" src="${esc(a.avatar)}" alt="${esc(a.name)}" width="38" height="38" loading="lazy">`;

    const timeEl = time
      ? (timeUrl
          ? `<span class="x-post-dot">·</span><a class="x-post-time" href="${esc(timeUrl)}" target="_blank" rel="noopener noreferrer">${esc(time)}</a>`
          : `<span class="x-post-dot">·</span><span class="x-post-time">${esc(time)}</span>`)
      : '';

    const ctxHtml = ctxLabel
      ? `<div class="x-post-ctx"><span class="x-post-ctx-ico">${ctxIcon}</span><span>${esc(ctxLabel)}</span></div>`
      : '';

    return `
      <article class="${cls}" id="post-${esc(id)}" data-search="${esc(searchText.toLowerCase())}">
        ${ctxHtml}
        <div class="x-post-row">
          <div class="x-post-gutter">
            <a href="${esc(a.url || D.profile.xUrl)}" target="_blank" rel="noopener noreferrer" data-hover-handle="${esc(a.hoverKey || 'cudam321')}">${avatarHtml}</a>
            ${thread ? '<span class="x-thread-line" aria-hidden="true"></span>' : ''}
          </div>
          <div class="x-post-main">
            <header class="x-post-head">
              <a class="x-post-author" href="${esc(a.url || D.profile.xUrl)}" target="_blank" rel="noopener noreferrer" data-hover-handle="${esc(a.hoverKey || 'cudam321')}">
                <span class="x-post-name">${esc(a.name)}</span>
                ${a.verified ? ICO.verified(true) : ''}
              </a>
              <span class="x-post-handle">${esc(a.handle)}</span>
              ${timeEl}
              <span class="x-post-head-right">
                <button class="x-post-more" data-act="post-menu" data-post="${esc(id)}" data-url="${esc(timeUrl || '')}" aria-label="More options" aria-haspopup="menu">${ICO.more()}</button>
              </span>
            </header>
            <div class="x-post-body">${bodyHtml}</div>
            ${postActionsHtml(id, counts, a.handle)}
          </div>
        </div>
      </article>`;
  }

  /* ---- Feed Blocks ---- */
  function pinnedPostHtml() {
    const pp = D.pinnedPost;
    let body = renderParagraphs(pp.text);
    body += renderMediaAttachment(pp);
    if (Array.isArray(pp.stats) && pp.stats.length) {
      body += `
        <div class="x-stats-grid">
          ${pp.stats.map((s) => `<div class="x-stat-cell"><div class="x-stat-val">${esc(s.val)}</div><div class="x-stat-lbl">${esc(s.lbl)}</div></div>`).join('')}
        </div>`;
    }
    return renderPost({
      id: 'pinned-intro',
      ctxIcon: ICO.pin,
      ctxLabel: 'Pinned',
      time: pp.time,
      bodyHtml: body,
      counts: pp.counts,
      searchText: `${D.profile.realName} ${pp.text} ${pp.alt} pinned intro`
    });
  }

  function buildCardPostHtml(b, idx, asThread) {
    const body = `
      ${renderParagraphs(b.postText)}
      ${renderMediaAttachment(b)}
      <a class="x-card x-link-card" href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">
        <div class="x-link-card-thumb${b.paddedLogo ? ' padded' : ''}">
          <img src="${esc(b.logo)}" alt="${esc(b.name)}" loading="lazy">
        </div>
        <div class="x-link-card-body">
          <div class="x-link-card-domain">
            <span>${esc(b.domain)}${b.statusLabel ? ` · ${esc(b.statusLabel)}` : ''}</span>
          </div>
          <div class="x-link-card-title">${esc(b.name)} · ${esc(b.role)}</div>
          <div class="x-link-card-desc">${esc(b.tagline)}</div>
        </div>
      </a>`;
    return renderPost({
      id: `build-${b.id}`,
      time: b.time,
      bodyHtml: body,
      counts: b.counts,
      thread: asThread && idx < D.builds.length - 1,
      threadCont: asThread && idx > 0,
      searchText: `${b.name} ${b.domain} ${b.role} ${b.tagline} ${b.postText} build founder`
    });
  }

  function feedPostHtml(p) {
    let author = null;
    let ctxIcon = null;
    let ctxLabel = null;
    if (p.repostOf) {
      ctxIcon = ICO.repostCtx;
      ctxLabel = 'cudam reposted';
      author = {
        name: p.repostOf.name,
        handle: p.repostOf.handle,
        avatar: p.repostOf.avatar,
        verified: p.repostOf.verified,
        hoverKey: p.repostOf.handle.replace(/^@/, ''),
        url: `https://x.com/${p.repostOf.handle.replace(/^@/, '')}`
      };
    }
    let body = renderParagraphs(p.text) + renderMediaAttachment(p);
    if (p.quote) {
      const q = p.quote;
      body += `
        <div class="x-card x-quote" data-open-url="${esc(q.url)}" role="link" tabindex="0">
          <div class="x-quote-head">
            <img class="x-avatar x-avatar-sm" src="${esc(q.avatar)}" alt="${esc(q.name)}" width="18" height="18" loading="lazy">
            <strong>${esc(q.name)}</strong>
            ${q.verified ? ICO.verified(true) : ''}
            <span>${esc(q.handle)}</span>
          </div>
          <div class="x-quote-text">${renderParagraphs(q.text)}</div>
        </div>`;
    }
    return renderPost({
      id: `${D.personalPosts.includes(p) ? 'p' : 'live'}-${p.id}`,
      ctxIcon,
      ctxLabel,
      author,
      time: p.time,
      timeUrl: p.url,
      bodyHtml: body,
      counts: p.counts,
      searchText: `${p.text} ${p.alt || ''} ${p.id} ${p.repostOf ? p.repostOf.name : ''} ${p.quote ? p.quote.text : ''}`
    });
  }

  function pollPostHtml() {
    const voted = state.pollVote !== null;
    const opts = D.poll.options.map((o, i) => ({
      ...o,
      votes: o.votes + (state.pollVote === i ? 1 : 0)
    }));
    const total = opts.reduce((s, o) => s + o.votes, 0);
    const maxVotes = Math.max(...opts.map((o) => o.votes));

    const optsHtml = opts.map((o, i) => {
      const pct = total ? Math.round((o.votes / total) * 100) : 0;
      if (!voted) {
        return `<button class="x-poll-opt" data-act="vote" data-idx="${i}">${esc(o.label)}</button>`;
      }
      const chosen = state.pollVote === i;
      const winner = o.votes === maxVotes;
      return `
        <div class="x-poll-opt${chosen ? ' chosen' : ''}${winner ? ' winner' : ''}">
          <span class="x-poll-bar" style="width:${pct}%"></span>
          <span class="x-poll-opt-text">${esc(o.label)}${chosen ? ICO.check : ''}</span>
          <span class="x-poll-opt-pct">${pct}%</span>
        </div>`;
    }).join('');

    const body = `
      <p>${esc(D.poll.question)}</p>
      <div class="x-poll${voted ? ' voted' : ''}">${optsHtml}</div>
      <div class="x-poll-foot">${esc(voted ? UI.pollVoted : UI.pollHint)} · <button class="x-link" data-act="open-compose" style="font-size:12.5px;">or DM me</button></div>`;

    return renderPost({
      id: 'poll-cats',
      time: D.poll.time,
      bodyHtml: body,
      counts: { replies: 16, reposts: 4, likes: 88, views: '2.9K' },
      searchText: `poll ${D.poll.question}`
    });
  }

  function workThreadHtml(limit) {
    const items = limit ? D.work.slice(0, limit) : D.work;
    const header = renderPost({
      id: 'work-header',
      time: '2017–2026',
      thread: true,
      bodyHtml: renderParagraphs(UI.workIntro),
      counts: { replies: 9, reposts: 14, likes: 118, views: '9.4K' },
      searchText: 'work receipts career history experience'
    });

    const rows = items.map((w, i) => {
      const isLast = i === items.length - 1;
      let cardHtml = '';
      if (w.quote) {
        const q = w.quote;
        const qOpen = q.url ? ` data-open-url="${esc(q.url)}" role="link" tabindex="0"` : '';
        cardHtml = `
          <div class="x-card x-quote"${qOpen}>
            <div class="x-quote-head">
              <img class="x-avatar x-avatar-sm" src="${esc(q.avatar)}" alt="${esc(q.name)}" width="18" height="18" loading="lazy">
              <strong>${esc(q.name)}</strong>
              ${q.verified ? ICO.verified(true) : ''}
              <span>${esc(q.handle)}</span>
            </div>
            ${q.text ? `<div class="x-quote-text">${renderParagraphs(q.text)}</div>` : ''}
            ${renderMediaAttachment(q)}
          </div>`;
      } else {
        const openAttr = w.url ? ` data-open-url="${esc(w.url)}" role="link" tabindex="0"` : '';
        cardHtml = `
          <div class="x-card x-quote"${openAttr}>
            <div class="x-quote-head">
              <img class="x-avatar x-avatar-sm" src="${esc(w.logo)}" alt="${esc(w.name)}" width="18" height="18" loading="lazy">
              <strong>${esc(w.name)}</strong>
              <span>· ${esc(w.type)}</span>
            </div>
            <div class="x-quote-text">${esc(w.metric)}</div>
            <div class="x-quote-meta">
              <span class="x-meta-tag">${esc(w.role)} · ${esc(w.year)}</span>
              ${w.url ? `<span class="x-link" style="margin-left:auto;display:inline-flex;align-items:center;gap:4px;">Visit ${ICO.ext}</span>` : ''}
            </div>
          </div>`;
      }
      const body = `<p>${linkify(w.summary)}</p>${cardHtml}`;
      return renderPost({
        id: `work-${i}`,
        time: w.year,
        timeUrl: w.url || undefined,
        thread: !isLast,
        threadCont: true,
        bodyHtml: body,
        counts: w.counts,
        searchText: `${w.name} ${w.type} ${w.role} ${w.metric} ${w.summary} ${w.year}`
      });
    }).join('');

    return header + rows;
  }

  function toolsPostHtml() {
    const rows = D.tools.map((t) => `
      <a class="x-list-row" href="${esc(t.url)}" target="_blank" rel="noopener noreferrer">
        <div style="min-width:0;">
          <div style="font-weight:700;font-family:var(--mono);font-size:13px;color:var(--accent);">${esc(t.name)}</div>
          <div style="color:var(--dim);font-size:12.5px;margin-top:2px;">${esc(t.desc)}</div>
        </div>
        <span style="color:var(--dim);flex:none;">${ICO.ext}</span>
      </a>`).join('');

    const body = `
      ${renderParagraphs(UI.toolsIntro)}
      <div class="x-list-card">${rows}</div>`;

    return renderPost({
      id: 'tools-list',
      time: 'GitHub',
      bodyHtml: body,
      counts: { replies: 12, reposts: 21, likes: 114, views: '7.6K' },
      searchText: `github tools ai agents ${D.tools.map((t) => `${t.name} ${t.desc}`).join(' ')}`
    });
  }

  function originArticleHtml() {
    const o = D.originStory;
    const expanded = state.expandedOrigin;
    const body = `
      ${renderParagraphs(UI.originIntro)}
      <div class="x-card">
        <div class="x-article-card-cover">
          <img src="images/x/banner.jpg" alt="Origin story cover" loading="lazy">
          <span class="x-article-badge">Article</span>
        </div>
        <div class="x-article-card-body">
          <div class="x-article-card-title">${esc(o.title)}</div>
          <div class="x-article-card-excerpt">${esc(o.excerpt)}</div>
          ${expanded ? `<div class="x-article-expanded">${o.paragraphs.slice(1).map((p) => `<p>${linkify(p)}</p>`).join('')}</div>` : ''}
          <button class="x-link" data-act="toggle-origin" style="margin-top:9px;font-size:13.5px;font-weight:600;">
            ${expanded ? 'Show less' : 'Read full article'}
          </button>
        </div>
      </div>`;

    return renderPost({
      id: 'origin-article',
      time: 'Origin',
      bodyHtml: body,
      counts: { replies: 15, reposts: 19, likes: 143, views: '9.2K' },
      searchText: `origin story about bio ${o.title} ${o.paragraphs.join(' ')}`
    });
  }

  function skillsPostHtml() {
    const row = (s) => `
      <div class="x-list-row">
        <span>${esc(s.name)}</span>
        <span style="display:inline-flex;align-items:center;gap:10px;">
          <span style="font-size:12px;color:var(--dim);font-family:var(--mono);">${esc(s.lv)}</span>
          <span class="x-skill-bar"><span class="x-skill-fill" style="width:${s.pct}%"></span></span>
        </span>
      </div>`;

    const body = `
      ${renderParagraphs(UI.skillsIntro)}
      <div class="x-list-card">
        <div class="x-list-row" style="background:var(--bg-elevated);font-weight:700;font-size:11.5px;letter-spacing:0.04em;color:var(--dim);">Marketing</div>
        ${D.skills.gtm.map(row).join('')}
        <div class="x-list-row" style="background:var(--bg-elevated);font-weight:700;font-size:11.5px;letter-spacing:0.04em;color:var(--dim);">BUILD</div>
        ${D.skills.build.map(row).join('')}
      </div>
      <div class="x-chip-row">${D.skills.toolbox.map((t) => `<span class="x-chip">${esc(t)}</span>`).join('')}</div>`;

    return renderPost({
      id: 'skills-arsenal',
      time: 'Skills',
      bodyHtml: body,
      counts: { replies: 8, reposts: 11, likes: 74, views: '4.5K' },
      searchText: `skills arsenal capabilities gtm build toolbox ${D.skills.toolbox.join(' ')}`
    });
  }

  function speedrunThreadHtml() {
    const rows = D.speedrun.map((s) => `
      <div class="x-list-row" style="align-items:flex-start;">
        <span style="font-family:var(--mono);font-size:12px;font-weight:700;color:var(--accent);flex:none;width:48px;">${esc(s.day)}</span>
        <span style="flex:1;color:var(--text);">${esc(s.text)}</span>
      </div>`).join('');

    const body = `
      ${renderParagraphs(UI.speedrunIntro)}
      <div class="x-list-card">${rows}</div>`;

    return renderPost({
      id: 'speedrun',
      time: 'Speedrun',
      bodyHtml: body,
      counts: { replies: 13, reposts: 28, likes: 152, views: '11.4K' },
      searchText: `speedrun 5 day launch playbook`
    });
  }

  function horizonPostHtml() {
    const rows = D.horizon.map((h) => `
      <div class="x-list-row">
        <span style="${h.done ? 'text-decoration:line-through;color:var(--dim);' : ''}">${h.done ? '✓ ' : '○ '}${esc(h.text)}</span>
        <span class="x-meta-tag">${esc(h.status)}</span>
      </div>`).join('');

    const body = `
      ${renderParagraphs(UI.horizonIntro)}
      <div class="x-list-card">${rows}</div>`;

    return renderPost({
      id: 'horizon',
      time: 'To do',
      bodyHtml: body,
      counts: { replies: 10, reposts: 8, likes: 91, views: '4.1K' },
      searchText: `horizon dreams goals legacy animal shelters inbox zero`
    });
  }

  function stardustPostHtml() {
    const s = D.stardust;
    const expanded = state.expandedLore;
    const galaxy = D.personalPosts.find((post) => post.id === 'old-site');
    const body = `
      <p>${esc(s.title)}</p>
      ${renderMediaAttachment(galaxy)}
      <div class="x-card">
        <div class="x-article-card-body">
          <p style="font-size:14px;line-height:20px;">${esc(s.paragraphs[0])}</p>
          ${expanded
            ? `<div class="x-article-expanded">${s.paragraphs.slice(1).map((p) => `<p>${esc(p)}</p>`).join('')}</div>`
            : `<p style="margin-top:8px;color:var(--dim);font-size:13.5px;">${esc(s.paragraphs[1].slice(0, 145))}…</p>`}
          <button class="x-link" data-act="toggle-lore" style="margin-top:9px;font-size:13.5px;font-weight:600;">
            ${expanded ? 'Show less' : 'Read full piece'}
          </button>
        </div>
      </div>`;

    return renderPost({
      id: 'stardust-lore',
      time: 'Lore',
      bodyHtml: body,
      counts: { replies: 19, reposts: 22, likes: 187, views: '8.7K' },
      searchText: `stardust lore one in a million million universe stars`
    });
  }

  function contactPostHtml() {
    const body = `
      ${renderParagraphs(UI.contactIntro)}
      <div class="x-list-card">
        <a class="x-list-row" href="${esc(D.profile.dmUrl)}" target="_blank" rel="noopener noreferrer">
          <span>X (DMs open)</span><strong style="color:var(--accent);">@cudam321 ↗</strong>
        </a>
        <a class="x-list-row" href="mailto:${esc(D.profile.email)}">
          <span>Email</span><strong>${esc(D.profile.email)}</strong>
        </a>
        <a class="x-list-row" href="${esc(D.profile.githubUrl)}" target="_blank" rel="noopener noreferrer">
          <span>GitHub</span><strong>github.com/cudam321</strong>
        </a>
        <a class="x-list-row" href="${esc(D.profile.linkedinUrl)}" target="_blank" rel="noopener noreferrer">
          <span>LinkedIn</span><strong>Tuan Hoang</strong>
        </a>
      </div>`;

    return renderPost({
      id: 'contact-post',
      time: 'Contact',
      bodyHtml: body,
      counts: { replies: 7, reposts: 5, likes: 62, views: '3.3K' },
      searchText: 'contact basecamp email dm hire linkedin github cudam321@gmail.com'
    });
  }

  function mediaTabHtml() {
    const musicTiles = D.music.map((m, i) => `
      <button class="x-media-tile" data-act="play-track" data-idx="${i}" data-kubai-trigger aria-label="Play ${esc(m.title)} by ${esc(m.artist)}">
        <img src="${esc(m.cover)}" alt="${esc(m.title)}" loading="lazy">
        <span class="x-media-play-badge">${ICO.play}</span>
        <span class="x-media-tile-cap">
          <strong>${esc(m.title)}</strong>
          <span>${esc(m.artist)}</span>
        </span>
      </button>`).join('');

    const filmTiles = D.films.map((f, i) => `
      <button class="x-media-tile" data-act="lightbox" data-src="${esc(f.img)}" data-title="${esc(f.title)}" data-cap="${esc(f.takeaway)}" aria-label="Inspect ${esc(f.title)}">
        <img src="${esc(f.img)}" alt="${esc(f.title)}" loading="lazy">
        <span class="x-media-tile-cap">
          <strong>${esc(f.title)}</strong>
          <span>#${i + 1}</span>
        </span>
      </button>`).join('');

    const activeTrack = D.music[state.musicIdx];
    const embedSlot = state.musicOpen ? `
      <div style="padding:12px 15px;border-bottom:1px solid var(--border);background:var(--bg-elevated);">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;font-size:13px;">
          <span><strong>Now playing</strong> · ${esc(activeTrack.title)} · ${esc(activeTrack.artist)}</span>
          <button class="x-link" data-act="close-music" style="font-size:13px;">Close</button>
        </div>
        <iframe src="https://open.spotify.com/embed/track/${esc(activeTrack.id)}?utm_source=generator&theme=0" width="100%" height="80" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" style="border-radius:12px;display:block;"></iframe>
      </div>` : '';

    return `
      <div class="x-media-section-head">On repeat <span>${esc(UI.musicHint)}</span></div>
      ${embedSlot}
      <div class="x-media-grid">${musicTiles}</div>
      <div class="x-media-section-head">Top 5 <span>${esc(UI.filmHint)}</span></div>
      <div class="x-media-grid">${filmTiles}</div>
      ${stardustPostHtml()}`;
  }

  /* ---- Render Main Timeline (Personal + Media + Real Tweets interleaved!) ---- */
  function renderFeed() {
    const feedEl = document.getElementById('x-feed');
    if (!feedEl) return;

    const q = state.search.trim().toLowerCase();
    const posts = D.feedPosts;

    let html = '';
    if (q) {
      const allPosts = [
        pinnedPostHtml(),
        ...posts.map(feedPostHtml),
        pollPostHtml(),
        ...D.builds.map((b, i) => buildCardPostHtml(b, i, false)),
        workThreadHtml(),
        toolsPostHtml(),
        originArticleHtml(),
        skillsPostHtml(),
        speedrunThreadHtml(),
        horizonPostHtml(),
        stardustPostHtml(),
        contactPostHtml()
      ].join('');

      const tmp = document.createElement('div');
      tmp.innerHTML = allPosts;
      const matches = [...tmp.querySelectorAll('.x-post')].filter((el) => {
        const hay = (el.getAttribute('data-search') || '') + ' ' + el.textContent.toLowerCase();
        return hay.includes(q);
      });

      html = `
        <div class="x-filter-banner">
          <span>Showing <strong>${matches.length}</strong> ${matches.length === 1 ? 'post' : 'posts'} for “${esc(state.search)}”</span>
          <button data-act="clear-search">Clear</button>
        </div>
        ${matches.length ? matches.map((m) => m.outerHTML).join('') : `<div class="x-end">Nothing matched “${esc(state.search)}”. ${esc(UI.emptySearch)}</div>`}`;
    } else if (state.tab === 'posts') {
      const feedBlocks = [
        pinnedPostHtml(),
        ...posts.map((post) => {
          let block = feedPostHtml(post);
          if (post.id === 'gm-near') block += pollPostHtml();
          if (post.id === 'unrlzd-bts') block += buildCardPostHtml(D.builds[0], 0, false);
          return block;
        }),
        state.expandedPosts
          ? [
              workThreadHtml(),
              buildCardPostHtml(D.builds[1], 1, false),
              buildCardPostHtml(D.builds[2], 2, false),
              originArticleHtml(),
              toolsPostHtml()
            ].join('')
          : `<button class="x-show-more" data-act="expand-posts">${esc(UI.showMore)}</button>`,
        contactPostHtml(),
        `<div class="x-end">${esc(UI.endOfFeed)}</div>`
      ];
      html = feedBlocks.filter(Boolean).join('');
    } else if (state.tab === 'work') {
      html = workThreadHtml() + contactPostHtml();
    } else if (state.tab === 'builds') {
      html = D.builds.map((b, i) => buildCardPostHtml(b, i, true)).join('') + toolsPostHtml() + contactPostHtml();
    } else if (state.tab === 'about') {
      html = originArticleHtml() + skillsPostHtml() + speedrunThreadHtml() + horizonPostHtml() + stardustPostHtml() + contactPostHtml();
    } else if (state.tab === 'love') {
      html = mediaTabHtml();
    }

    feedEl.innerHTML = html;
    state.focusIdx = -1;
  }

  /* ---- Render Profile Header ---- */
  function renderProfile() {
    const p = D.profile;
    const bioObj = p.bios[state.bioLang] || p.bios.en;

    const followBtnHtml = state.following
      ? `<button class="x-btn x-btn-following" data-act="toggle-follow" aria-pressed="true"><span class="lbl-following">Following</span><span class="lbl-unfollow">Unfollow</span></button>`
      : `<button class="x-btn x-btn-primary" data-act="toggle-follow" aria-pressed="false">Follow</button>`;

    document.getElementById('x-profile-header').innerHTML = `
      <div class="x-banner-wrap" data-act="lightbox" data-src="${esc(p.banner)}" data-title="${esc(p.name)} (${esc(p.handle)})" data-cap="">
        <img src="${esc(p.banner)}" alt="${esc(p.name)} banner" width="570" height="190">
      </div>
      <div class="x-profile-body">
        <div class="x-profile-toprow">
          <button class="x-avatar-hero" data-act="lightbox" data-src="${esc(p.avatar)}" data-title="${esc(p.name)} (${esc(p.handle)})" data-cap="${esc(p.realName)}" aria-label="View profile photo">
            <img src="${esc(p.avatar)}" alt="${esc(p.name)}" width="122" height="122">
          </button>
          <div class="x-profile-actions">
            <button class="x-icon-btn bordered" data-act="profile-menu" title="More" aria-label="More options" aria-haspopup="menu">${ICO.more()}</button>
            <button class="x-icon-btn bordered" data-act="focus-search" data-kubai-trigger title="Search posts" aria-label="Search posts">${ICO.search(17)}</button>
            <button class="x-icon-btn bordered" data-act="open-compose" data-kubai-trigger title="Message cudam" aria-label="Message cudam">${ICO.mail(17)}</button>
            ${followBtnHtml}
          </div>
        </div>

        <div class="x-profile-name-row">
          <h1 class="x-profile-name">${esc(p.name)}</h1>
          ${ICO.verified(false)}
          <a class="x-affiliate-link" href="https://unrlzd.trade" target="_blank" rel="noopener noreferrer" title="UNRLZD" data-hover-handle="unrlzdtrade">
            <img class="x-affiliate-badge" src="${esc(p.affiliateBadge)}" alt="${esc(p.affiliateName)}" width="17" height="17">
          </a>
        </div>
        <div class="x-profile-handle">${esc(p.handle)}</div>

        <div class="x-bio" lang="${state.bioLang === 'jp' ? 'ja' : state.bioLang}">${linkify(bioObj.text)}</div>
        <div class="x-translate-row">
          ${bioObj.note ? `<span>${esc(bioObj.note)}</span>` : ''}
          <button class="x-translate-btn" data-act="cycle-lang">${esc(bioObj.label)}</button>
        </div>

        <div class="x-meta-row">
          ${p.role ? `<span class="x-meta-item">${ICO.briefcase}<span>${esc(p.role)}</span></span>` : ''}
          <span class="x-meta-item">${ICO.location}<span>${esc(p.location)}</span></span>
          <span class="x-meta-item">${ICO.link}<a class="x-link" href="${esc(p.websiteUrl)}" target="_blank" rel="noopener noreferrer">${esc(p.website)}</a></span>
          <span class="x-meta-item">${ICO.calendar}<span>${esc(p.joined)}</span></span>
        </div>

        <div class="x-follow-stats">
          <a href="${esc(p.xUrl)}/following" target="_blank" rel="noopener noreferrer"><strong>${esc(p.following)}</strong> <span>Following</span></a>
          <a href="${esc(p.xUrl)}/followers" target="_blank" rel="noopener noreferrer"><strong>${esc(p.followers)}</strong> <span>Followers</span></a>
        </div>

        <button class="x-mutuals" data-tab="work">
          <span class="x-mutual-avatars" aria-hidden="true">
            <img src="images/logos/near.jpg" alt="" width="18" height="18">
            <img src="images/logos/bullet.jpg" alt="" width="18" height="18">
            <img src="images/logos/nadsa.jpg" alt="" width="18" height="18">
          </span>
          <span>${esc(UI.mutuals)}</span>
        </button>
      </div>

      <nav class="x-tabs" role="tablist" aria-label="Profile sections">
        ${[
          ['posts', 'Posts'],
          ['work', 'Work'],
          ['builds', 'Builds'],
          ['about', 'About'],
          ['love', 'Love']
        ].map(([id, label]) => `
          <button class="x-tab${state.tab === id ? ' active' : ''}" role="tab" aria-selected="${state.tab === id}" data-tab="${id}">
            <span class="x-tab-label">${label}</span>
          </button>`).join('')}
      </nav>`;
  }

  /* ---- Render Left Rail & Mobile Nav ---- */
  function renderNav() {
    const items = [
      { id: 'posts', label: 'Home', icon: ICO.home(state.tab === 'posts') },
      { id: 'search', label: 'Explore', icon: ICO.search(26), act: 'focus-search' },
      { id: 'work', label: 'Work', icon: ICO.work(state.tab === 'work') },
      { id: 'builds', label: 'Builds', icon: ICO.builds(state.tab === 'builds') },
      { id: 'about', label: 'About', icon: ICO.about(state.tab === 'about') },
      { id: 'love', label: 'Love', icon: ICO.love(state.tab === 'love') },
      { id: 'messages', label: 'Messages', icon: ICO.mail(26), act: 'open-compose' },
      { id: 'display', label: 'Display', icon: ICO.display(26), act: 'open-display' },
      { id: 'dont-click', label: "Don't click", icon: ICO.warning(26), href: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' }
    ];

    document.getElementById('x-left-rail').innerHTML = `
      <button class="x-brand-btn" data-act="go-home" aria-label="cudam321 home" title="cudam321.com">${ICO.brand}</button>
      <nav class="x-nav" aria-label="Primary">
        ${items.map((it) => {
          if (it.href) {
            return `
              <a class="x-nav-item" href="${esc(it.href)}" target="_blank" rel="noopener noreferrer" data-kubai-trigger>
                ${it.icon}<span>${esc(it.label)}</span>
              </a>`;
          }
          const isActive = !it.act && state.tab === it.id;
          const attr = it.act ? `data-act="${it.act}"` : `data-tab="${it.id}"`;
          return `
            <button class="x-nav-item${isActive ? ' active' : ''}" ${attr} data-kubai-trigger aria-current="${isActive ? 'page' : 'false'}">
              ${it.icon}<span>${it.label}</span>
            </button>`;
        }).join('')}
      </nav>
      <button class="x-rail-cta" data-act="open-compose" data-kubai-trigger aria-label="DM cudam">
        <span class="cta-label">DM me</span>
        <span class="cta-icon">${ICO.quill}</span>
      </button>
      <a class="x-rail-account" href="${esc(D.profile.xUrl)}" target="_blank" rel="noopener noreferrer" data-kubai-trigger aria-label="Open @cudam321 on X">
        <img class="x-avatar" src="${esc(D.profile.avatar)}" alt="${esc(D.profile.name)}" width="36" height="36">
        <span class="x-rail-account-meta">
          <span class="x-rail-account-name">${esc(D.profile.name)} ${ICO.verified(true)}</span>
          <span class="x-rail-account-handle">${esc(D.profile.handle)}</span>
        </span>
        <span class="x-rail-account-more">${ICO.more(17)}</span>
      </a>`;

    const mob = [
      { id: 'posts', label: 'Home', icon: ICO.home(state.tab === 'posts') },
      { id: 'work', label: 'Work', icon: ICO.work(state.tab === 'work') },
      { id: 'builds', label: 'Builds', icon: ICO.builds(state.tab === 'builds') },
      { id: 'about', label: 'About', icon: ICO.about(state.tab === 'about') },
      { id: 'love', label: 'Love', icon: ICO.love(state.tab === 'love') }
    ];
    document.getElementById('x-mobile-nav').innerHTML = mob.map((m) => `
      <button class="${state.tab === m.id ? 'active' : ''}" data-tab="${m.id}" data-kubai-trigger aria-label="${m.label}">${m.icon}</button>`).join('');
  }

  /* ---- Render Right Sidebar ---- */
  function renderSidebar() {
    const t = D.music[state.musicIdx];
    const trendsHtml = D.trending.map((tr) => {
      if (tr.url) {
        return `
          <a class="x-trend" href="${esc(tr.url)}" target="_blank" rel="noopener noreferrer" data-kubai-trigger>
            <div>
              <div class="x-trend-meta">${esc(tr.cat)}</div>
              <div class="x-trend-title">${esc(tr.title)}</div>
              <div class="x-trend-sub">${esc(tr.sub)}</div>
            </div>
            <span class="x-trend-more">${ICO.more(16)}</span>
          </a>`;
      }
      return `
        <button class="x-trend" data-tab="${esc(tr.tab || 'builds')}" data-kubai-trigger>
          <div>
            <div class="x-trend-meta">${esc(tr.cat)}</div>
            <div class="x-trend-title">${esc(tr.title)}</div>
            <div class="x-trend-sub">${esc(tr.sub)}</div>
          </div>
          <span class="x-trend-more">${ICO.more(16)}</span>
        </button>`;
    }).join('');

    const wtfHtml = D.whoToFollow.map((w) => {
      const av = w.avatar
        ? `<img class="x-avatar" src="${esc(w.avatar)}" alt="${esc(w.name)}" width="38" height="38" loading="lazy">`
        : `<span class="x-avatar x-avatar-svg">${ICO[w.icon] || ''}</span>`;
      const hk = w.handle.startsWith('@') ? w.handle.slice(1) : '';
      return `
        <div class="x-wtf-row">
          <a href="${esc(w.url)}" target="_blank" rel="noopener noreferrer" ${hk ? `data-hover-handle="${esc(hk)}"` : ''}>${av}</a>
          <div class="x-wtf-info">
            <a class="x-wtf-name" href="${esc(w.url)}" target="_blank" rel="noopener noreferrer" ${hk ? `data-hover-handle="${esc(hk)}"` : ''}>${esc(w.name)}${w.verified ? ICO.verified(true) : ''}</a>
            <span class="x-wtf-handle">${esc(w.handle)}</span>
          </div>
          <a class="x-btn x-btn-primary x-btn-sm" href="${esc(w.url)}" target="_blank" rel="noopener noreferrer">${esc(w.cta)}</a>
        </div>`;
    }).join('');

    document.getElementById('x-sidebar-content').innerHTML = `
      <section class="x-side-box" aria-label="${esc(UI.trendingTitle)}">
        <h2>${esc(UI.trendingTitle)}</h2>
        ${trendsHtml}
        <button class="x-side-more" data-tab="work">Show more</button>
      </section>

      <section class="x-side-box" aria-label="Who to follow">
        <h2>Who to follow</h2>
        ${wtfHtml}
      </section>

      <section class="x-side-box" aria-label="Music on repeat">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:11px 15px 4px;">
          <h2 style="padding:0;font-size:17px;">On repeat</h2>
          <button class="x-link" data-act="next-track" style="font-size:12.5px;">Next</button>
        </div>
        <div class="x-music-row">
          <img class="x-music-cover" src="${esc(t.cover)}" alt="${esc(t.title)}" width="40" height="40" loading="lazy">
          <div class="x-music-info">
            <div class="x-music-title">${esc(t.title)}</div>
            <div class="x-music-artist">${esc(t.artist)}</div>
          </div>
          <button class="x-btn x-btn-outline x-btn-sm" data-act="toggle-music">${state.musicOpen ? 'Hide' : 'Play'}</button>
        </div>
        ${state.musicOpen ? `<div class="x-music-embed"><iframe src="https://open.spotify.com/embed/track/${esc(t.id)}?utm_source=generator&theme=0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe></div>` : ''}
      </section>

      <footer class="x-side-footer">
        <a href="mailto:${esc(D.profile.email)}">Email</a>
        <a href="${esc(D.profile.xUrl)}" target="_blank" rel="noopener noreferrer">X</a>
        <a href="${esc(D.profile.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="${esc(D.profile.linkedinUrl)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <button data-act="open-display">Display</button>
        <span>© 2026 cudam321 · Not affiliated with X Corp.</span>
      </footer>`;
  }

  /* ---- Render Display Modal Options ---- */
  function renderDisplayModal() {
    const accents = [
      { id: 'blue', hex: '#1d9bf0', label: 'X Blue' },
      { id: 'lime', hex: '#93c01f', label: 'Cudam Lime' },
      { id: 'yellow', hex: '#ffd400', label: 'Yellow' },
      { id: 'pink', hex: '#f91880', label: 'Pink' },
      { id: 'purple', hex: '#7856ff', label: 'Purple' },
      { id: 'orange', hex: '#ff7a00', label: 'Orange' }
    ];
    const themes = [
      { id: 'light', cls: 'opt-light', label: 'Default' },
      { id: 'dim', cls: 'opt-dim', label: 'Dim' },
      { id: 'dark', cls: 'opt-dark', label: 'Lights out' }
    ];

    document.getElementById('x-display-body').innerHTML = `
      <div class="x-display-group">
        <div class="x-display-label">Color</div>
        <div class="x-accent-picker">
          ${accents.map((a) => `
            <button class="x-accent-dot" style="background:${a.hex}" data-act="set-accent" data-accent="${a.id}" aria-label="${a.label}" title="${a.label}">
              ${state.accent === a.id ? ICO.check : ''}
            </button>`).join('')}
        </div>
      </div>
      <div class="x-display-group">
        <div class="x-display-label">Background</div>
        <div class="x-theme-picker">
          ${themes.map((t) => `
            <button class="x-theme-opt ${t.cls}${state.theme === t.id ? ' active' : ''}" data-act="set-theme" data-theme="${t.id}">
              ${state.theme === t.id ? ICO.check : ''}<span>${t.label}</span>
            </button>`).join('')}
        </div>
      </div>`;
  }

  /* ---- Hover Profile Card Engine (Desktop) ---- */
  let hoverEl = null;
  let hoverTimer = null;

  function ensureHoverCard() {
    if (!hoverEl) {
      hoverEl = document.createElement('div');
      hoverEl.className = 'x-hovercard';
      hoverEl.setAttribute('role', 'tooltip');
      hoverEl.addEventListener('mouseenter', () => clearTimeout(hoverTimer));
      hoverEl.addEventListener('mouseleave', hideHoverCard);
      document.body.appendChild(hoverEl);
    }
    return hoverEl;
  }

  function showHoverCard(target, handleKey) {
    if (window.matchMedia('(hover: none)').matches) return;
    const h = D.handles[handleKey];
    if (!h) return;
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => {
      const card = ensureHoverCard();
      card.innerHTML = `
        <div class="x-hovercard-top">
          <img class="x-avatar x-avatar-md" src="${esc(h.avatar)}" alt="${esc(h.name)}" width="44" height="44">
          <a class="x-btn x-btn-primary x-btn-sm" href="${esc(h.url)}" target="_blank" rel="noopener noreferrer">Open ↗</a>
        </div>
        <div class="x-hovercard-name">${esc(h.name)} ${h.verified ? ICO.verified(true) : ''}</div>
        <div class="x-hovercard-handle">${esc(h.handle)}</div>
        <div class="x-hovercard-bio">${linkify(h.bio)}</div>
        <div class="x-hovercard-stats">
          <span><strong>${esc(h.following)}</strong> Following</span>
          <span><strong>${esc(h.followers)}</strong> Followers</span>
        </div>`;

      const rect = target.getBoundingClientRect();
      const top = Math.min(window.innerHeight - 230, Math.max(12, rect.bottom + 8));
      const left = Math.min(window.innerWidth - 304, Math.max(12, rect.left));
      card.style.top = `${top}px`;
      card.style.left = `${left}px`;
      card.classList.add('open');
    }, 260);
  }

  function hideHoverCard() {
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => {
      if (hoverEl) hoverEl.classList.remove('open');
    }, 180);
  }

  /* ---- Modals & Lightbox ---- */
  function openCompose(replyTo) {
    const modal = document.getElementById('x-compose-modal');
    const ctx = document.getElementById('x-compose-ctx');
    const out = document.getElementById('x-compose-response');
    const ta = document.getElementById('x-compose-input');
    ctx.textContent = replyTo ? `Replying to ${replyTo}` : UI.composeHint;
    out.hidden = true;
    out.textContent = '';
    modal.classList.add('open');
    setTimeout(() => ta && ta.focus(), 40);
  }

  let menuEl = null;
  function closeMenu() {
    if (menuEl) { menuEl.remove(); menuEl = null; }
  }
  function openMenu(anchor, itemsHtml) {
    closeMenu();
    menuEl = document.createElement('div');
    menuEl.className = 'x-menu';
    menuEl.setAttribute('role', 'menu');
    menuEl.innerHTML = itemsHtml;
    document.body.appendChild(menuEl);
    const r = anchor.getBoundingClientRect();
    const mw = menuEl.offsetWidth || 230;
    const mh = menuEl.offsetHeight || 160;
    const left = Math.max(10, Math.min(window.innerWidth - mw - 10, r.right - mw));
    const top = Math.max(10, Math.min(window.innerHeight - mh - 10, r.bottom + 6));
    menuEl.style.left = `${left}px`;
    menuEl.style.top = `${top}px`;
  }

  function closeModals() {
    closeMenu();
    document.querySelectorAll('.x-modal-backdrop, .x-lightbox').forEach((el) => el.classList.remove('open'));
    state.dmOpen = false;
    const dm = document.getElementById('x-dm-drawer');
    if (dm) dm.classList.remove('open');
  }

  function openLightbox(src, title, cap) {
    const lb = document.getElementById('x-lightbox');
    document.getElementById('x-lightbox-img').src = src;
    document.getElementById('x-lightbox-img').alt = title || '';
    document.getElementById('x-lightbox-cap').innerHTML = `${title ? `<strong>${esc(title)}</strong>` : ''}${cap ? `<small>${esc(cap)}</small>` : ''}`;
    lb.classList.add('open');
  }

  function switchTab(tabId) {
    state.tab = tabId;
    state.search = '';
    const searchInput = document.getElementById('x-search-input');
    if (searchInput) searchInput.value = '';
    updateSearchClear();
    history.replaceState(null, '', tabId === 'posts' ? location.pathname : `#${tabId}`);
    renderNav();
    renderProfile();
    renderFeed();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateSearchClear() {
    const btn = document.getElementById('x-search-clear');
    if (btn) btn.hidden = !state.search;
  }

  /* ---- Global Event Delegation ---- */
  document.addEventListener('click', (e) => {
    if (menuEl && !e.target.closest('.x-menu') && !e.target.closest('[data-act="post-menu"], [data-act="profile-menu"]')) {
      closeMenu();
    }

    const tabBtn = e.target.closest('[data-tab]');
    if (tabBtn) {
      e.preventDefault();
      switchTab(tabBtn.getAttribute('data-tab'));
      return;
    }

    const actBtn = e.target.closest('[data-act]');
    if (actBtn) {
      const act = actBtn.getAttribute('data-act');
      if (act === 'open-compose-stop') {
        e.stopPropagation();
        openCompose();
        return;
      }
      if (act === 'go-home') {
        switchTab('posts');
      } else if (act === 'toggle-follow') {
        state.following = !state.following;
        lsSet('cdm_x_following', state.following);
        renderProfile();
        showToast(state.following ? 'Following @cudam321' : 'Unfollowed @cudam321');
      } else if (act === 'cycle-lang') {
        const order = ['en', 'vi', 'jp'];
        state.bioLang = order[(order.indexOf(state.bioLang) + 1) % order.length];
        renderProfile();
      } else if (act === 'like') {
        const id = actBtn.getAttribute('data-post');
        state.likes[id] = !state.likes[id];
        lsSet('cdm_x_likes', state.likes);
        renderFeed();
        const btn = document.querySelector(`[data-act="like"][data-post="${CSS.escape(id)}"]`);
        if (btn && state.likes[id]) {
          btn.classList.add('pop');
          setTimeout(() => btn.classList.remove('pop'), 360);
        }
      } else if (act === 'repost') {
        const id = actBtn.getAttribute('data-post');
        state.reposts[id] = !state.reposts[id];
        lsSet('cdm_x_reposts', state.reposts);
        renderFeed();
        if (state.reposts[id]) showToast('Reposted');
      } else if (act === 'bookmark') {
        closeMenu();
        const id = actBtn.getAttribute('data-post');
        state.bookmarks[id] = !state.bookmarks[id];
        lsSet('cdm_x_bookmarks', state.bookmarks);
        renderFeed();
        showToast(state.bookmarks[id] ? 'Added to Bookmarks' : 'Removed from Bookmarks');
      } else if (act === 'post-menu') {
        const id = actBtn.getAttribute('data-post');
        const postUrl = actBtn.getAttribute('data-url');
        const bm = !!state.bookmarks[id];
        openMenu(actBtn, `
          <a class="x-menu-item" href="${esc(postUrl || D.profile.xUrl)}" target="_blank" rel="noopener noreferrer">${ICO.ext}<span>${postUrl ? 'View original on X' : 'Open @cudam321 on X'}</span></a>
          <button class="x-menu-item" data-act="bookmark" data-post="${esc(id)}">${ICO.bookmark(bm)}<span>${bm ? 'Remove Bookmark' : 'Bookmark'}</span></button>
          <button class="x-menu-item" data-act="share" data-post="${esc(id)}">${ICO.share}<span>Copy link to post</span></button>
          <button class="x-menu-item" data-act="reply" data-reply-to="@cudam321">${ICO.reply}<span>DM @cudam321 about this</span></button>
        `);
        return;
      } else if (act === 'profile-menu') {
        openMenu(actBtn, `
          <a class="x-menu-item" href="${esc(D.profile.xUrl)}" target="_blank" rel="noopener noreferrer">${ICO.ext}<span>Open @cudam321 on X</span></a>
          <button class="x-menu-item" data-act="copy-profile">${ICO.share}<span>Copy link to profile</span></button>
          <a class="x-menu-item" href="${esc(D.profile.githubUrl)}" target="_blank" rel="noopener noreferrer">${ICO.github}<span>GitHub</span></a>
          <a class="x-menu-item" href="${esc(D.profile.linkedinUrl)}" target="_blank" rel="noopener noreferrer">${ICO.ext}<span>LinkedIn</span></a>
          <a class="x-menu-item" href="mailto:${esc(D.profile.email)}">${ICO.mail(17)}<span>Email ${esc(D.profile.email)}</span></a>
        `);
        return;
      } else if (act === 'share' || act === 'copy-profile') {
        closeMenu();
        const url = location.href;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(() => showToast('Copied link to clipboard'));
        } else {
          showToast('cudam321.com');
        }
      } else if (act === 'reply') {
        closeMenu();
        openCompose(actBtn.getAttribute('data-reply-to'));
      } else if (act === 'open-compose') {
        openCompose();
      } else if (act === 'open-display') {
        renderDisplayModal();
        document.getElementById('x-display-modal').classList.add('open');
      } else if (act === 'close-modal') {
        closeModals();
      } else if (act === 'set-theme') {
        state.theme = actBtn.getAttribute('data-theme');
        lsSet('cdm_x_theme', state.theme);
        applyTheme();
        renderDisplayModal();
      } else if (act === 'set-accent') {
        state.accent = actBtn.getAttribute('data-accent');
        lsSet('cdm_x_accent', state.accent);
        applyTheme();
        renderDisplayModal();
      } else if (act === 'vote') {
        state.pollVote = Number(actBtn.getAttribute('data-idx'));
        lsSet('cdm_x_poll_cats', state.pollVote);
        renderFeed();
        showToast(UI.pollVoted);
      } else if (act === 'expand-posts') {
        state.expandedPosts = true;
        renderFeed();
      } else if (act === 'toggle-origin') {
        state.expandedOrigin = !state.expandedOrigin;
        renderFeed();
      } else if (act === 'toggle-lore') {
        state.expandedLore = !state.expandedLore;
        renderFeed();
      } else if (act === 'play-track') {
        state.musicIdx = Number(actBtn.getAttribute('data-idx'));
        state.musicOpen = true;
        renderSidebar();
        renderFeed();
      } else if (act === 'toggle-music') {
        state.musicOpen = !state.musicOpen;
        renderSidebar();
        if (state.tab === 'love') renderFeed();
      } else if (act === 'close-music') {
        state.musicOpen = false;
        renderSidebar();
        renderFeed();
      } else if (act === 'next-track') {
        state.musicIdx = (state.musicIdx + 1) % D.music.length;
        renderSidebar();
        if (state.tab === 'love' && state.musicOpen) renderFeed();
      } else if (act === 'lightbox') {
        openLightbox(
          actBtn.getAttribute('data-src'),
          actBtn.getAttribute('data-title'),
          actBtn.getAttribute('data-cap')
        );
      } else if (act === 'focus-search') {
        const inp = document.getElementById('x-search-input');
        if (inp && window.innerWidth > 1024) {
          inp.focus();
        } else {
          const term = window.prompt(UI.searchPrompt, state.search);
          if (term !== null) {
            state.search = term;
            renderFeed();
          }
        }
      } else if (act === 'clear-search') {
        state.search = '';
        const inp = document.getElementById('x-search-input');
        if (inp) inp.value = '';
        updateSearchClear();
        renderFeed();
      } else if (act === 'toggle-dm-drawer') {
        state.dmOpen = !state.dmOpen;
        document.getElementById('x-dm-drawer').classList.toggle('open', state.dmOpen);
      } else if (act === 'views') {
        showToast(UI.views);
      }
      return;
    }

    const openCard = e.target.closest('[data-open-url]');
    if (openCard && !e.target.closest('a, button, video')) {
      window.open(openCard.getAttribute('data-open-url'), '_blank', 'noopener,noreferrer');
    }
  });

  document.addEventListener('mouseover', (e) => {
    const t = e.target.closest('[data-hover-handle]');
    if (t) showHoverCard(t, t.getAttribute('data-hover-handle'));
  });
  document.addEventListener('mouseout', (e) => {
    const t = e.target.closest('[data-hover-handle]');
    if (t) hideHoverCard();
  });

  document.querySelectorAll('.x-modal-backdrop, .x-lightbox').forEach((bg) => {
    bg.addEventListener('click', (e) => {
      if (e.target === bg) closeModals();
    });
  });

  const searchInput = document.getElementById('x-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      state.search = searchInput.value;
      updateSearchClear();
      renderFeed();
    });
  }

  function handleMessageSubmit(rawText, outputEl) {
    const msg = rawText.trim();
    if (!msg) return;
    const egg = D.easterEggs[msg.toLowerCase()];
    if (egg) {
      if (outputEl) {
        outputEl.textContent = egg;
        outputEl.hidden = false;
      } else {
        showToast(egg.split('\n')[0]);
      }
      return;
    }
    const mailto = `mailto:${D.profile.email}?subject=${encodeURIComponent('Hey cudam')}&body=${encodeURIComponent(msg)}`;
    window.open(mailto, '_blank');
    showToast('Opening email draft');
    closeModals();
  }

  const composeSendEmail = document.getElementById('x-compose-email');
  if (composeSendEmail) {
    composeSendEmail.addEventListener('click', () => {
      handleMessageSubmit(
        document.getElementById('x-compose-input').value,
        document.getElementById('x-compose-response')
      );
    });
  }
  const composeSendX = document.getElementById('x-compose-x');
  if (composeSendX) {
    composeSendX.addEventListener('click', () => {
      const ta = document.getElementById('x-compose-input');
      const out = document.getElementById('x-compose-response');
      const msg = ta.value.trim();
      if (msg && D.easterEggs[msg.toLowerCase()]) {
        handleMessageSubmit(msg, out);
        return;
      }
      window.open(msg ? `${D.profile.dmUrl}&text=${encodeURIComponent(msg)}` : D.profile.dmUrl, '_blank', 'noopener,noreferrer');
      closeModals();
    });
  }

  const dmForm = document.getElementById('x-dm-form');
  if (dmForm) {
    dmForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = document.getElementById('x-dm-input');
      const msg = inp.value.trim();
      if (!msg) return;
      if (D.easterEggs[msg.toLowerCase()]) {
        showToast(D.easterEggs[msg.toLowerCase()].split('\n')[0]);
        inp.value = '';
        return;
      }
      window.open(`${D.profile.dmUrl}&text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
      inp.value = '';
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeModals(); return; }
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    if (e.key === '/') {
      e.preventDefault();
      const inp = document.getElementById('x-search-input');
      if (inp) inp.focus();
    } else if (e.key === 'j' || e.key === 'k') {
      const posts = [...document.querySelectorAll('#x-feed .x-post')];
      if (!posts.length) return;
      posts.forEach((p) => p.classList.remove('focused'));
      state.focusIdx = e.key === 'j'
        ? Math.min(posts.length - 1, state.focusIdx + 1)
        : Math.max(0, state.focusIdx - 1);
      const target = posts[state.focusIdx];
      target.classList.add('focused');
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else if (e.key === 'l' && state.focusIdx >= 0) {
      const posts = [...document.querySelectorAll('#x-feed .x-post')];
      const likeBtn = posts[state.focusIdx] && posts[state.focusIdx].querySelector('[data-act="like"]');
      if (likeBtn) likeBtn.click();
    }
  });

  /* ---- Sync DM bubble from rewritten copy ---- */
  document.getElementById('x-compose-input').placeholder = UI.composePlaceholder;
  const dmBubble = document.getElementById('x-dm-bubble');
  if (dmBubble) dmBubble.textContent = UI.dmBubble;

  /* ---- Initial Boot ---- */
  applyTheme();
  renderNav();
  renderProfile();
  renderSidebar();
  renderFeed();
})();
