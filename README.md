# make.fun boost posts entry

Repository untuk satu entry make.fun boost-posts bounty: up to 4 postingan X milik aku, tiap satu me-respond post make.fun di x.com/makefunai (quote atau reply langsung), dari satu akun publik, plus like di tiap post make.fun yang dijawab. Score = 2 x repost + 2 x quote + like, dari tiap postingan.

File ini cuma menjelaskan repo; yang dimasukkan ke house adalah `POSTS.json` dan `main.ts`.

## Run

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

Program copy `POSTS.json` dari root repo ke `out/POSTS.json`, exit 0, tanpa jaringan.

## Isi

- `main.ts` — program (Node 22, stdlib only)
- `POSTS.json` — daftar alamat postingan (ganti placeholder dengan postingan sendiri)
- `LICENSE` — MIT, 2026, jepehhh
