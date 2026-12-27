// Data proyek — ubah bagian ini untuk memperbarui studi kasus.
const projects = {
  sirusa: {
    index: '01',
    title: 'SIRUSA',
    category: 'Sistem informasi beasiswa',
    image: 'assets/project-sirusa.webp',
    alt: 'Halaman utama SIRUSA menampilkan judul Beasiswa untuk Putra-Putri Kabupaten Balangan, statistik program, dan tombol pendaftaran.',
    summary: 'Portal resmi Program Beasiswa Kabupaten Balangan: pendaftaran akun dengan NIK, unggah berkas, verifikasi paralel Catpil dan kampus, pengumuman hasil seleksi, serta panel admin.',
    challenge: 'Alur beasiswa melibatkan mahasiswa, Catpil, kampus mitra, dan Kesra dengan status yang harus terlihat jelas oleh pendaftar. Sistem perlu menangani data pribadi, unggahan dokumen, dan verifikasi yang berjalan paralel tanpa membuat mahasiswa kehilangan jejak.',
    solution: 'Dibangun dengan Laravel, Inertia, Vue, dan Tailwind CSS: autentikasi berbasis NIK, formulir bertahap, unggah lampiran, dasbor verifikasi, halaman beasiswa dan pengumuman publik, serta panel admin. Pendaftaran dibatasi satu beasiswa per mahasiswa agar keputusan seleksi tetap terkontrol.',
    stack: ['Laravel', 'Inertia', 'Vue', 'Tailwind', 'Vite'],
    facts: [['Status', 'Aktif'], ['Akses', 'Publik + admin'], ['Kampus mitra', '33']],
    live: 'https://sirusa.badakbalangan.id'
  }
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

// Tema gelap/terang. Tema awal dipasang skrip di <head>; di sini hanya pergantiannya.
const themeKey = 'portofolio-theme';
const currentTheme = () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

(function initTheme() {
  const toggle = $('.theme-toggle');
  const systemLight = window.matchMedia('(prefers-color-scheme: light)');

  function updateLabel() {
    const label = currentTheme() === 'light' ? 'Ganti ke tema gelap' : 'Ganti ke tema terang';
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
  }

  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    $('meta[name="theme-color"]').content = theme === 'light' ? '#F7F6F6' : '#0A0A0A';
    updateLabel();
    document.dispatchEvent(new Event('themechange'));
  }

  function savedTheme() {
    try { return localStorage.getItem(themeKey); } catch (error) { return null; }
  }

  toggle.addEventListener('click', () => {
    const next = currentTheme() === 'light' ? 'dark' : 'light';
    try { localStorage.setItem(themeKey, next); } catch (error) { /* tetap berganti tanpa disimpan */ }
    setTheme(next);
  });

  // Ikuti sistem selama pengunjung belum memilih sendiri.
  systemLight.addEventListener('change', (event) => {
    if (!savedTheme()) setTheme(event.matches ? 'light' : 'dark');
  });

  updateLabel();
})();

const projectDialog = $('#projectDialog');

function lockScroll() {
  document.body.style.overflow = 'hidden';
}

function unlockScroll() {
  if (!$('dialog[open]')) document.body.style.overflow = '';
}

function openProject(id) {
  const project = projects[id];
  if (!project) return;

  $('#pdIndex').textContent = project.index;
  $('#pdCategory').textContent = project.category;
  $('#pdTitle').textContent = project.title;
  $('#pdSummary').textContent = project.summary;
  $('#pdChallenge').textContent = project.challenge;
  $('#pdSolution').textContent = project.solution;

  const image = $('#pdImage');
  image.src = project.image;
  image.alt = project.alt;

  const stack = $('#pdStack');
  stack.replaceChildren(...project.stack.map((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    return li;
  }));

  const facts = $('#pdFacts');
  facts.replaceChildren(...project.facts.map(([label, value]) => {
    const wrap = document.createElement('div');
    const dt = document.createElement('dt');
    const dd = document.createElement('dd');
    dt.textContent = label;
    dd.textContent = value;
    wrap.append(dt, dd);
    return wrap;
  }));

  $('#pdLive').href = project.live;

  projectDialog.showModal();
  lockScroll();
}

$$('[data-project]').forEach((button) => {
  button.addEventListener('click', () => openProject(button.dataset.project));
});

$$('[data-close]').forEach((button) => {
  button.addEventListener('click', () => button.closest('dialog').close());
});

