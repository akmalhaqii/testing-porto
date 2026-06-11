/* =====================================================
   data/projects.js
   Tambah / hapus proyek cukup di sini.
   UI (Projects component) akan merender otomatis.

   Properti tiap proyek:
   - id       : string unik
   - emoji    : placeholder visual (ganti dengan imgUrl jika ada)
   - imgUrl   : (opsional) path ke gambar preview
   - category : 'web' | 'mobile' | 'ui'
   - tags     : array teknologi
   - title    : nama proyek
   - desc     : deskripsi singkat
   - demo     : URL live demo ('' jika belum ada)
   - repo     : URL GitHub repo ('' jika private)
   ===================================================== */

export const projects = [
  {
    id:       'ecommerce',
    emoji:    '🛒',
    category: 'web',
    tags:     ['React', 'Node.js', 'MongoDB'],
    title:    'E-Commerce Platform',
    desc:     'Aplikasi toko online full-stack dengan fitur autentikasi pengguna, keranjang belanja, dan integrasi pembayaran Midtrans.',
    demo:     '#',
    repo:     'https://github.com/usernamekamu/ecommerce',
  },
  {
    id:       'food-delivery-ui',
    emoji:    '🎨',
    category: 'ui',
    tags:     ['Figma', 'UI/UX'],
    title:    'Desain Aplikasi Food Delivery',
    desc:     'Desain UI/UX aplikasi pemesanan makanan dengan riset pengguna, wireframe, dan prototipe interaktif di Figma.',
    demo:     '#',
    repo:     '',
  },
  {
    id:       'dashboard',
    emoji:    '📊',
    category: 'web',
    tags:     ['Python', 'Flask', 'Chart.js'],
    title:    'Dashboard Analitik Data',
    desc:     'Dashboard visualisasi data penjualan real-time menggunakan Python Flask sebagai backend dan Chart.js untuk grafik interaktif.',
    demo:     '#',
    repo:     'https://github.com/usernamekamu/dashboard',
  },
  {
    id:       'todo-app',
    emoji:    '📱',
    category: 'mobile',
    tags:     ['Flutter', 'Firebase'],
    title:    'Aplikasi To-Do List',
    desc:     'Aplikasi manajemen tugas cross-platform dengan Flutter, sinkronisasi cloud via Firebase, dan notifikasi pengingat.',
    demo:     '#',
    repo:     'https://github.com/usernamekamu/todo-flutter',
  },
];

/* Kategori untuk filter tabs */
export const categories = [
  { value: 'all', label: 'Semua' },
  { value: 'web', label: 'Web' },
  { value: 'mobile', label: 'Mobile' },
  { value: 'ui', label: 'UI/UX' },
];
