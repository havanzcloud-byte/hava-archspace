// ============================================================================
// 1. DATA DUMMY AWAL (Untuk pengujian langsung di browser tanpa database)
// ============================================================================
const DUMMY_PORTFOLIOS = [
  {
    id: '11111111-1111-4111-8111-111111111111',
    title: 'Poster Edukasi Typography & Palet Warna',
    category: 'Desain Canva',
    summary: 'Eksplorasi layout poster informatif dengan hierarki tipografi yang rapi dan kontras warna yang nyaman dibaca.',
    content:
      'Proyek desain poster ini dibuat menggunakan Canva dengan fokus pada struktur grid yang teratur, pemilihan font sans-serif yang bersih, serta kombinasi warna harmonis. Setiap elemen disusun secara detail agar pesan utama langsung terbaca dalam hitungan detik.',
    image_url: 'public/images/poster-canva.png',
    created_at: '2026-12-10T09:00:00Z',
  },
  {
    id: '22222222-2222-4222-8222-222222222222',
    title: 'Koleksi Sprite & Ikon Pixel Art 16-Bit',
    category: 'Pixel Art',
    summary: 'Seri karakter dan ikon bertema retro yang digambar piksel demi piksel dengan palet warna terbatas.',
    content:
      'Karya pixel art ini melatih ketelitian pada skala kanvas kecil (32x32 dan 64x64 piksel). Fokus utamanya adalah menjaga siluet objek tetap jelas, shading konsisten, serta penataan aset agar siap dipakai pada proyek gim atau antarmuka web.',
    image_url: 'public/images/pixel-art.png',
    created_at: '2026-12-11T10:30:00Z',
  },
  {
    id: '33333333-3333-4333-8333-333333333333',
    title: 'Skema Basis Data & Alur Logika Mini CMS',
    category: 'Backend & Data',
    summary: 'Perancangan struktur tabel relasional, alur autentikasi admin, dan pengelolaan data CRUD terstruktur.',
    content:
      'Catatan pembelajaran Backend dan Data mengenai pemodelan entitas portofolio, pemisahan akses publik (Read-only) dan admin terautentikasi (Create & Delete), serta penerapan kebijakan Row Level Security (RLS) untuk keamanan data.',
    image_url: 'public/images/backend-data.png',
    created_at: '2026-12-12T14:15:00Z',
  },
];

// ============================================================================
// 2. KONFIGURASI SUPABASE & KONSTANTA APLIKASI
// ============================================================================
// TODO: INTEGRASI SUPABASE — Ganti kedua placeholder di bawah dengan kredensial proyek Supabase Anda.
const SUPABASE_URL = 'https://pzkahcpopdccsvkgnctm.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_MYbVpMNFZvpnTzswfv4QnA_IIlu8pfe';

const PLACEHOLDER_IMAGE = 'https://placehold.co/600x400';
const STORAGE_DATA_KEY = 'arsitek_piksel_dummy_portfolios';
const STORAGE_AUTH_KEY = 'arsitek_piksel_dummy_session';

// TODO: INTEGRASI SUPABASE — Aktifkan client Supabase saat URL & Anon Key sudah diisi:
// const supabaseClient =
//   window.supabase && SUPABASE_URL !== 'YOUR_SUPABASE_URL'
//     ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
//     : null;

// ============================================================================
// 3. HELPER PENYIMPANAN DUMMY LOKAL (Hanya untuk mode uji awal)
// ============================================================================
function loadDummyStore() {
  try {
    const raw = localStorage.getItem(STORAGE_DATA_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(DUMMY_PORTFOLIOS));
      return [...DUMMY_PORTFOLIOS];
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [...DUMMY_PORTFOLIOS];
    }

    const defaultImageById = new Map(
      DUMMY_PORTFOLIOS.map((item) => [item.id, item.image_url])
    );
    let updated = false;
    const migrated = parsed.map((item) => {
      const replacement = defaultImageById.get(item.id);
      const isOldPlaceholder =
        !item.image_url || item.image_url.startsWith('https://placehold.co/');
      if (replacement && isOldPlaceholder && item.image_url !== replacement) {
        updated = true;
        return { ...item, image_url: replacement };
      }
      return item;
    });

    if (updated) {
      localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(migrated));
    }
    return migrated;
  } catch (error) {
    return [...DUMMY_PORTFOLIOS];
  }
}

function saveDummyStore(items) {
  try {
    localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(items));
  } catch (error) {
    // Abaikan jika localStorage tidak tersedia
  }
}

function getSafeImageUrl(url) {
  return url && url.trim() !== '' ? url.trim() : PLACEHOLDER_IMAGE;
}

function attachImageFallback(imgElement) {
  imgElement.onerror = function () {
    this.onerror = null;
    this.src = PLACEHOLDER_IMAGE;
  };
}

// ============================================================================
// 4. LAPISAN DATA & AUTENTIKASI ASYNC (SIAP INTEGRASI SUPABASE)
// ============================================================================
async function fetchPortfolios() {
  // TODO: INTEGRASI SUPABASE — Ambil seluruh data portofolio dari tabel `portfolios`:
  // const { data, error } = await supabaseClient
  //   .from('portfolios')
  //   .select('*')
  //   .order('created_at', { ascending: false });
  // if (error) throw error;
  // return data;

  return loadDummyStore().sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}

