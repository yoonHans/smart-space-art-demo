const labels = { nature: '자연 · 계절', surreal: '초현실', abstract: '추상 아트', event: '절기 · 행사' };
const sourceSizes = {
  'pink-portal': [3840, 2160], 'lavender-arches': [3840, 2160], 'mint-arch': [3840, 2160],
  'cloud-corridor': [3840, 2160], 'cloud-lounge': [3840, 2160], 'crystal-garden': [3840, 2160],
  'dream-stairs': [2752, 1536], 'quiet-garden': [2752, 1536],
  cloud: [3840, 2160], strata: [3840, 2160], garden: [3840, 2160],
  prism: [1440, 810], lantern: [1440, 810],
};
const artworks = [
  { id: 'pink-portal', title: '분홍빛 문 너머', category: 'surreal', source: 'assets/pink-portal.webp', type: '와이드 이미지', description: '분홍빛 식물이 감싼 문을 지나면 보랏빛 들판 위로 투명한 유리 링과 구체가 떠오릅니다.' },
  { id: 'lavender-arches', title: '라벤더 들판의 유리 아치', category: 'surreal', source: 'assets/lavender-arches.webp', type: '와이드 이미지', description: '노을이 내리는 라벤더 들판을 가로지르는 길 위로 유리 아치와 하늘빛이 반사됩니다.' },
  { id: 'mint-arch', title: '민트빛 아치', category: 'surreal', source: 'assets/mint-arch.webp', type: '와이드 이미지', description: '민트빛 정원의 곡선 계단을 따라 올라가면 아치 너머에 흰 구름이 층층이 쌓여 있습니다.' },
  { id: 'cloud-corridor', title: '구름 위의 회랑', category: 'surreal', source: 'assets/cloud-corridor.webp', type: '와이드 이미지', description: '분홍빛과 하늘색 프레임이 구름 위 계단을 따라 겹겹이 이어지는 풍경입니다.' },
  { id: 'cloud-lounge', title: '구름 사이 라운지', category: 'surreal', source: 'assets/cloud-lounge.webp', type: '와이드 이미지', description: '구름과 맞닿은 파스텔빛 라운지에 낮은 소파와 쿠션이 놓여 있습니다.' },
  { id: 'dream-stairs', title: '몽환의 계단', category: 'surreal', source: 'assets/dream-stairs.webp', type: '와이드 이미지', description: '노을이 비치는 물 위로 나선형 계단이 솟아올라 분홍빛 구름으로 이어집니다.' },
  { id: 'quiet-garden', title: '고요의 정원', category: 'nature', source: 'assets/quiet-garden.webp', type: '와이드 이미지', description: '분홍빛 나무와 자연석 사이로 낮은 계단이 이어지고, 아치 너머로 빛이 들어옵니다.' },
  { id: 'crystal-garden', title: '수정 정원의 물길', category: 'surreal', source: 'assets/crystal-garden.webp', type: '와이드 이미지', description: '투명한 청록빛 물길을 따라 수정과 분홍빛 나무가 펼쳐지는 상상의 정원입니다.' },
  {
    id: 'cloud', title: '블루밍룸', category: 'nature', source: 'assets/room-frame-3.webp',
    type: '4K 제작 영상', thumb: 'assets/blooming-room-thumb.mp4', clip: 'assets/blooming-room.mp4',
    description: '블루밍룸 완성본에서 구름이 흘러가고, 이끼 사이에 꽃이 피어 전시실을 채웁니다. 4K 원본을 웹 재생용으로 변환했습니다.',
    frameSet: 'room-frame', frameLabels: ['잔디에 머무는 구름', '이끼 사이의 개화', '그림 속으로 번지는 봄', '구름이 돌아오는 순간', '마지막 안개'],
  },
  {
    id: 'strata', title: '빛의 지층', category: 'abstract', source: 'assets/strata-3.webp',
    type: '스토리보드 루프', thumb: 'assets/strata-loop.mp4', clip: 'assets/strata-loop.mp4',
    description: '어두운 암석층의 틈을 따라 청록빛이 번지다가, 따뜻한 빛을 드러내고 다시 잦아듭니다. 스토리보드 네 장을 연결한 시안입니다.',
    frameSet: 'strata', frameLabels: ['균열', '확산', '개방', '수렴'],
  },
  {
    id: 'garden', title: '피어나는 정원', category: 'nature', source: 'assets/garden-3.webp',
    type: '스토리보드 루프', thumb: 'assets/garden-loop.mp4', clip: 'assets/garden-loop.mp4',
    description: '보랏빛 정원에 분홍빛 개화가 물결처럼 퍼집니다. 스토리보드 네 장을 연결한 시안입니다.',
    frameSet: 'garden', frameLabels: ['첫 개화', '개화의 물결', '만개', '꽃잎을 실은 바람'],
    references: [['grace-reference', '블루밍그레이스'], ['autumn-reference', '블루밍어텀']],
  },
  { id: 'prism', title: '빛의 결', category: 'abstract', source: 'assets/prism.webp', type: '콘셉트 이미지', description: '푸른빛과 보랏빛을 머금은 유리의 층이 파도처럼 굽이칩니다. 로비의 넓은 화면을 위한 추상 작품 시안입니다.' },
  { id: 'lantern', title: '밤을 밝히는 등불', category: 'event', source: 'assets/lantern.webp', type: '콘셉트 이미지', description: '어두운 정원 위로 따뜻한 등불이 떠오릅니다. 저녁 행사와 절기 안내 화면에 어울리는 작품 시안입니다.' },
];

