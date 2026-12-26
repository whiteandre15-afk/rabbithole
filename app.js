const $ = (s, el = document) => el.querySelector(s);
const feed = $('#feed'), sheet = $('#sheet');
const DAY = 864e5;
const REVIEW_DAYS = [1, 3, 7, 21, 60]; // gap after each right answer in a row

// ---------- Saved state (stays on this phone)
const blank = { n: 0, weight: {}, off: [], cards: {}, seen: [], likes: [], saved: [], day: '', today: 0, todayLessons: [] };
let state = { ...blank };
try { state = { ...blank, ...JSON.parse(localStorage.getItem('rabbithole') || '{}') }; } catch {}
state.off = state.off.filter(t => TOPICS[t]); // topics that no longer exist
const save = () => { try { localStorage.setItem('rabbithole', JSON.stringify(state)); } catch {} };
function rollDay() {
  const d = new Date().toDateString();
  if (state.day !== d) { state.day = d; state.today = 0; state.todayLessons = []; }
}
rollDay();

// ---------- The algorithm: one number per topic
const weight = t => state.weight[t] ?? 1;
const nudge = (t, by) => { state.weight[t] = Math.min(4, Math.max(0.3, weight(t) + by)); };
const isOn = t => !state.off.includes(t);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function pickTopic(topics) {
  let r = Math.random() * topics.reduce((sum, t) => sum + weight(t), 0);
  return topics.find(t => (r -= weight(t)) <= 0) ?? topics[0];
}

// ---------- Wikipedia posts
let pool = [], loading = null, retryAt = 0;
const queued = new Set(); // already placed in the feed this session
async function refill() {
  if (loading || pool.length > 8 || Date.now() < retryAt) return loading;
  loading = (async () => {
    const topics = Object.keys(SEEDS).filter(isOn);
    const picks = new Set(); while (picks.size < Math.min(3, topics.length)) picks.add(pickTopic(topics));
    const got = await Promise.all([...picks].map(fetchTopic));
    pool = shuffle([...pool, ...got.flat()]);
    if (!got.flat().length) throw new Error('nothing new');
  })().catch(() => { retryAt = Date.now() + 5000; setTimeout(topUp, 5500); }).finally(() => { loading = null; });
  return loading;
}
async function fetchTopic(t) {
  const fresh = SEEDS[t].filter(x => !state.seen.includes(x) && !queued.has(x));
  const liked = state.likes.filter(x => x.t === t);
  const params = { action: 'query', format: 'json', formatversion: 2, origin: '*', redirects: 1,
    prop: 'extracts|pageimages|description', exintro: 1, explaintext: 1, exlimit: 20, piprop: 'thumbnail', pithumbsize: 960, pilimit: 20 };
  let asked = null;
  if (fresh.length && !(liked.length && Math.random() < 0.5)) {
    asked = shuffle(fresh).slice(0, 5);
    params.titles = asked.join('|');
  } else {
    const from = liked.length ? shuffle(liked)[0].title : shuffle(SEEDS[t])[0];
    Object.assign(params, { generator: 'search', gsrsearch: 'morelike:' + from, gsrlimit: 12, gsroffset: Math.floor(Math.random() * 30) });
  }
  const res = await fetch('https://en.wikipedia.org/w/api.php?' + new URLSearchParams(params));
  if (!res.ok) throw new Error('Wikipedia ' + res.status);
  const pages = (await res.json()).query?.pages ?? [];
  // A seed that redirects comes back under a new title, so mark the asked names as used too.
  asked?.forEach(x => queued.add(x));
  return pages.map(p => ({ kind: 'article', t, title: p.title, img: p.thumbnail, text: tidy(p.extract || '') }))
    .filter(a => a.img && a.text.length > 160 && !/^(List|Lists|Outline|Index|Timeline) of/.test(a.title) && !state.seen.includes(a.title));
}
// Wikipedia openings are full of pronunciations and aliases in brackets.
function tidy(s) {
  let out = '', depth = 0;
  for (const ch of s) {
    if (ch === '(') depth++;
    else if (ch === ')' && depth) depth--;
    else if (ch === '\n') { depth = 0; out += ch; }
    else if (!depth) out += ch;
  }
  return out.replace(/[ \t]+/g, ' ').replace(/ ([,.;:])/g, '$1').replace(/,+,/g, ',').trim();
}
function teaser(text) {
  const first = text.split('\n')[0];
  if (first.length <= 300) return first;
  const cut = first.slice(0, 300), stop = cut.lastIndexOf('. ');
  return stop > 110 ? cut.slice(0, stop + 1) : cut.slice(0, cut.lastIndexOf(' ')) + '…';
}