projectDialog.addEventListener('click', (event) => {
  if (event.target === projectDialog) projectDialog.close();
});
projectDialog.addEventListener('close', unlockScroll);

// Tampilkan kartu proyek saat masuk viewport.
const revealItems = $$('.reveal');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if ('IntersectionObserver' in window && !reduceMotion) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

// Efek ketik pada peran hero — dilewati saat pengguna memilih kurangi gerak.
function typeRole() {
  const role = $('.hero-role span');
  if (!role || reduceMotion) return;
  const text = role.textContent;
  const host = role.parentElement;
  role.textContent = '';
  host.classList.add('is-typing');
  let i = 0;
  const timer = setInterval(() => {
    role.textContent = text.slice(0, ++i);
    if (i < text.length) return;
    clearInterval(timer);
    host.classList.remove('is-typing');
  }, 55);
}

// Loader singkat, lalu koreografi masuk hero.
(function initLoader() {
  const loader = $('.loader');
  const root = document.documentElement;

  function finish(fadeOut) {
    root.classList.remove('is-loading');
    root.classList.add('is-ready');
    typeRole();
    if (!loader) return;
    if (fadeOut) setTimeout(() => loader.remove(), 420);
    else loader.remove();
  }

  if (!loader || !root.classList.contains('is-loading') || reduceMotion) {
    finish();
    return;
  }

  const count = $('.loader-count', loader);
  const bar = $('.loader-bar i', loader);
  const duration = 1050;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    count.textContent = Math.round(eased * 100) + '%';
    bar.style.transform = 'scaleX(' + eased + ')';
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      setTimeout(() => {
        loader.classList.add('is-done');
        finish(true);
      }, 160);
    }
  }
  requestAnimationFrame(tick);
})();

$('#year').textContent = new Date().getFullYear();

