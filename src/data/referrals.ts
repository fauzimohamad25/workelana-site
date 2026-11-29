/**
 * Rekomendasi Workelana: roles shown first on the jobs page and posted to Discord on push.
 * `url` is the referral link. `checked` is the date eligibility was last verified (YYYY-MM-DD).
 * Facts (pay, requirements, payout) are copied from the source page; `text` is an Indonesian paraphrase.
 * `track` groups roles for the filter on the jobs page.
 */
export type Track = 'pemula' | 'kreatif' | 'teknis';

export const tracks: Record<Track, string> = {
  pemula: 'Tanpa keahlian khusus',
  kreatif: 'Kreatif',
  teknis: 'Teknis',
};

export const referrals: { company: string; role: string; rate: string; text: string; url: string; track: Track; payout?: string; checked: string }[] = [
  {
    company: 'Mercor',
    role: 'Generalist for Queries Testing Vision',
    rate: '$35/jam',
    text: 'Membuat soal visual dari 1–5 foto, lengkap dengan satu jawaban pasti. Tidak perlu keahlian khusus. Satu tugas sekitar 6 jam.',
    url: 'https://t.mercor.com/8wa1w',
    track: 'pemula',
    payout: 'Dibayar mingguan via Stripe atau Wise',
    checked: '2026-11-29',
  },
  {
    company: 'Mercor',
    role: 'Creative & Media Expert',
    rate: '$80–$90/jam',
    text: 'Menulis brief kreatif, membuat karya acuan, lalu menilai hasil karya AI. Untuk desainer, videografer, atau praktisi iklan dan PR dengan pengalaman 5+ tahun dan portfolio.',
    url: 'https://t.mercor.com/zBE6j',
    track: 'kreatif',
    payout: 'Dibayar mingguan via Stripe atau Wise',
    checked: '2026-11-29',
  },
  {
    company: 'Mercor',
    role: 'Cybersecurity & Reverse Engineering',
    rate: '$40–$140/jam',
    text: 'Mengerjakan dan menarasikan tugas developer di Mac sendiri. Wajib punya Mac dengan macOS 15+, pengalaman coding 2–3 tahun atau sedang S2. Sekitar 10–20 jam per minggu.',
    url: 'https://t.mercor.com/AMTECr',
    track: 'teknis',
    payout: 'Dibayar mingguan via Stripe atau Wise',
    checked: '2026-11-29',
  },
  {
    company: 'Turing',
    role: 'Image Editing QA',
    rate: 'Per tugas',
    text: 'Memeriksa hasil edit foto untuk melatih AI image editing. Untuk retoucher atau art director dengan pengalaman 3+ tahun dan Photoshop. Kontrak proyek sekitar 7 minggu.',
    url: 'https://work.turing.com/r/zjYDSR-40Y',
    track: 'kreatif',
    checked: '2026-11-29',
  },
  {
    company: 'Turing',
    role: 'Digital Imaging Specialist / Digital Artist',
    rate: 'Per tugas',
    text: 'Mengedit dan membuat aset visual 2D dan 3D sesuai brief. Pengalaman 2+ tahun dan portfolio. Bisa part-time 25–30 jam per minggu, kontrak 8–10 minggu.',
    url: 'https://work.turing.com/r/ATGdduCJlm',
    track: 'kreatif',
    payout: 'Dibayar dalam USD',
    checked: '2026-11-29',
  },
  {
    company: 'Turing',
    role: 'Cybersecurity Expert',
    rate: 'Belum disebut',
    text: 'Melabeli dan menginvestigasi data keamanan siber untuk AI. Untuk lulusan S1/S2 security atau ilmu komputer, termasuk pengalaman CTF atau bug bounty. Kontrak full-time.',
    url: 'https://work.turing.com/r/Sk9rrVIxmI',
    track: 'teknis',
    checked: '2026-11-29',
  },
  {
    company: 'Turing',
    role: 'Senior Cybersecurity Expert',
    rate: 'Belum disebut',
    text: 'Menangani kasus keamanan yang sulit dan me-review kerja analis junior. Pengalaman 5–8 tahun dan pernah memimpin atau me-review tim. Kontrak full-time 6–12 bulan.',
    url: 'https://work.turing.com/r/fSNaO0WM0R',
    track: 'teknis',
    checked: '2026-11-29',
  },
];

/** Platforms whose referral link opens a list of roles rather than one role. */
export const referralBoards = [
  {
    company: 'micro1',
    label: 'Lihat semua lowongan micro1',
    url: 'https://refer.micro1.ai/referral/jobs?referralCode=f97c8a5c-3b81-4061-a194-b086ffd03467&utm_source=referral&utm_medium=share&utm_campaign=job_referral',
  },
];
