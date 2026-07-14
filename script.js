const content = document.getElementById('content');
const categoryNav = document.getElementById('categoryNav');
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const menuBtn = document.getElementById('menuBtn');
const sidebar = document.getElementById('sidebar');

function thumbUrl(seed, w = 480, h = 270) {
  return `https://picsum.photos/seed/${seed}/${w}/${h}`;
}
function avatarUrl(seed) {
  return `https://api.dicebear.com/7.x/thumbs/svg?seed=${encodeURIComponent(seed)}`;
}

function buildCategoryNav() {
  categoryNav.innerHTML = CATEGORIES.map(cat =>
    `<a href="#/category/${encodeURIComponent(cat)}" class="side-link" data-cat="${cat}">
      <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="2" fill="none"/></svg>
      <span>${cat}</span>
    </a>`
  ).join('');
}

function setActiveSideLink(cat) {
  document.querySelectorAll('.side-link').forEach(el => {
    el.classList.toggle('active', el.dataset.cat === cat);
  });
}

function videoCard(v) {
  return `
    <div class="card" data-id="${v.id}">
      <div class="thumb-wrap">
        <img src="${thumbUrl(v.thumbSeed)}" alt="" loading="lazy" />
        <span class="duration-badge">${v.duration}</span>
      </div>
      <div class="card-info">
        <img class="card-avatar" src="${avatarUrl(v.channelSeed)}" alt="" />
        <div class="card-meta">
          <p class="card-title">${v.title}</p>
          <p class="card-channel">${v.channel}</p>
          <p class="card-stats">${formatViews(v.views)} &middot; ${v.age}</p>
        </div>
      </div>
    </div>
  `;
}

function renderHome({ category = 'all', query = '' } = {}) {
  setActiveSideLink(category === 'all' ? 'all' : category);

  let list = VIDEOS;
  if (query) {
    const q = query.toLowerCase();
    list = list.filter(v => v.title.toLowerCase().includes(q) || v.channel.toLowerCase().includes(q));
  } else if (category !== 'all') {
    list = list.filter(v => v.category === category);
  }

  const chipRow = `
    <div class="chip-row">
      <button class="chip ${category === 'all' ? 'active' : ''}" data-cat="all">All</button>
      ${CATEGORIES.map(c => `<button class="chip ${category === c ? 'active' : ''}" data-cat="${c}">${c}</button>`).join('')}
    </div>
  `;

  const heading = query
    ? `<h2 class="section-title">Results for "${query}"</h2>`
    : '';

  content.innerHTML = `
    ${heading}
    ${chipRow}
    <div class="grid">
      ${list.length ? list.map(videoCard).join('') : '<p style="color:var(--dim)">No videos match that search.</p>'}
    </div>
  `;

  content.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      searchInput.value = '';
      const cat = chip.dataset.cat;
      location.hash = cat === 'all' ? '#/' : `#/category/${encodeURIComponent(cat)}`;
    });
  });

  content.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
      location.hash = `#/watch/${card.dataset.id}`;
    });
  });
}

function randomComments(count) {
  const names = ['Jordan M.', 'sam.codes', 'reallyrachel', 'T. Okafor', 'lunar_fox', 'priya.dev', 'Callum W.'];
  const lines = [
    'this is exactly what I needed today, thank you',
    'the part around the middle completely changed how I think about this',
    'okay but the editing here is so clean',
    'been subscribed since the first video, love the consistency',
    'can you do a follow up on this? would watch immediately',
    'said what needed to be said, no notes',
    'this deserves way more views honestly',
  ];
  return Array.from({ length: count }, (_, i) => ({
    name: names[(i * 3) % names.length],
    text: lines[(i * 5) % lines.length],
    likes: randomBetween(0, 940),
  }));
}