// Galaksi partikel Three.js di banner — dekoratif, berhenti saat tab tidak aktif.
(function initGalaxy() {
  const host = $('.hero-particles');
  const motionOk = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!host || !window.THREE || !motionOk) return;

  let renderer;
  try {
    // Tanpa antialias: partikel sudah bertekstur halus, dan MSAA bisa memunculkan petak hitam di iPhone.
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
  } catch (error) {
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 80);
  camera.position.z = 14;

  const texture = (() => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 64;
    const ctx = canvas.getContext('2d');
    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(255,255,255,1)');
    gradient.addColorStop(0.35, 'rgba(255,255,255,.6)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(canvas);
  })();

  const small = window.innerWidth < 768;
  const radius = small ? 7 : 13;
  const branches = 5;
  const count = small ? 1500 : 3000;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const distances = new Float32Array(count);
  const glints = new Uint8Array(count);

  // Di latar terang partikel harus lebih gelap dari latar, jadi blending aditif diganti normal.
  const palettes = {
    dark: {
      core: 0xffe9e2, arm: 0xe5484d, edge: 0x3d0b0b, glint: 0xfff4ef, bright: 0xffd9d2, star: 0xc9c2bf,
      opacity: 0.85, blending: THREE.AdditiveBlending
    },
    light: {
      core: 0xa81616, arm: 0xd92626, edge: 0xe9b4b4, glint: 0x5e0f0f, bright: 0xb81c1c, star: 0x9a8f91,
      opacity: 0.7, blending: THREE.NormalBlending
    }
  };

  for (let i = 0; i < count; i++) {
    const r = Math.pow(Math.random(), 1.5) * radius;
    const angle = ((i % branches) / branches) * Math.PI * 2 + r * 0.62;
    const jitter = Math.pow(Math.random(), 2.8) * (radius * 0.03 + r * 0.05);
    positions[i * 3] = Math.cos(angle) * r + (Math.random() - 0.5) * jitter;
    positions[i * 3 + 1] = Math.sin(angle) * r + (Math.random() - 0.5) * jitter;
    positions[i * 3 + 2] = (Math.random() - 0.5) * (0.9 - r * 0.045);

    distances[i] = Math.min(1, r / radius);
    glints[i] = Math.random() < 0.1 ? 1 : 0;
  }

  const galaxyGeometry = new THREE.BufferGeometry();
  galaxyGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  galaxyGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const galaxyMaterial = new THREE.PointsMaterial({
    size: small ? 0.11 : 0.09,
    map: texture,
    vertexColors: true,
    transparent: true,
    depthWrite: false
  });

  const galaxy = new THREE.Points(galaxyGeometry, galaxyMaterial);

  // Bintang terang di sepanjang lengan agar bentuk spiral lebih terbaca.
  const brightCount = small ? 90 : 220;
  const brightPositions = new Float32Array(brightCount * 3);
  for (let i = 0; i < brightCount; i++) {
    const r = Math.pow(Math.random(), 1.2) * radius;
    const angle = ((i % branches) / branches) * Math.PI * 2 + r * 0.62;
    const spread = (Math.random() - 0.5) * (0.15 + r * 0.03);
    brightPositions[i * 3] = Math.cos(angle) * r + spread;
    brightPositions[i * 3 + 1] = Math.sin(angle) * r + spread;
    brightPositions[i * 3 + 2] = (Math.random() - 0.5) * 0.4;
  }
  const brightGeometry = new THREE.BufferGeometry();
  brightGeometry.setAttribute('position', new THREE.BufferAttribute(brightPositions, 3));
  const brightMaterial = new THREE.PointsMaterial({
    size: small ? 0.17 : 0.16,
    map: texture,
    transparent: true,
    opacity: 0.9,
    depthWrite: false
  });

  const spin = new THREE.Group();
  spin.add(galaxy, new THREE.Points(brightGeometry, brightMaterial));
  const disk = new THREE.Group();
  disk.rotation.x = 1.02;
  disk.add(spin);
  scene.add(disk);

  const starCount = small ? 120 : 240;
  const starPositions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    starPositions[i * 3] = (Math.random() - 0.5) * 26;
    starPositions[i * 3 + 1] = (Math.random() - 0.5) * 14;
    starPositions[i * 3 + 2] = -2 - Math.random() * 8;
  }
  const starGeometry = new THREE.BufferGeometry();
  starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  const starMaterial = new THREE.PointsMaterial({
    size: 0.055,
    map: texture,
    transparent: true,
    opacity: 0.5,
    depthWrite: false
  });
  const stars = new THREE.Points(starGeometry, starMaterial);
  scene.add(stars);

  function paintGalaxy() {
    const palette = palettes[currentTheme()];
    const core = new THREE.Color(palette.core);
    const arm = new THREE.Color(palette.arm);
    const edge = new THREE.Color(palette.edge);
    const color = new THREE.Color();
    // Di tema terang kanvas dibalik lewat CSS (lihat .hero-particles), jadi warnanya dibalik dulu di sini.
    const tone = (value) => (currentTheme() === 'light' ? value.setRGB(1 - value.r, 1 - value.g, 1 - value.b) : value);
    for (let i = 0; i < count; i++) {
      const t = distances[i];
      if (glints[i]) color.set(palette.glint);
      else color.copy(core).lerp(arm, Math.min(1, t * 1.7)).lerp(edge, Math.max(0, t - 0.45) * 1.6);
      tone(color).toArray(colors, i * 3);
    }
    galaxyGeometry.attributes.color.needsUpdate = true;
    galaxyMaterial.opacity = palette.opacity;
    tone(brightMaterial.color.set(palette.bright));
    tone(starMaterial.color.set(palette.star));
    [galaxyMaterial, brightMaterial, starMaterial].forEach((material) => {
      material.blending = palette.blending;
    });
  }
  paintGalaxy();
  document.addEventListener('themechange', paintGalaxy);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setClearColor(0x000000, 0);
  host.appendChild(renderer.domElement);

  function resize() {
    const width = host.clientWidth || window.innerWidth;
    const height = host.clientHeight || window.innerHeight;
    camera.aspect = width / height;
    camera.position.z = camera.aspect < 1 ? 18 : 14;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  }
  resize();
  window.addEventListener('resize', resize);

  let x = 0;
  let y = 0;
  let targetX = 0;
  let targetY = 0;
  window.addEventListener('pointermove', (event) => {
    targetX = event.clientX / window.innerWidth - 0.5;
    targetY = event.clientY / window.innerHeight - 0.5;
  }, { passive: true });

  let onScreen = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; }).observe(host);
  }

  const clock = new THREE.Clock();
  (function frame() {
    requestAnimationFrame(frame);
    if (!onScreen || document.hidden) return;
    const time = clock.getElapsedTime();
    x += (targetX - x) * 0.04;
    y += (targetY - y) * 0.04;
    disk.rotation.x = 1.02 + y * 0.12;
    disk.rotation.y = x * 0.08;
    spin.rotation.z = time * 0.022 + x * 0.25;
    disk.position.y = Math.sin(time * 0.25) * 0.12;
    stars.rotation.z = time * 0.004;
    renderer.render(scene, camera);
  })();
})();
