# 💬 WhatsApp Contact Link - Setup Guide

## 📍 Lokasi File

**File yang diupdate:**
```
src/components/Contact.jsx       ← Tambah WhatsApp button & fungsi
src/styles/Contact.css           ← Tambah styling untuk button
```

---

## 🔧 CARA MENGEDIT NOMOR WHATSAPP

### Step 1: Buka File Contact.jsx
```
Lokasi: src/components/Contact.jsx
```

### Step 2: Cari Baris Ini (Line 4-5)
```javascript
// ⚙️ EDIT NOMOR WHATSAPP DISINI
const whatsappNumber = "6281234567890"; // Ganti dengan nomor WhatsApp kamu
```

### Step 3: Ganti Nomor
```javascript
// ❌ SALAH (dengan +)
const whatsappNumber = "+6281234567890";

// ✅ BENAR (tanpa +, langsung kode negara)
const whatsappNumber = "6281234567890";

// Contoh:
// Indonesia: 6281234567890 (kode negara 62)
// Malaysia: 60123456789 (kode negara 60)
// Singapura: 6581234567 (kode negara 65)
```

---

## 📋 Format Nomor WhatsApp

### Indonesia (Contoh)
```
Nomor: 0812 3456 7890
Format WhatsApp: 6281234567890

Cara: Hilangkan 0 depan, tambah 62
0812 3456 7890  →  6281234567890
```

### Malaysia (Contoh)
```
Nomor: 012 345 6789
Format WhatsApp: 60123456789
```

### Singapura (Contoh)
```
Nomor: 8123 4567
Format WhatsApp: 6581234567
```

---

## 🔨 Cara Kerja

### Saat Button Diklik:
```javascript
const handleWhatsApp = () => {
  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
  window.open(url, '_blank');
}
```

1. Membuka WhatsApp dengan nomor yang di-set
2. Pesan default: "Halo, saya tertarik dengan layanan Anda."
3. Buka di tab/window baru

---

## ✏️ Mengubah Pesan Default (Optional)

Jika ingin ubah pesan yang ditampilkan:

### File: src/components/Contact.jsx (Line 6)
```javascript
const whatsappMessage = "Halo, saya tertarik dengan layanan Anda.";

// Ganti dengan pesan custom:
const whatsappMessage = "Saya ingin konsultasi";
const whatsappMessage = "Berapa harga paketnya?";
const whatsappMessage = "Saya tertarik mendaftar kursus";
```

---

## 🎨 Styling Button

### File: src/styles/Contact.css

```css
.whatsapp-btn {
  background: #25d366;        ← Warna hijau WhatsApp
  color: white;
  padding: 10px 15px;
  border: none;
  border-radius: 5px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  margin-top: 10px;
}

.whatsapp-btn:hover {
  background: #1faa4e;        ← Warna hijau lebih gelap saat hover
}
```

Kalau ingin ubah:
- Warna: Ubah `background: #25d366`
- Size: Ubah `padding: 10px 15px` dan `font-size: 13px`
- Border: Ubah `border-radius: 5px`

---

## 📱 Responsive Design

### Desktop
- Button inline dengan padding normal
- Full text visible

### Tablet & Mobile
```css
@media screen and (max-width: 768px) {
  .whatsapp-btn {
    display: block;    ← Full width
    width: 100%;
    padding: 12px;
  }
}
```

---

## 🧪 Test

### Cara Test:
1. Edit nomor di Contact.jsx
2. Jalankan: `npm run dev`
3. Scroll ke bawah halaman ke section "Contact"
4. Klik button "💬 Hubungi via WhatsApp"
5. Akan membuka WhatsApp dengan nomor yang sudah di-set

---

## 🔗 Link Format

Saat diklik, akan generate link:
```
https://wa.me/6281234567890?text=Halo, saya tertarik dengan layanan Anda.
```

**Penjelasan:**
- `wa.me/` - Redirect ke WhatsApp
- `6281234567890` - Nomor tujuan
- `?text=...` - Pesan yang akan di-kirim

---

## 📝 Checklist

- [ ] Buka src/components/Contact.jsx
- [ ] Cari `whatsappNumber`
- [ ] Ganti dengan nomor WhatsApp kamu
- [ ] Format: tanpa +, dengan kode negara (62 untuk Indonesia)
- [ ] (Optional) Ubah pesan di `whatsappMessage`
- [ ] (Optional) Ubah styling di src/styles/Contact.css
- [ ] Test dengan `npm run dev`
- [ ] Klik button "💬 Hubungi via WhatsApp"
- [ ] Verify link terbuka di WhatsApp

---

## 🆘 Troubleshooting

### Link tidak bekerja
```
→ Pastikan format nomor benar (tanpa +, dengan kode negara)
→ Pastikan tidak ada spasi di nomor
→ Test di: wa.me/6281234567890
```

### Pesan tidak muncul
```
→ Pastikan tidak ada special character di pesan
→ Cek tanda kutip ada dua (opening & closing)
```

### Button tidak terlihat
```
→ Scroll ke bawah halaman ke section Contact
→ Check file Contact.css sudah diupdate
→ Reload halaman (Ctrl+R atau Cmd+R)
```

---

## 💡 Tips

1. **Simpan nomor dengan kode negara**
   - Indonesia: +62
   - Malaysia: +60
   - Singapura: +65

2. **Test dulu di browser** sebelum submit
3. **Nomor harus aktif di WhatsApp** supaya orang bisa kontak kamu
4. **Pesan bisa dikustomisasi** sesuai kebutuhan

---

## 📚 Example Code

```javascript
// ❌ SEBELUM (tanpa WhatsApp)
<div class="footer-section">
  <h3>Contact</h3>
  <p>Jl. Laksda Adisucipto Sleman Yogyakarta</p>
  <p>Kode Pos: 57365</p>
</div>

// ✅ SESUDAH (dengan WhatsApp)
<div class="footer-section">
  <h3>Contact</h3>
  <p>Jl. Laksda Adisucipto Sleman Yogyakarta</p>
  <p>Kode Pos: 57365</p>
  <button 
    onClick={handleWhatsApp}
    className="whatsapp-btn"
  >
    💬 Hubungi via WhatsApp
  </button>
</div>
```

---

**Status:** ✅ Ready to use

Tinggal ganti nomor, test, dan done! 🚀
