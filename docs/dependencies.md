# Architecture Decision Record (ADR): Studi Kasus 1 - Dependency Hell

## 1. Masalah
- Service A membutuhkan `libX@1.x`
- Service B membutuhkan `libX@2.x` (breaking change)
- Keduanya harus berjalan bersamaan pada satu server host.

## 2. Strategi yang Dipilih: Isolasi Container
Masing-masing service dibungkus ke dalam image dan container Docker terpisah dengan `node_modules` independen.

```
[Host Server]
 ├── Container: service-a (Port 3001) ──> /app/node_modules/libX@1.x
 └── Container: service-b (Port 3002) ──> /app/node_modules/libX@2.x
```

## 3. Analisis Trade-off
- **Isolasi Container (Dipilih):** Bebas konflik versi 100%, siklus deploy independen. Trade-off: sedikit overhead RAM/disk untuk menjalankan dua container.
- **Monorepo Workspaces:** Berisiko terjadi konflik hoisting versi major jika konfigurasi tidak ketat.
- **Dependency Resolution / Overrides:** Tidak bisa dipakai karena `libX@1.x` dan `libX@2.x` memiliki breaking change.