const curations = {
  dream: {
    title: '구름 너머의 공간', cover: 'cloud-lounge',
    coverAlt: '파스텔빛 라운지를 둘러싼 푸른 하늘과 흰 구름',
    description: '구름 위로 이어지는 회랑, 하늘에 열린 라운지, 물 위에서 노을로 향하는 계단. 익숙한 건축 요소가 낯선 풍경 속에서 어떻게 달라지는지 세 작품으로 만나보세요.',
    works: ['cloud-corridor', 'cloud-lounge', 'dream-stairs'],
  },
  bloom: {
    title: '정원의 빛과 물', cover: 'crystal-garden',
    coverAlt: '수정과 분홍빛 나무 사이로 흐르는 청록빛 물길',
    description: '청록빛 물길과 수정이 펼쳐진 정원에서, 분홍빛 나무로 둘러싸인 조용한 실내 정원까지. 꽃이 피어나는 언덕과 전시실도 함께 만나보세요.',
    works: ['crystal-garden', 'quiet-garden', 'garden', 'cloud'],
  },
  night: {
    title: '어둠을 가르는 빛', cover: 'strata',
    coverAlt: '어두운 암석 틈에서 청록빛과 금빛이 번지는 장면',
    description: '암석이 갈라진 틈에서 청록빛과 금빛이 번지고, 고요한 정원에서는 등불이 수면을 비춥니다. ‘빛의 지층’과 ‘밤을 밝히는 등불’이 보여주는 두 가지 빛을 만나보세요.',
    works: ['strata', 'lantern'],
  },
};

const byId = (id) => document.getElementById(id);
const grid = byId('art-grid');
const search = byId('search');
const artDialog = byId('art-dialog');
const contactDialog = byId('contact-dialog');
const uploadDialog = byId('upload-dialog');
const motionToggle = byId('motion-toggle');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const motionVideos = new Map();
let motionEnabled = !reducedMotion.matches;
let activeFilter = 'all';
const activeFormat = { resolution: 'all', orientation: 'all' };
let activeArt;
let activeCuration;
function syncMotion(video) {
  const visible = motionVideos.get(video);
  const dialogOpen = document.querySelector('dialog[open]');
  if (!video.dataset.motionSource || !motionEnabled || !visible || document.hidden || dialogOpen) {
    video.pause();
    return;
  }
  if (!video.hasAttribute('src')) video.src = video.dataset.motionSource;
  if (video.paused) video.play().catch(() => {});
}

const motionObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!motionVideos.has(entry.target)) continue;
    motionVideos.set(entry.target, entry.intersectionRatio >= .25);
    syncMotion(entry.target);
  }
}, { threshold: .25 });

function observeMotion(root) {
  for (const video of root.querySelectorAll('[data-motion-source]')) {
    motionVideos.set(video, false);
    motionObserver.observe(video);
    video.addEventListener('playing', () => video.classList.add('has-played'));
  }
}

function syncAllMotion() {
  motionVideos.forEach((_, video) => syncMotion(video));
}

function setMotion(enabled) {
  motionEnabled = enabled;
  motionToggle.textContent = enabled ? '자동 재생 끄기' : '자동 재생 켜기';
  syncAllMotion();
}

function renderCollection() {
  const query = search.value.trim().normalize('NFC').toLocaleLowerCase('ko');
  const matches = artworks.filter((art) => {
    const searchable = `${art.title} ${labels[art.category]}`.normalize('NFC').toLocaleLowerCase('ko');
    const [width, height] = sourceSizes[art.id] || [];
    const shortEdge = Math.min(width, height);
    const longEdge = Math.max(width, height);
    const resolution = longEdge >= 3840 && shortEdge >= 2160 ? 'uhd'
      : longEdge >= 1920 && shortEdge >= 1080 ? 'fhd' : 'other';
    const orientation = width && (width > height ? 'landscape' : width < height ? 'portrait' : 'square');
    return (activeFilter === 'all' || activeFilter === art.category) && searchable.includes(query)
      && (activeFormat.resolution === 'all' || activeFormat.resolution === resolution)
      && (activeFormat.orientation === 'all' || activeFormat.orientation === orientation);
  });
  replaceArtCards(grid, matches);
  byId('results').textContent = `작품 ${matches.length}개`;
  byId('empty').hidden = matches.length > 0;
}

function replaceArtCards(container, works) {
  for (const video of container.querySelectorAll('[data-motion-source]')) {
    video.pause();
    motionObserver.unobserve(video);
    motionVideos.delete(video);
  }
  container.replaceChildren(...works.map(createCard));
  observeMotion(container);
}

function selectCuration(key) {
  if (activeCuration === key) return;
  activeCuration = key;
  const curation = curations[key];
  const cover = artworks.find((art) => art.id === curation.cover);
  for (const button of document.querySelectorAll('[data-curation]')) {
    button.setAttribute('aria-pressed', String(button.dataset.curation === key));
  }
  const coverButton = byId('curation-cover');
  coverButton.dataset.art = cover.id;
  coverButton.setAttribute('aria-label', `${cover.title} 미리보기`);
  byId('curation-cover-title').textContent = cover.title;
  byId('curation-poster').src = cover.source;
  byId('curation-poster').alt = curation.coverAlt;
  byId('curation-theme-title').textContent = curation.title;
  byId('curation-description').textContent = curation.description;

  const video = byId('curation-video');
  const source = cover.thumb || '';
  if (video.dataset.motionSource !== source) {
    video.pause();
    video.removeAttribute('src');
    video.classList.remove('has-played');
    video.dataset.motionSource = source;
    video.load();
    syncMotion(video);
  }
  replaceArtCards(byId('curation-artworks'), curation.works.map((id) => artworks.find((art) => art.id === id)));
}

function createMedia(art, preview) {
  const media = document.createElement(art.video ? 'video' : 'img');
  media.src = art.source;
  if (art.video) {
    media.controls = preview;
    media.muted = !preview;
    media.preload = 'metadata';
    media.playsInline = true;
    media.setAttribute('aria-label', art.title);
  } else {
    media.alt = preview ? art.title : '';
    media.loading = preview ? 'eager' : 'lazy';
  }
  return media;
}