async function createPortfolioItem(newItem) {
  // TODO: INTEGRASI SUPABASE — Simpan data baru ke tabel `portfolios`:
  // const { data, error } = await supabaseClient
  //   .from('portfolios')
  //   .insert([newItem])
  //   .select();
  // if (error) throw error;
  // return data[0];

  const items = loadDummyStore();
  const created = {
    id:
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `dummy-${Date.now()}`,
    title: newItem.title,
    category: newItem.category,
    image_url: newItem.image_url || '',
    summary: newItem.summary,
    content: newItem.content,
    created_at: new Date().toISOString(),
  };

  items.unshift(created);
  saveDummyStore(items);
  return created;
}

async function deletePortfolioItem(id) {
  // TODO: INTEGRASI SUPABASE — Hapus data berdasarkan `id` pada tabel `portfolios`:
  // const { error } = await supabaseClient
  //   .from('portfolios')
  //   .delete()
  //   .eq('id', id);
  // if (error) throw error;

  const items = loadDummyStore().filter((item) => item.id !== id);
  saveDummyStore(items);
}

async function checkAuthSession() {
  // TODO: INTEGRASI SUPABASE — Periksa sesi login aktif dari Supabase Auth:
  // const { data: { session }, error } = await supabaseClient.auth.getSession();
  // if (error) throw error;
  // return session;

  try {
    const raw = sessionStorage.getItem(STORAGE_AUTH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    return null;
  }
}

async function loginAdmin(email, password) {
  // TODO: INTEGRASI SUPABASE — Autentikasi admin menggunakan email & password:
  // const { data, error } = await supabaseClient.auth.signInWithPassword({
  //   email,
  //   password,
  // });
  // if (error) throw error;
  // return data.session;

  if (!email.trim() || !password.trim()) {
    throw new Error('Email dan password wajib diisi.');
  }

  const dummySession = {
    user: { email: email.trim() },
    loggedInAt: new Date().toISOString(),
  };

  try {
    sessionStorage.setItem(STORAGE_AUTH_KEY, JSON.stringify(dummySession));
  } catch (error) {
    // Abaikan jika sessionStorage tidak tersedia
  }

  return dummySession;
}

async function logoutAdmin() {
  // TODO: INTEGRASI SUPABASE — Akhiri sesi admin di Supabase Auth:
  // const { error } = await supabaseClient.auth.signOut();
  // if (error) throw error;

  try {
    sessionStorage.removeItem(STORAGE_AUTH_KEY);
  } catch (error) {
    // Abaikan jika sessionStorage tidak tersedia
  }
}

// ============================================================================
// 5. LOGIKA HALAMAN PUBLIK (index.html)
// ============================================================================
function openDetailModal(item) {
  const modal = document.getElementById('detail-modal');
  const modalImage = document.getElementById('modal-image');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalContent = document.getElementById('modal-content');

  if (!modal || !modalImage || !modalCategory || !modalTitle || !modalContent) {
    return;
  }

  attachImageFallback(modalImage);
  modalImage.src = getSafeImageUrl(item.image_url);
  modalImage.alt = item.title;
  modalCategory.textContent = item.category;
  modalTitle.textContent = item.title;
  modalContent.textContent = item.content;

  modal.classList.remove('hidden');
}

function closeDetailModal() {
  const modal = document.getElementById('detail-modal');
  if (modal) {
    modal.classList.add('hidden');
  }
}

function renderPortfolioGrid(items) {
  const grid = document.getElementById('portfolio-grid');
  const emptyState = document.getElementById('portfolio-empty');
  if (!grid) return;

  grid.innerHTML = '';

  if (!items || items.length === 0) {
    if (emptyState) emptyState.classList.remove('hidden');
    return;
  }

  if (emptyState) emptyState.classList.add('hidden');

  items.forEach((item) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'portfolio-card';

    const img = document.createElement('img');
    img.className = 'portfolio-card-img';
    img.alt = item.title;
    attachImageFallback(img);
    img.src = getSafeImageUrl(item.image_url);

    const body = document.createElement('div');
    body.className = 'portfolio-card-body';

    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = item.category;

    const title = document.createElement('h3');
    title.className = 'portfolio-card-title';
    title.textContent = item.title;

    const summary = document.createElement('p');
    summary.className = 'portfolio-card-summary';
    summary.textContent = item.summary;

    const cta = document.createElement('span');
    cta.className = 'portfolio-card-cta';
    cta.textContent = 'Intip Proses Kreatif \u2192';

    body.appendChild(badge);
    body.appendChild(title);
    body.appendChild(summary);
    body.appendChild(cta);
    card.appendChild(img);
    card.appendChild(body);

    card.addEventListener('click', () => openDetailModal(item));
    grid.appendChild(card);
  });
}