function renderWatch(id) {
  const video = VIDEOS.find(v => v.id === id);
  if (!video) {
    content.innerHTML = `<p>Video not found. <a href="#/">Go home</a></p>`;
    return;
  }

  const related = VIDEOS.filter(v => v.id !== id).slice(0, 12);
  const comments = randomComments(6);

  content.innerHTML = `
    <a href="#/" class="back-link">
      <svg viewBox="0 0 24 24" style="width:16px;height:16px"><path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
      Back
    </a>
    <div class="watch-layout">
      <div>
        <div class="player">
          <img src="${thumbUrl(video.thumbSeed, 1280, 720)}" alt="" />
          <div class="play-badge"><div class="circle"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div></div>
        </div>
        <h1 class="watch-title">${video.title}</h1>
        <div class="watch-channel-row">
          <div class="watch-channel-left">
            <img class="watch-avatar" src="${avatarUrl(video.channelSeed)}" alt="" />
            <div>
              <div class="watch-channel-name">${video.channel}</div>
              <div class="watch-channel-subs">${randomBetween(12, 890)}K subscribers</div>
            </div>
            <button class="sub-btn" style="margin-left:16px">Subscribe</button>
          </div>
          <div class="watch-actions">
            <button class="pill-btn">
              <svg viewBox="0 0 24 24"><path d="M7 10v11H4a1 1 0 01-1-1v-9a1 1 0 011-1h3zm0 0l4.5-8a2 2 0 013.6 1.2L14 10h5a2 2 0 012 2.2l-1.3 7A2 2 0 0117.7 21H7" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round"/></svg>
              ${randomBetween(400, 9200)}
            </button>
            <button class="pill-btn">Share</button>
            <button class="pill-btn">Save</button>
          </div>
        </div>
        <div class="watch-desc">
          <p class="views-line">${formatViews(video.views)} &middot; ${video.age}</p>
          <p>${video.description}</p>
        </div>

        <h3 class="comments-title">${comments.length} Comments</h3>
        ${comments.map(c => `
          <div class="comment">
            <img class="comment-avatar" src="${avatarUrl(c.name)}" alt="" />
            <div>
              <p class="comment-author">${c.name}<span>${formatAge()}</span></p>
              <p class="comment-text">${c.text}</p>
            </div>
          </div>
        `).join('')}
      </div>

      <div>
        ${related.map(v => `
          <div class="related-card" data-id="${v.id}">
            <img class="related-thumb" src="${thumbUrl(v.thumbSeed)}" alt="" />
            <div>
              <p class="related-title">${v.title}</p>
              <p class="related-channel">${v.channel}</p>
              <p class="related-stats">${formatViews(v.views)} &middot; ${v.age}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  content.querySelectorAll('.related-card').forEach(card => {
    card.addEventListener('click', () => {
      location.hash = `#/watch/${card.dataset.id}`;
      window.scrollTo(0, 0);
    });
  });

  window.scrollTo(0, 0);
}

function router() {
  const hash = location.hash || '#/';

  if (hash.startsWith('#/search/')) {
    const q = decodeURIComponent(hash.replace('#/search/', ''));
    renderHome({ query: q });
    return;
  }

  const parts = hash.replace('#/', '').split('/').filter(Boolean);

  if (parts[0] === 'watch' && parts[1]) {
    renderWatch(parts[1]);
  } else if (parts[0] === 'category' && parts[1]) {
    renderHome({ category: decodeURIComponent(parts[1]) });
  } else if (parts[0] === 'trending') {
    setActiveSideLink('trending');
    const sorted = [...VIDEOS].sort((a, b) => b.views - a.views);
    content.innerHTML = `<h2 class="section-title">Trending</h2><div class="grid">${sorted.map(videoCard).join('')}</div>`;
    content.querySelectorAll('.card').forEach(card => {
      card.addEventListener('click', () => location.hash = `#/watch/${card.dataset.id}`);
    });
  } else if (parts[0] === 'subscriptions') {
    setActiveSideLink('subs');
    content.innerHTML = `<h2 class="section-title">Subscriptions</h2><p style="color:var(--dim)">Sign in to see updates from your favorite channels. (Demo app — no auth implemented.)</p>`;
  } else {
    renderHome({ category: 'all' });
  }
}

searchForm.addEventListener('submit', e => {
  e.preventDefault();
  const q = searchInput.value.trim();
  location.hash = q ? `#/search/${encodeURIComponent(q)}` : '#/';
});

window.addEventListener('hashchange', router);

menuBtn.addEventListener('click', () => {
  sidebar.style.display = sidebar.style.display === 'none' ? '' : 'none';
});

buildCategoryNav();
router();