function createCard(art) {
  const card = document.createElement('button');
  card.className = 'art-button';
  card.type = 'button';
  card.dataset.art = art.id;
  const thumb = document.createElement('span');
  thumb.className = 'art-thumb';
  thumb.append(createMedia(art, false));
  if (art.thumb) {
    const video = document.createElement('video');
    video.dataset.motionSource = art.thumb;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'none';
    video.setAttribute('aria-hidden', 'true');
    const badge = document.createElement('span');
    badge.className = 'thumb-play';
    badge.setAttribute('aria-hidden', 'true');
    badge.innerHTML = '<span class="play"></span>';
    thumb.append(video, badge);
  }
  const meta = document.createElement('span');
  meta.className = 'art-meta';
  const title = document.createElement('strong');
  title.textContent = art.title;
  const type = document.createElement('span');
  type.textContent = art.type;
  meta.append(title, type);
  const category = document.createElement('span');
  category.className = 'art-type';
  category.textContent = labels[art.category];
  card.append(thumb, meta, category);
  if (art.clip) {
    const format = document.createElement('span');
    format.className = 'art-type';
    format.textContent = 'UHD 4K · 16:9 가로형 (원본 기준)';
    card.append(format);
  }
  return card;
}

function selectFilter(filter) {
  activeFilter = filter;
  for (const button of byId('filters').querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
  }
  renderCollection();
}

function openArt(id) {
  const art = artworks.find((item) => item.id === id);
  if (!art) return;
  activeArt = art;
  byId('art-title').textContent = art.title;
  byId('art-kicker').textContent = [labels[art.category], art.type, art.clip && 'UHD 4K · 16:9 가로형 (원본 기준)'].filter(Boolean).join(' · ');
  byId('art-description').textContent = art.description || '';
  const preview = byId('art-media');
  const clip = art.clip ? createMedia({ ...art, source: art.clip, video: true }, true) : null;
  if (clip) clip.poster = art.source;
  preview.replaceChildren(clip || createMedia(art, true));
  if (art.frameLabels) {
    const controls = document.createElement('div');
    controls.className = 'frame-controls';
    controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', '영상 및 스토리보드 장면');
    const choices = [['영상', art.source], ...art.frameLabels.map((label, index) => [label, `assets/${art.frameSet}-${index + 1}.webp`])];
    for (const [index, [label, source]] of choices.entries()) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.setAttribute('aria-pressed', String(index === 0));
      button.addEventListener('click', () => {
        for (const choice of controls.children) choice.setAttribute('aria-pressed', String(choice === button));
        clip.pause();
        preview.firstElementChild.replaceWith(index === 0 ? clip : createMedia({ ...art, source, title: label }, true));
      });
      controls.append(button);
    }
    preview.append(controls);
  }
  if (art.references) appendReferences(preview, art.references);
  artDialog.showModal();
  syncAllMotion();
}

function appendReferences(preview, references) {
  const details = document.createElement('details');
  details.className = 'art-references';
  const summary = document.createElement('summary');
  summary.textContent = '제작 참고 이미지';
  const gallery = document.createElement('div');
  for (const [name, label] of references) {
    const figure = document.createElement('figure');
    const image = createMedia({ source: `assets/${name}.webp`, title: label }, true);
    image.loading = 'lazy';
    const caption = document.createElement('figcaption');
    caption.textContent = label;
    figure.append(image, caption);
    gallery.append(figure);
  }
  details.append(summary, gallery);
  preview.append(details);
}

function openContact(title = '') {
  byId('contact-art').value = title;
  byId('contact-status').textContent = '';
  contactDialog.showModal();
  syncAllMotion();
}

