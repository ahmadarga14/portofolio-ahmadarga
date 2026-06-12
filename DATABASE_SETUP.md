# 📊 MySQL Database Setup - Login & Sign Up

Database untuk fitur login dan sign up website kursus online.

**Database Name:** `kursus_online`  
**Engine:** InnoDB  
**Charset:** utf8mb4

---

## 📁 Files

### 1. **DB_kursus_online.sql**
Database schema lengkap dengan 5 tabel:
- `users` - User accounts
- `user_profiles` - Profile tambahan
- `roles` - Role/permission definitions
- `user_roles` - User to role mapping
- `login_history` - Login activity tracking

Includes: Default roles, test data

### 2. **QUERY_SIAP_PAKAI.sql**
20 ready-to-use queries untuk:
- Sign Up
- Login
- Profile management
- Role assignment
- Login history
- Admin operations

---

## 🚀 Quick Start

### 1. Import Database
```bash
# Buka MySQL Workbench / phpMyAdmin
# File → Open SQL Script → DB_kursus_online.sql
# Execute / Run
# Done! Database siap pakai ✅
```

### 2. Verify Database
```sql
USE kursus_online;
SHOW TABLES;           -- Lihat 5 tabel
SELECT * FROM users;   -- Lihat test users
```

### 3. Test Queries
```sql
-- Ambil dari QUERY_SIAP_PAKAI.sql
-- Copy-paste langsung ke SQL editor
-- Replace parameters dengan nilai asli
```

---

## 📋 Tables

### users
```
id (PK)       | INT, auto increment
username      | VARCHAR(50), UNIQUE
email         | VARCHAR(100), UNIQUE
password      | VARCHAR(255)
full_name     | VARCHAR(100)
status        | ENUM (active, inactive, banned)
created_at    | TIMESTAMP
updated_at    | TIMESTAMP
last_login    | TIMESTAMP
```

### user_profiles
```
id (PK)       | INT
user_id (FK)  | INT, UNIQUE
phone         | VARCHAR(20)
address       | TEXT
city          | VARCHAR(50)
country       | VARCHAR(50)
bio           | TEXT
created_at    | TIMESTAMP
updated_at    | TIMESTAMP
```

### roles
```
id (PK)       | INT
role_name     | VARCHAR(50), UNIQUE
description   | TEXT
created_at    | TIMESTAMP
```

### user_roles
```
id (PK)       | INT
user_id (FK)  | INT
role_id (FK)  | INT
assigned_at   | TIMESTAMP
UNIQUE(user_id, role_id)
```

### login_history
```
id (PK)       | INT
user_id (FK)  | INT
login_time    | TIMESTAMP
logout_time   | TIMESTAMP
ip_address    | VARCHAR(45)
user_agent    | VARCHAR(255)
status        | ENUM (success, failed)
```

---

## 🔑 Key Queries

### Sign Up
```sql
-- Check username exists
SELECT COUNT(*) FROM users WHERE username = 'user';

-- Check email exists
SELECT COUNT(*) FROM users WHERE email = 'user@email.com';

-- Insert new user
INSERT INTO users (username, email, password, full_name, status) 
VALUES ('user', 'user@email.com', 'password', 'Full Name', 'active');
```

### Login
```sql
-- Verify login
SELECT id, username, email, full_name 
FROM users 
WHERE username = 'user' AND password = 'pwd' AND status = 'active';

-- Update last login
UPDATE users SET last_login = NOW() WHERE id = 1;

-- Record login
INSERT INTO login_history (user_id, ip_address, user_agent, status) 
VALUES (1, '192.168.1.1', 'Mozilla/5.0', 'success');
```

### Get Profile
```sql
SELECT 
    u.id, u.username, u.email, u.full_name, u.status,
    GROUP_CONCAT(r.role_name) as roles
FROM users u
LEFT JOIN user_roles ur ON u.id = ur.user_id
LEFT JOIN roles r ON ur.role_id = r.id
WHERE u.id = 1
GROUP BY u.id;
```

---

## 📝 Test Data

```
Username: admin
Email: admin@kursus.com
Password: demo123

Username: instructor1
Email: instructor@kursus.com
Password: demo123

Username: student1
Email: student@kursus.com
Password: demo123
```

---

## ⚙️ Configuration

### MySQL Connection
```javascript
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'your_password',
  database: 'kursus_online'
});
```

### Node.js Sign Up Example
```javascript
app.post('/api/signup', async (req, res) => {
  const { username, email, password, full_name } = req.body;
  
  try {
    // Check username
    const [existing] = await pool.query(
      'SELECT id FROM users WHERE username = ?', 
      [username]
    );
    
    if (existing.length > 0) {
      return res.status(400).json({ error: 'Username sudah ada' });
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Insert user
    await pool.query(
      'INSERT INTO users (username, email, password, full_name, status) VALUES (?, ?, ?, ?, ?)',
      [username, email, hashedPassword, full_name, 'active']
    );
    
    res.json({ message: 'Sign up berhasil' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

### Node.js Login Example
```javascript
app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  
  try {
    const [users] = await pool.query(
      'SELECT id, username, email, full_name, password FROM users WHERE username = ? AND status = ?',
      [username, 'active']
    );
    
    if (users.length === 0) {
      return res.status(401).json({ error: 'Username atau password salah' });
    }
    
    const user = users[0];
    const validPassword = await bcrypt.compare(password, user.password);
    
    if (!validPassword) {
      return res.status(401).json({ error: 'Username atau password salah' });
    }
    
    // Update last login
    await pool.query('UPDATE users SET last_login = NOW() WHERE id = ?', [user.id]);
    
    // Create JWT
    const token = jwt.sign({ userId: user.id }, 'secret_key', { expiresIn: '24h' });
    
    res.json({ token, user: { id: user.id, username: user.username, email: user.email } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

---

## 🔒 Security Checklist

- [ ] Password hashing dengan bcrypt (jangan plain text)
- [ ] Gunakan prepared statements (parameter ?)
- [ ] Input validation di backend
- [ ] JWT token untuk API auth
- [ ] HTTPS enforcement
- [ ] Rate limiting pada login
- [ ] Email verification
- [ ] 2FA (optional)

---

## 📚 Lebih Lanjut

Lihat dokumentasi di session files:
- QUERY_GUIDE.md - Detailed explanation
- QUICK_REFERENCE.md - Cheat sheet
- README_DATABASE.md - Setup guide

---

**Created:** 2026-02-26  
**Status:** Ready to use ✅
