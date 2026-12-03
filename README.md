# Panduan Skill BRD & PRD untuk Asisten AI

Halaman panduan untuk dua *skill* asisten AI yang membantu menyusun dan mereview dokumen requirement:

- **brd-assistant**: menyusun Business Requirements Document (BRD) dalam 23 section, mengecek kelengkapan, dan memberi saran isi.
- **prd-assistant**: menyusun Product Requirements Document (PRD) dalam 6 bagian, dengan user story Given-When-Then yang terhubung ke requirement BRD.

Alurnya dua tahap dengan gate yang tetap dipegang orang: draf BRD → AI melengkapi ⇄ BP mengecek → sign-off BRD, lalu draf PRD → AI melengkapi ⇄ PO mengecek → approval BP.

## Isi repo

| File | Keterangan |
|---|---|
| `index.html` | Halaman panduan (satu file, tanpa dependensi selain Google Fonts) |
| `brd-assistant.zip` | Skill BRD, siap diunggah ke Claude, ChatGPT, Gemini, atau Copilot |
| `prd-assistant.zip` | Skill PRD |
| `apps-script/Code.gs` | Opsional, untuk menyajikan halaman lewat Google Apps Script |

## Lihat halaman

Buka lewat GitHub Pages: `https://<username>.github.io/brd-prd-skill-guide/` [TBD]

## Pembagian peran

Konsep alur BRD → PRD, aturan di kedua skill, dan semua keputusan isi berasal dari saya. Penulisan kode halaman dan demo interaktifnya dikerjakan dengan bantuan Claude AI.

---

Dibuat oleh Frankie Budi dengan bantuan Claude AI, 2026.