const spaces = {
  school: {
    image: 'assets/quiet-garden.webp', title: '고요의 정원', caption: '학교 현관 · 와이드 LED',
    label: '오늘의 급식', main: '쌀밥 · 미역국', detail: '돈까스 · 샐러드', badge: '점심',
    secondaryLabel: '오늘의 일정', secondaryMain: '도서관 프로그램', secondaryBadge: '14:00',
  },
  lobby: {
    image: 'assets/crystal-garden.webp', title: '수정 정원의 물길', caption: '공공 로비 · 와이드 LED',
    label: '민원 안내', main: '종합민원실', detail: '증명서 발급 · 민원 접수', badge: '1층',
    secondaryLabel: '운영 시간', secondaryMain: '09:00–18:00', secondaryBadge: '평일',
  },
  hotel: {
    installation: 'assets/hotel-led-preview.webp', caption: '호텔 로비 · 고요의 정원',
    alt: '호텔 로비 석재 벽면의 대형 LED에 고요의 정원이 송출되는 연출 이미지',
  },
  cityHall: {
    installation: 'assets/city-hall-led-preview.webp', caption: '시청 로비 · 블루밍룸',
    alt: '시청 종합민원실 앞 대형 LED에 블루밍룸의 꽃과 구름 장면이 송출되는 연출 이미지',
  },
};

function selectSpace(key) {
  const space = spaces[key];
  for (const button of byId('space-switch').querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.space === key));
  }
  const installation = byId('space-installation');
  installation.hidden = !space.installation;
  byId('space-widget-preview').hidden = Boolean(space.installation);
  byId('space-caption').textContent = space.caption;
  if (space.installation) {
    installation.src = space.installation;
    installation.alt = space.alt;
    return;
  }
  byId('led').dataset.mode = key;
  byId('led-image').src = space.image;
  byId('led-image').alt = `전광판에 표시되는 ${space.title}`;
  byId('led-title').textContent = space.title;
  byId('led-label').textContent = space.label;
  byId('led-main').textContent = space.main;
  byId('led-detail').textContent = space.detail;
  byId('led-badge').textContent = space.badge;
  byId('led-secondary-label').textContent = space.secondaryLabel;
  byId('led-secondary-main').textContent = space.secondaryMain;
  byId('led-secondary-badge').textContent = space.secondaryBadge;
}

function useLibrary(mode, operation) {
  return new Promise((resolve, reject) => {
    const connection = indexedDB.open('smart-space-art', 1);
    connection.onerror = () => reject(connection.error);
    connection.onupgradeneeded = () => connection.result.createObjectStore('artworks', { keyPath: 'id' });
    connection.onsuccess = () => {
      const database = connection.result;
      const transaction = database.transaction('artworks', mode);
      const request = operation(transaction.objectStore('artworks'));
      transaction.oncomplete = () => { database.close(); resolve(request.result); };
      transaction.onabort = () => { database.close(); reject(transaction.error); };
    };
  });
}

function addStoredArt({ file, ...art }) {
  const item = { ...art, source: URL.createObjectURL(file) };
  artworks.unshift(item);
  const media = createMedia(item, false);
  if (!item.video) media.loading = 'eager';
  media.addEventListener(item.video ? 'loadedmetadata' : 'load', () => {
    sourceSizes[item.id] = item.video ? [media.videoWidth, media.videoHeight] : [media.naturalWidth, media.naturalHeight];
    if (activeFormat.resolution !== 'all' || activeFormat.orientation !== 'all') renderCollection();
  }, { once: true });
}

document.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.matches('[data-close]')) button.closest('dialog').close();
  if (button.dataset.art) openArt(button.dataset.art);
  if (button.dataset.curation) selectCuration(button.dataset.curation);
  if (button.dataset.filter) selectFilter(button.dataset.filter);
  if (button.dataset.format) {
    const group = button.dataset.format;
    activeFormat[group] = activeFormat[group] === button.value ? 'all' : button.value;
    for (const choice of button.parentElement.querySelectorAll('button')) choice.setAttribute('aria-pressed', String(choice.value === activeFormat[group]));
    renderCollection();
  }
  if (button.dataset.space) selectSpace(button.dataset.space);
  if (button.matches('[data-contact]')) openContact();
});