async function initPublicPage() {
  const portfolioGrid = document.getElementById('portfolio-grid');
  if (!portfolioGrid) return;

  const closeModalBtn = document.getElementById('close-modal-btn');
  const modalBackdrop = document.getElementById('modal-backdrop');

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeDetailModal);
  }
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', closeDetailModal);
  }

  document.addEventListener('keydown', (event) => {
    const modal = document.getElementById('detail-modal');
    if (event.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
      closeDetailModal();
    }
  });

  try {
    const items = await fetchPortfolios();
    renderPortfolioGrid(items);
  } catch (error) {
    console.error('Gagal memuat daftar portofolio:', error);
  }
}

// ============================================================================
// 6. LOGIKA HALAMAN ADMIN MINI CMS (admin.html)
// ============================================================================
function renderAdminContentList(items) {
  const listEl = document.getElementById('admin-content-list');
  const emptyEl = document.getElementById('admin-empty-state');
  if (!listEl) return;

  listEl.innerHTML = '';

  if (!items || items.length === 0) {
    if (emptyEl) emptyEl.classList.remove('hidden');
    return;
  }

  if (emptyEl) emptyEl.classList.add('hidden');

  items.forEach((item) => {
    const row = document.createElement('article');
    row.className = 'admin-item';

    const info = document.createElement('div');
    info.className = 'admin-item-info';

    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = item.category;

    const title = document.createElement('h3');
    title.className = 'admin-item-title';
    title.textContent = item.title;

    const summary = document.createElement('p');
    summary.className = 'admin-item-summary';
    summary.textContent = item.summary;

    info.appendChild(badge);
    info.appendChild(title);
    info.appendChild(summary);

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'btn-danger';
    deleteBtn.textContent = 'Hapus';
    deleteBtn.addEventListener('click', async () => {
      try {
        await deletePortfolioItem(item.id);
        const updatedItems = await fetchPortfolios();
        renderAdminContentList(updatedItems);
      } catch (error) {
        console.error('Gagal menghapus konten:', error);
      }
    });

    row.appendChild(info);
    row.appendChild(deleteBtn);
    listEl.appendChild(row);
  });
}

async function updateAdminView() {
  const loginSection = document.getElementById('login-section');
  const cmsDashboard = document.getElementById('cms-dashboard');
  if (!loginSection || !cmsDashboard) return;

  const session = await checkAuthSession();

  if (session) {
    loginSection.classList.add('hidden');
    cmsDashboard.classList.remove('hidden');
    const items = await fetchPortfolios();
    renderAdminContentList(items);
  } else {
    cmsDashboard.classList.add('hidden');
    loginSection.classList.remove('hidden');
  }
}

async function initAdminPage() {
  const loginSection = document.getElementById('login-section');
  const cmsDashboard = document.getElementById('cms-dashboard');
  if (!loginSection || !cmsDashboard) return;

  const loginForm = document.getElementById('login-form');
  const loginError = document.getElementById('login-error');
  const logoutBtn = document.getElementById('logout-btn');
  const addContentForm = document.getElementById('add-content-form');
  const formFeedback = document.getElementById('form-feedback');

  if (loginForm) {
    loginForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (loginError) loginError.classList.add('hidden');

      const emailInput = document.getElementById('login-email');
      const passwordInput = document.getElementById('login-password');
      const email = emailInput ? emailInput.value : '';
      const password = passwordInput ? passwordInput.value : '';

      try {
        await loginAdmin(email, password);
        loginForm.reset();
        await updateAdminView();
      } catch (error) {
        if (loginError) {
          loginError.textContent = error.message || 'Login gagal. Periksa kembali email dan password.';
          loginError.classList.remove('hidden');
        }
      }
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
      try {
        await logoutAdmin();
        await updateAdminView();
      } catch (error) {
        console.error('Gagal logout:', error);
      }
    });
  }

  if (addContentForm) {
    addContentForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (formFeedback) formFeedback.classList.add('hidden');

      const titleInput = document.getElementById('input-title');
      const categoryInput = document.getElementById('input-category');
      const imageUrlInput = document.getElementById('input-image-url');
      const summaryInput = document.getElementById('input-summary');
      const contentInput = document.getElementById('input-content');

      const payload = {
        title: titleInput ? titleInput.value.trim() : '',
        category: categoryInput ? categoryInput.value.trim() : '',
        image_url: imageUrlInput ? imageUrlInput.value.trim() : '',
        summary: summaryInput ? summaryInput.value.trim() : '',
        content: contentInput ? contentInput.value.trim() : '',
      };

      try {
        await createPortfolioItem(payload);
        addContentForm.reset();
        if (formFeedback) {
          formFeedback.textContent = 'Konten berhasil ditambahkan.';
          formFeedback.classList.remove('hidden');
        }
        const updatedItems = await fetchPortfolios();
        renderAdminContentList(updatedItems);
      } catch (error) {
        console.error('Gagal menambahkan konten:', error);
      }
    });
  }

  await updateAdminView();
}

// ============================================================================
// 7. INISIALISASI APLIKASI
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('portfolio-grid')) {
    initPublicPage();
  }

  if (document.getElementById('login-section') && document.getElementById('cms-dashboard')) {
    initAdminPage();
  }
});
