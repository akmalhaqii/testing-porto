/* =====================================================
   data/profile.js
   Konten teks semua section yang bersifat statis.
   Ubah file ini untuk update isi tanpa menyentuh UI.
   ===================================================== */

export const profile = {
  // Navbar
  logoInitials: 'AkmalHaqii',

  // Hero
  name:        'Muhammad Akmal Baihaqii',
  roles: [
    'Web Developer',
    'UI/UX Designer',
    'Problem Solver',
    'Mahasiswa Sistem Informasi',
  ],
  description:
    'Mahasiswa Teknik Informatika yang antusias dalam membangun produk digital ' +
    'yang fungsional, estetis, dan berpusat pada pengguna. Siap berkolaborasi ' +
    'dan terus belajar hal-hal baru.',

  // About
  university: 'Universitas Brawijaya',
  bio: [
    'Saya adalah mahasiswa semester 2 prodi Sistem Informasi di <strong>Universitas Brawijaya</strong>. ' +
    'Passion saya ada di bidang <em>web development</em> dan desain UI/UX. ',
  ],
  stats: [
    { value: '3', label: 'Proyek Selesai' },
    { value: '1+',  label: 'Tahun Belajar' },
    { value: '2',  label: 'Sertifikasi' },
  ],

  // Contact
  email:     'akmalhaqii@student.ub.ac.id',
  linkedin:  'https://linkedin.com/in/usernamekamu',
  github:    'https://github.com/usernamekamu',
  instagram: 'https://instagram.com/usernamekamu',

  // Footer
  year: new Date().getFullYear(),
};