search?.addEventListener('input', renderCollection);
artDialog.addEventListener('close', () => {
  const media = byId('art-media');
  media.querySelector('video')?.pause();
  media.replaceChildren();
});
for (const dialog of [artDialog, contactDialog, uploadDialog]) dialog?.addEventListener('close', syncAllMotion);
motionToggle.addEventListener('click', () => setMotion(!motionEnabled));
reducedMotion.addEventListener('change', (event) => setMotion(!event.matches));
document.addEventListener('visibilitychange', syncAllMotion);
byId('art-contact').addEventListener('click', () => { artDialog.close(); openContact(activeArt.title); });
byId('upload-open')?.addEventListener('click', () => { uploadDialog.showModal(); syncAllMotion(); });
byId('contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = [...new FormData(event.currentTarget)];
  const content = ['Smart Space Art 도입 문의', '', ...fields.map(([label, value]) => `${label}: ${value.trim() || '미작성'}`)].join('\n');
  const url = URL.createObjectURL(new Blob(['\uFEFF', content], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Smart-Space-Art-도입-문의.txt';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  byId('contact-status').textContent = '문의서 다운로드를 시작했어요.';
});

byId('upload-form')?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const status = byId('upload-status');
  const title = data.get('title').trim();
  const file = data.get('file');
  const video = ['video/mp4', 'video/webm'].includes(file.type);
  const image = ['image/jpeg', 'image/png', 'image/webp'].includes(file.type);
  if (!title || (!video && !image) || !file.size || file.size > (video ? 40 : 15) * 1024 ** 2) {
    status.textContent = '작품명과 지원 형식의 파일을 확인해 주세요. 이미지 15MB, 영상 40MB까지 추가할 수 있어요.';
    return;
  }
  const art = { id: `local-${Date.now()}-${Math.random().toString(36).slice(2)}`, title, category: data.get('category'), file, video, description: data.get('description').trim(), type: '내 작품' };
  const submit = form.querySelector('[type=submit]');
  submit.disabled = true;
  try {
    await useLibrary('readwrite', (library) => library.add(art));
    addStoredArt(art);
    form.reset();
    status.textContent = '';
    search.value = '';
    selectFilter('all');
    uploadDialog.close();
    openArt(art.id);
  } catch {
    status.textContent = '브라우저에 저장할 수 없어요. 저장 권한이나 남은 공간을 확인해 주세요.';
  } finally {
    submit.disabled = false;
  }
});

observeMotion(document);
setMotion(motionEnabled);
if (grid) {
  selectCuration('dream');
  renderCollection();
  useLibrary('readonly', (library) => library.getAll()).then((stored) => {
    stored.forEach(addStoredArt);
    renderCollection();
  }).catch(() => { /* The built-in collection remains available without browser storage. */ });
} else if (location.hash === '#curation' || location.hash === '#collection') {
  location.replace(`collections.html${location.hash}`);
}

const inquiry = new URLSearchParams(location.search).get('inquiry');
const serviceInquiries = new Map([
  ['service', ''],
  ['content', '미디어아트 콘텐츠 구독 문의'],
  ['display', 'LED 전광판 설치 및 콘텐츠 문의'],
  ['support', '운영 지원형 구독 문의'],
  ['quote', '별도 견적 문의'],
]);
if (serviceInquiries.has(inquiry)) {
  const siteDetails = byId('contact-form').elements.namedItem('설치 환경');
  const topic = serviceInquiries.get(inquiry);
  if (topic && !siteDetails.value) siteDetails.value = topic;
  openContact();
}