// ---------- What comes next
let made = 0, sinceQuiz = 0;
const dueCards = () => Object.entries(state.cards)
  .filter(([id, c]) => c.at <= Date.now() && c.n <= state.n && !queued.has('q' + id))
  .map(([id]) => LESSONS.find(l => l.id === id)).filter(l => l && isOn(l.t));
function nextItem() {
  const slot = made++;
  if (slot && slot % 20 === 0) return { kind: 'recap' };
  sinceQuiz++;
  const due = dueCards();
  if (due.length && sinceQuiz > 3) { sinceQuiz = 0; queued.add('q' + due[0].id); return { kind: 'quiz', t: due[0].t, lesson: due[0] }; }
  const clips = VIDEOS.filter(v => isOn(v[1]) && !state.seen.includes('v:' + v[0]) && !queued.has('v:' + v[0]));
  const clip = () => {
    const t = pickTopic([...new Set(clips.map(v => v[1]))]);
    const [id, , title, by, thumb] = shuffle(clips.filter(v => v[1] === t))[0];
    queued.add('v:' + id);
    return { kind: 'video', t, id, title, by, thumb };
  };
  const unseen = LESSONS.filter(l => isOn(l.t) && !state.cards[l.id] && !queued.has(l.id));
  const lesson = () => {
    const t = pickTopic([...new Set(unseen.map(l => l.t))]);
    const l = shuffle(unseen.filter(x => x.t === t))[0];
    queued.add(l.id);
    return { kind: 'lesson', t, lesson: l };
  };
  // Every 5 posts: video, lesson, video, video, Wikipedia.
  if (unseen.length && slot % 5 === 1) return lesson();
  if (clips.length && slot % 5 !== 4) return clip();
  while (pool.length) {
    const a = pool.shift();
    if (isOn(a.t) && !queued.has('a' + a.title)) { queued.add('a' + a.title); return a; }
  }
  if (clips.length) return clip();
  if (unseen.length) return lesson();
  made--; sinceQuiz--;
  return null;
}

// ---------- Drawing posts
function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const HEART = icon('<path d="M12 20.3S3.200 15.300 3.200 9.100A4.700 4.700 0 0 1 12 6.700a4.700 4.700 0 0 1 8.800 2.400c0 6.200-8.800 11.200-8.800 11.200Z"/>');
const MARK = icon('<path d="M6.500 3.500h11v17L12 16.300 6.500 20.500Z"/>');
const SOUND = icon('<path class="body" d="M4 9.500v5h3.500l4.500 4v-13l-4.500 4Z"/><path class="on" d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/><path class="off" d="m16 9.700 4.600 4.600m0-4.600L16 14.300"/>');
const keyOf = it => it.kind === 'article' ? 'a:' + it.title : it.kind === 'video' ? 'v:' + it.id : 'l:' + it.lesson.id;
const plain = title => title.replace(/ \([^)]*\)$/, '');
const thumbOf = it => `https://i.ytimg.com/vi/${it.id}/${it.thumb || 'oar2'}.jpg`;

