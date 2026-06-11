/* =====================================================
   data/skills.js
   Data progress bar per teknologi.
   Ubah `level` (0–100) untuk update persentase.
   ===================================================== */

export const skillGroups = [
  {
    group: 'Frontend',
    skills: [
      { name: 'HTML & CSS',       level: 90 },
      { name: 'JavaScript',       level: 80 },
      { name: 'React.js',         level: 75 },
      { name: 'Figma / UI Design', level: 70 },
    ],
  },
  {
    group: 'Backend & Tools',
    skills: [
      { name: 'Python',                    level: 78 },
      { name: 'Node.js / Express',         level: 65 },
      { name: 'Git & GitHub',              level: 85 },
      { name: 'Database (MySQL/MongoDB)',  level: 68 },
    ],
  },
];

/* Badge skills untuk section About */
export const skillBadges = [
  'HTML5', 'CSS3', 'JavaScript', 'React.js',
  'Python', 'Git & GitHub', 'Figma', 'Tailwind CSS',
];
