# 📞 WhatsApp Contact Setup - QUICK GUIDE

## 📂 File Location
```
src/components/Contact.jsx  ← Edit nomor WhatsApp di sini
src/styles/Contact.css      ← Styling button
```

---

## ⚡ QUICK EDIT

### File: `src/components/Contact.jsx` - Line 5

**Temukan:**
```javascript
const whatsappNumber = "6281234567890";
```

**Ganti dengan nomor kamu:**
```javascript
const whatsappNumber = "628123456789"; // Nomor WhatsApp kamu
```

**Format:**
- Tanpa `+`
- Dengan kode negara (62 untuk Indonesia)
- Hanya angka, tanpa spasi

---

## 📋 Contoh Nomor

### Indonesia
```
Nomor HP: 0812 3456 7890
WhatsApp Format: 6281234567890
                 ↑ kode negara 62
```

### Lainnya
```
Malaysia: 60123456789
Singapura: 6581234567
Thailand: 6681234567
```

---

## 🧪 Test

```bash
1. Edit nomor di Contact.jsx (Line 5)
2. npm run dev
3. Scroll ke bawah → Contact section
4. Klik "💬 Hubungi via WhatsApp"
5. Harus buka WhatsApp dengan nomor kamu
```

---

## 🎨 Customize (Optional)

### Ubah Warna Button
File: `src/styles/Contact.css` - Line 21

```css
.whatsapp-btn {
  background: #25d366;    ← Ubah warna hijau
}

.whatsapp-btn:hover {
  background: #1faa4e;    ← Ubah warna saat hover
}
```

Warna putih WhatsApp: `#25d366`

### Ubah Pesan
File: `src/components/Contact.jsx` - Line 6

```javascript
const whatsappMessage = "Halo, saya tertarik dengan layanan Anda.";
// Ubah pesan sesuai keinginan
```

### Ubah Text Button
File: `src/components/Contact.jsx` - Line 34

```javascript
💬 Hubungi via WhatsApp
// Bisa diganti menjadi:
// Hubungi WhatsApp
// Chat dengan kami
// Kontak sekarang
```

---

## ✅ Checklist

- [ ] Edit nomor di Contact.jsx line 5
- [ ] Format: tanpa +, dengan kode negara
- [ ] Test link bekerja
- [ ] (Optional) Customize warna/pesan
- [ ] Done!

---

**Status:** ✅ Ready  
**Need help?** Baca `WHATSAPP_SETUP.md` untuk penjelasan lengkap
