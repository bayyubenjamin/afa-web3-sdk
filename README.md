# AFA Web3 SDK

SDK (Software Development Kit) resmi untuk ekosistem **AFA Web3**. Library ini menyediakan akses mudah ke Smart Contract, ABI, React Hooks, dan layanan API backend yang digunakan dalam alat bantu Web3 AFA.

## ✨ Fitur Utama

- 🏗️ **Smart Contract ABIs**: Akses mudah ke ABI Diamond Identity, Celo Tap Game, dan Giveaway.
- 🎣 **Custom Web3 Hooks**: Hook siap pakai untuk integrasi MiniPay, Diamond Contract, Quest System, dan lainnya.
- 🌐 **Wagmi Config**: Konfigurasi standar untuk koneksi provider Web3.
- 🛠️ **API Services**: Abstraksi pemanggilan API ke backend (Supabase).
- 📦 **Multi-format**: Mendukung CommonJS (CJS) dan ES Modules (ESM).

## 🚀 Instalasi Lokal (Development)

Karena SDK ini masih dalam tahap pengembangan, Anda dapat menghubungkannya ke proyek utama menggunakan `npm link`.

1. **Di folder SDK (`afa-web3-sdk`):**
   ```bash
   npm link
   npm run dev

```

2. **Di folder Proyek Utama Anda:**
```bash
npm link afa-web3-sdk

```



## 📖 Cara Penggunaan

Setelah terhubung, Anda dapat mengimport fungsi apa pun langsung dari library:

### Menggunakan Hooks

```javascript
import { useMiniPay, useDiamondContract } from 'afa-web3-sdk';

const MyComponent = () => {
  const { address, connect } = useMiniPay();
  const { contract } = useDiamondContract();
  
  // Logika Anda di sini...
};

```

### Menggunakan ABI & Config

```javascript
import { AFAIdentityDiamondABI, wagmiConfig } from 'afa-web3-sdk';

console.log("Alamat Contract:", wagmiConfig);

```

## 🛠️ Pengembangan (Scripts)

* `npm run build`: Mem-build SDK ke folder `dist/`.
* `npm run dev`: Menjalankan build dalam mode watch (otomatis build saat ada perubahan file).

## 📂 Struktur Folder

* `src/contracts`: Berisi semua file JSON ABI.
* `src/hooks`: Custom React Hooks untuk logika Web3.
* `src/services`: Integrasi API backend.
* `src/index.js`: Entry point utama (Barrel file).

## ⚠️ Konfigurasi Environment

SDK ini memerlukan variabel environment berikut yang harus didefinisikan di **Aplikasi Utama** (bukan di dalam SDK):

```env
VITE_SUPABASE_URL=your_url
VITE_SUPABASE_ANON_KEY=your_key
VITE_DIAMOND_ADDRESS=your_contract_address

```

## 📦 Peer Dependencies

Pastikan aplikasi utama Anda sudah menginstal library berikut untuk menghindari konflik versi:

* `react` (v18+)
* `wagmi` (v2+)
* `viem` (v2+)
* `@supabase/supabase-js`
* `@web3modal/wagmi`

## 👤 Author

**Bayyu Benjamin**

## 📄 Lisensi

ISC License

```

---

### Langkah untuk Push ke GitHub:

Jika Anda belum membuat repo di GitHub, berikut urutan perintah terminalnya:

1.  **Buat repo baru di GitHub** (kosongkan saja, jangan centang README atau License).
2.  **Di terminal folder `afa-web3-sdk`:**
    ```bash
    # Inisialisasi jika belum
    git init

    # Tambahkan semua file
    git add .

    # Commit pertama
    git commit -m "feat: initial commit afa-web3-sdk"

    # Ganti branch ke main
    git branch -M main

    # Hubungkan ke repo GitHub Anda (Ganti URL-nya dengan punya Anda)
    git remote add origin https://github.com/username-anda/afa-web3-sdk.git

    # Push!
    git push -u origin main
    ```

Sekarang SDK Anda sudah tampil rapi di GitHub dengan dokumentasi yang jelas! 🚀

```