function render(it) {
  const p = el('article', 'post ' + it.kind);
  p.item = it;
  if (TOPICS[it.t]) p.style.setProperty('--color', TOPICS[it.t].color);
  ({ lesson: drawLesson, article: drawArticle, video: drawVideo, quiz: drawQuiz, recap: drawRecap })[it.kind](p, it);
  if (it.kind !== 'quiz' && it.kind !== 'recap') p.append(actionBar(it));
  return p;
}
function backdrop(p, src, cls = '') {
  const img = el('img', 'back ' + cls); img.alt = ''; img.src = src; img.onerror = () => img.remove();
  p.append(img); return img;
}
function actionBar(it) {
  const bar = el('div', 'bar'), key = keyOf(it), who = el('p', 'who');
  who.append(el('b', '', TOPICS[it.t].name));
  if (it.by) who.append(el('span', '', it.by));
  bar.append(who);
  const toggle = (svg, label, on, act) => {
    const b = el('button', 'icon'); b.innerHTML = svg; b.setAttribute('aria-label', label); b.setAttribute('aria-pressed', on);
    b.onclick = () => { const now = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', now); act(now); save(); };
    bar.append(b); return b;
  };
  if (it.kind === 'video') toggle(SOUND, 'Sound', soundOn, setSound).classList.add('sound');
  toggle(HEART, 'Like', state.likes.some(x => x.key === key), on => {
    nudge(it.t, on ? 0.4 : -0.4);
    state.likes = state.likes.filter(x => x.key !== key);
    // Only articles steer the Wikipedia search, so only they need a title.
    if (on) state.likes.push(it.kind === 'article' ? { key, t: it.t, title: it.title } : { key });
  }).classList.add('like');
  toggle(MARK, 'Save', state.saved.some(x => x.key === key), on => {
    state.saved = state.saved.filter(x => x.key !== key);
    if (on) state.saved.unshift(it.kind === 'lesson' ? { key, kind: 'lesson', t: it.t, id: it.lesson.id } : { key, ...it });
  });
  return bar;
}
function drawLesson(p, { lesson }) {
  backdrop(p, PHOTOS[lesson.id]);
  const ticks = el('div', 'ticks'), slides = el('div', 'slides');
  lesson.s.forEach((s, i) => {
    ticks.append(el('i', i ? '' : 'on'));
    const d = el('div', i ? 'slide' : 'slide first');
    if (s.c) d.append(el('pre', '', s.c), el('p', 'say', s.x));
    else d.append(el('p', i ? 'say' : 'hook', s));
    slides.append(d);
  });
  slides.onscroll = () => {
    const at = Math.round(slides.scrollLeft / slides.clientWidth);
    [...ticks.children].forEach((t, i) => t.classList.toggle('on', i <= at));
    p.classList.toggle('deep', at > 0);
    if (at) p.opened = true;
  };
  slides.onclick = e => { // tap right side for next, left edge for back
    const back = e.clientX - slides.getBoundingClientRect().left < slides.clientWidth * 0.25;
    slides.scrollBy({ left: (back ? -1 : 1) * slides.clientWidth, behavior: 'smooth' });
  };
  p.append(ticks, slides);
}
function drawArticle(p, it) {
  const src = it.img.source, shape = it.img.width / it.img.height, diagram = /\.svg/i.test(src);
  if (shape < 0.95 && !diagram) backdrop(p, src, 'clear'); // tall photo: fill the screen
  else { // wide photo: show all of it over a blurred copy
    if (!diagram) backdrop(p, src, 'blur');
    const img = el('img', diagram ? 'photo diagram' : 'photo'); img.alt = ''; img.src = src; img.onerror = () => img.remove();
    p.append(img);
  }
  const about = el('div', 'about'), more = el('button', 'link', 'Read more');
  more.onclick = () => openReader(it);
  about.append(el('h2', '', plain(it.title)), el('p', '', teaser(it.text)), more);
  p.append(about);
}
function drawVideo(p, it) {
  const stage = el('div', 'stage'), poster = el('img'); poster.alt = ''; poster.src = thumbOf(it);
  poster.onerror = () => poster.remove();
  stage.append(poster); p.append(stage, el('h2', 'title', it.title));
  p.addEventListener('click', e => { // tap the video to pause or play
    if (p !== playing || !playerReady || e.target.closest('button')) return;
    const on = player.getPlayerState() === YT.PlayerState.PLAYING;
    on ? player.pauseVideo() : player.playVideo();
    p.classList.toggle('paused', on);
  });
}

// ---------- Video player
// One YouTube player for the whole feed. It moves to whichever video is on screen,
// because iPhone only lets a player keep its sound on if you turned it on in that same player.
const frame = $('#player');
// The iPhone app allows sound from the start. Safari needs a tap first.
let player = null, playerReady = false, soundOn = !!window.nativeApp, playing = null, reveal = 0;
function loadPlayer() {
  if (window.YT || !navigator.onLine) return;
  const s = el('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = () => s.remove(); document.head.append(s);
}
window.onYouTubeIframeAPIReady = makePlayer;
function makePlayer() {
  frame.replaceChildren(Object.assign(el('div'), { id: 'yt' }));
  player = new YT.Player('yt', {
    ...(playing && { videoId: playing.item.id }),
    host: 'https://www.youtube-nocookie.com', width: '100%', height: '100%',
    playerVars: { autoplay: 1, mute: window.nativeApp ? 0 : 1, playsinline: 1, controls: 0, rel: 0, iv_load_policy: 3, fs: 0, origin: location.origin },
    events: {
      onReady: () => {
        playerReady = true;
        if (playing && player.getVideoData?.().video_id === playing.item.id) { place(); frame.hidden = false; player.playVideo(); }
        else if (current) cue(current);
      },
      onStateChange: e => {
        if (e.data === YT.PlayerState.PLAYING && playing) {
          player.unloadModule?.('captions'); // most Shorts already have words on screen
          live(playing);
        }
        if (e.data === YT.PlayerState.ENDED) { player.seekTo(0); player.playVideo(); } // loop, so no suggestions appear
      },
      onError: e => {
        // 100, 101 and 150 mean gone or blocked. Anything else is a glitch that watchStart retries.
        if (!playing || ![100, 101, 150].includes(e.data)) return;
        frame.hidden = true; state.seen.push('v:' + playing.item.id); save();
        playing.classList.remove('live'); $('.stage', playing).replaceChildren(el('p', 'gone', 'This video isn’t available anymore. Swipe for the next one.'));
      },
    },
  });
}
function cue(p) {
  clearTimeout(reveal); $('.live', feed)?.classList.remove('live', 'paused', 'direct');
  if (p.item.kind !== 'video') { playing = null; frame.hidden = true; if (playerReady) player.stopVideo(); return; }
  playing = p; loadPlayer();
  if (!playerReady) { place(); frame.hidden = false; if (player) watchStart(p, 1); return; }
  place(); frame.hidden = false;
  player.loadVideoById(p.item.id);
  watchStart(p, 0);
}
// Safari sometimes ignores the first autoplay, and sometimes YouTube's player hangs while loading.
function watchStart(p, tries) {
  const started = () => player.getPlayerState?.() === YT.PlayerState.PLAYING || player.getCurrentTime?.() > 0;
  reveal = setTimeout(() => {
    if (started()) return;
    if (!soundOn) player.mute?.();
    player.playVideo?.();
    reveal = setTimeout(() => {
      if (started()) return;
      if (tries) { live(p); p.classList.add('direct'); return; } // still blocked: let taps reach YouTube's own play button
      playerReady = false; soundOn = !!window.nativeApp; // in Safari a new player has to start muted
      document.querySelectorAll('.sound').forEach(b => b.setAttribute('aria-pressed', soundOn));
      makePlayer(); watchStart(p, 1);
    }, 3500);
  }, 1500);
}
// The player sits behind the posts. The one on screen turns see-through once its video is running.
function live(p) { p.classList.add('live'); }
function place() { if (playing) frame.style.top = playing.offsetTop + 'px'; }
function setSound(on) {
  soundOn = on;
  document.querySelectorAll('.sound').forEach(b => b.setAttribute('aria-pressed', on));
  if (!playerReady) return;
  if (on) { player.unMute(); player.setVolume(100); } else player.mute();
  if (playing) player.playVideo();
}
addEventListener('resize', place);

function drawQuiz(p, { lesson }) {
  backdrop(p, PHOTOS[lesson.id], 'blur');
  const [question, answers, because] = lesson.q, box = el('div', 'ask'), why = el('p', 'why');
  why.setAttribute('aria-live', 'polite');
  box.append(el('p', '', 'From a lesson you read'), el('h2', '', question));
  shuffle(answers).forEach(a => {
    const b = el('button', 'answer'); b.append(el('span', '', a));
    b.onclick = () => {
      const right = a === answers[0];
      box.querySelectorAll('.answer').forEach(x => {
        x.disabled = true;
        if (x.firstChild.textContent === answers[0]) { x.classList.add('right'); x.append(el('span', '', '✓')); }
      });
      if (!right) b.classList.add('wrong');
      const c = state.cards[lesson.id];
      if (right) { c.box = Math.min(c.box + 1, REVIEW_DAYS.length); c.at = Date.now() + REVIEW_DAYS[c.box - 1] * DAY; }
      else { c.box = 0; c.at = 0; c.n = state.n + 8; }
      queued.delete('q' + lesson.id);
      why.textContent = because + (right ? '' : ' You’ll see this one again soon.');
      save();
    };
    box.append(b);
  });
  box.append(why); p.append(box);
}
function drawRecap(p) {
  const box = el('div', 'ask'); p.append(box);
  p.fill = () => { // filled when it comes on screen, so the numbers are current
    const list = el('ul');
    state.todayLessons.slice(-6).forEach(id => { const l = LESSONS.find(x => x.id === id); if (l) list.append(el('li', '', l.s[0])); });
    box.replaceChildren(el('p', '', 'Good place to stop'), el('h2', '', `${state.today} posts today.`), list);
  };
}

// ---------- Scrolling
let current = null, dwell = 0;
const watch = new IntersectionObserver(entries => {
  for (const e of entries) if (e.isIntersecting && e.target !== current) arrive(e.target);
}, { root: feed, threshold: 0.6 });
function arrive(p) {
  const old = current; current = p; clearTimeout(dwell);
  // Left in under 2 seconds without swiping: a skip.
  if (old?.isConnected && !old.counted && !old.opened && !old.skipped && old.item.t) { old.skipped = true; nudge(old.item.t, -0.1); }
  p.fill?.(); cue(p);
  dwell = setTimeout(() => settle(p), 2000);
  save(); topUp();
}
function settle(p) {
  if (p.counted) return;
  p.counted = true; rollDay();
  const it = p.item;
  if (it.kind !== 'recap') { state.n++; state.today++; }
  if (it.kind === 'article' || it.kind === 'video') state.seen = [...state.seen, it.kind === 'video' ? keyOf(it) : it.title].slice(-4000);
  if (it.kind === 'lesson') {
    state.cards[it.lesson.id] ??= { box: 0, at: 0, n: state.n + 5 };
    if (!state.todayLessons.includes(it.lesson.id)) state.todayLessons.push(it.lesson.id);
  }
  save(); topUp();
}
function ahead() { let n = 0, p = current ?? frame; while ((p = p?.nextElementSibling)) n++; return n; }
function topUp() {
  while (ahead() < 3) {
    const it = nextItem();
    if (!it) break;
    const p = render(it); feed.append(p); watch.observe(p);
  }
  refill()?.then(() => { if (ahead() < 2 && pool.length) topUp(); });
}
addEventListener('online', () => { retryAt = 0; topUp(); if (current) cue(current); });

// ---------- Tabs
let topicsChanged = false;
function show(tab) {
  for (const id of ['feed', 'saved', 'you']) $('#' + id).hidden = id !== tab;
  document.querySelectorAll('nav button').forEach(b => b.dataset.tab === tab ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  if (tab !== 'feed' && playerReady && playing) player.pauseVideo();
  if (tab === 'saved') drawSaved();
  if (tab === 'you') drawYou();
  if (tab === 'feed') {
    if (topicsChanged) { // drop what was lined up and rebuild with the new topics
      topicsChanged = false;
      while (current?.nextElementSibling) {
        const it = current.nextElementSibling.item;
        queued.delete(it.kind === 'article' ? 'a' + it.title : it.kind === 'video' ? keyOf(it) : it.kind === 'quiz' ? 'q' + it.lesson.id : it.lesson?.id);
        current.nextElementSibling.remove();
      }
      pool = pool.filter(a => isOn(a.t));
      topUp();
    }
    if (current) feed.scrollTop = current.offsetTop; // hiding the feed resets its scroll
    place(); if (playerReady && playing) player.playVideo();
  }
}
document.querySelectorAll('nav button').forEach(b => b.onclick = () => show(b.dataset.tab));

function drawSaved() {
  const page = $('#saved'); page.replaceChildren(el('h1', '', 'Saved'));
  if (!state.saved.some(s => TOPICS[s.t])) page.append(el('p', 'quiet', 'Tap the bookmark on a post to keep it here.'));
  state.saved.forEach(s => {
    if (!TOPICS[s.t]) return;
    const lesson = s.kind === 'lesson' && LESSONS.find(l => l.id === s.id);
    if (s.kind === 'lesson' && !lesson) return;
    const r = el('button', 'row'), d = el('span');
    d.append(lesson ? lesson.s[0] : plain(s.title), el('small', '', TOPICS[s.t].name + (s.kind === 'video' ? ', video' : '')));
    r.append(d); page.append(r);
    r.onclick = () => {
      const post = render(lesson ? { kind: 'lesson', t: s.t, lesson } : { ...s });
      if (s.kind === 'video') { // saved videos get their own player, with YouTube's sound button
        const f = el('iframe'); f.title = s.title; f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.referrerPolicy = 'strict-origin-when-cross-origin';
        f.src = `https://www.youtube-nocookie.com/embed/${s.id}?playsinline=1&rel=0&loop=1&playlist=${s.id}`;
        $('.stage', post).append(f); $('.sound', post).remove();
      }
      openSheet(post);
    };
  });
}
function drawYou() {
  rollDay();
  const page = $('#you'); page.replaceChildren(el('h1', '', 'You'));
  const cards = LESSONS.map(l => state.cards[l.id]).filter(Boolean);
  const stat = (label, n) => { const r = el('div', 'row'); r.append(el('span', '', label), el('strong', '', n)); page.append(r); };
  stat('Posts today', state.today);
  stat('Lessons read', `${cards.length} of ${LESSONS.length}`);
  stat('Remembered a week or more', cards.filter(c => c.box >= 3).length);
  page.append(el('h2', '', 'Topics in your feed'));
  for (const [t, topic] of Object.entries(TOPICS)) {
    const r = el('label', 'row'), box = el('input'); box.type = 'checkbox'; box.checked = isOn(t);
    box.onchange = () => {
      const off = box.checked ? state.off.filter(x => x !== t) : [...state.off, t];
      if (off.length === Object.keys(TOPICS).length) { box.checked = true; return; } // keep at least one
      state.off = off; topicsChanged = true; save();
    };
    r.append(box, el('span', '', topic.name), el('span', 'tick', '✓')); page.append(r);
  }
}

// ---------- Reader
function openSheet(content) {
  const close = el('button', 'close', 'Done'); close.onclick = () => sheet.close();
  if (playerReady && playing) player.pauseVideo();
  sheet.replaceChildren(close, content); sheet.showModal(); sheet.focus();
}
sheet.addEventListener('close', () => {
  sheet.replaceChildren(); // stops a saved video
  if (!$('#saved').hidden) drawSaved(); });
function openReader(it) {
  const r = el('div', 'reader'); r.append(el('h2', '', plain(it.title)));
  it.text.split('\n').filter(Boolean).forEach(x => r.append(el('p', '', x)));
  const a = el('a', 'link', 'Full article on Wikipedia'); a.target = '_blank'; a.rel = 'noopener';
  a.href = 'https://en.wikipedia.org/wiki/' + encodeURIComponent(it.title.replace(/ /g, '_'));
  r.append(a); openSheet(r);
}

topUp();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
