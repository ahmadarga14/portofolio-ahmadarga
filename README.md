# Website Sederhana ReactJS

Website edukasi sederhana dengan fitur login dan sign up.

## Fitur yang Ditambahkan

### 1. Authentication System
- **Login Page** (`/login`) - Halaman untuk masuk dengan email dan password
- **Sign Up Page** (`/signup`) - Halaman untuk membuat akun baru
- **AuthContext** - Context untuk mengelola state authentication di seluruh aplikasi

### 2. Form Validation
- **Sign Up:**
  - Username validation (minimal 3 karakter, tidak boleh kosong)
  - Email validation (format email yang benar)
  - Password minimal 6 karakter
  - Password confirmation (harus cocok)

- **Login:**
  - Username dan password validation

### 3. Navigation
- Navbar terintegrasi dengan authentication state
- Tombol Login dan Sign Up untuk user yang belum login
- Tampilkan username dan tombol Logout untuk user yang sudah login
- Link ke halaman Home, Courses, Tutors, Partners, Contact

### 4. Data Storage
- Menggunakan localStorage untuk menyimpan data user
- Format: `users` array di localStorage untuk semua registered users
- Format: `currentUser` di localStorage untuk user yang sedang login

## Cara Menggunakan

### Dev Server
```bash
npm run dev
```
Server akan berjalan di `http://localhost:5173`

### Testing
1. **Sign Up:**
   - Navigasi ke `/signup`
   - Isi form dengan username (minimal 3 karakter), email, password (minimal 6 karakter)
   - Klik tombol "Daftar"
   - Otomatis akan login dan diarahkan ke home page

2. **Login:**
   - Navigasi ke `/login` atau klik tombol "Login" di navbar
   - Isi username dan password yang sudah terdaftar
   - Klik tombol "Masuk"
   - Akan diarahkan ke home page

3. **Logout:**
   - Klik tombol "Logout" di navbar
   - Data user akan dihapus dari localStorage

## File yang Ditambahkan/Diubah

### File Baru:
- `src/context/AuthContext.jsx` - Auth context provider dan hooks
- `src/pages/Signup.jsx` - Sign Up page component
- `src/styles/Login.css` - Styling untuk login page
- `src/styles/Signup.css` - Styling untuk signup page

### File yang Diubah:
- `src/App.jsx` - Setup React Router dan AuthProvider
- `src/pages/Login.jsx` - Update form menggunakan email
- `src/components/Navbar.jsx` - Integrasi dengan auth state
- `src/styles/Navbar.css` - Styling untuk logout button

## Build
```bash
npm run build
```

## Preview Build
```bash
npm run preview
```

## Catatan
- Authenticasi ini menggunakan localStorage (client-side only)
- Untuk production, gunakan backend API dengan proper security
- Password disimpan dalam plain text (hanya untuk demo)

