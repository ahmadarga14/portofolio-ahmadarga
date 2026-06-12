# 🎯 QUICK START GUIDE

**Status:** ✅ Login & Sign Up Feature Complete  
**Frontend:** Fully functional with localStorage  
**Database:** MySQL schema ready to use

---

## 📂 Project Structure

```
website-sederhana-reactjs/
├── src/
│   ├── context/
│   │   └── AuthContext.jsx        ← Auth logic
│   ├── pages/
│   │   ├── Login.jsx              ← Login page
│   │   ├── Signup.jsx             ← Sign Up page
│   │   └── Home.jsx
│   ├── components/
│   │   └── Navbar.jsx             ← Auth integration
│   ├── styles/
│   │   ├── Login.css
│   │   ├── Signup.css
│   │   └── Navbar.css
│   └── App.jsx                    ← React Router setup
├── DB_kursus_online.sql           ← Database schema
├── QUERY_SIAP_PAKAI.sql           ← 20 ready queries
└── DATABASE_SETUP.md              ← Database guide
```

---

## 🚀 Step 1: Frontend (Already Done!)

### Start Development Server
```bash
npm run dev
```

### Test Signup
```
URL: http://localhost:5173/signup
Input: username, email, password, confirm password
Auto-login → Redirect home
Username shows in navbar ✅
```

### Test Login
```
URL: http://localhost:5173/login
Input: username, password
Verify username & password from localStorage
Redirect home
Logout button appears ✅
```

---

## 🗄️ Step 2: MySQL Database Setup

### Import Database
```bash
1. Buka MySQL Workbench / phpMyAdmin
2. File → Open SQL Script → DB_kursus_online.sql
3. Execute
4. Database created ✅
```

### Verify
```sql
USE kursus_online;
SHOW TABLES;              -- 5 tabel
SELECT * FROM users;      -- 3 test users
SELECT * FROM roles;      -- 4 default roles
```

### Test Queries
```sql
-- Copy dari QUERY_SIAP_PAKAI.sql
-- Paste ke SQL editor
-- Replace parameters & execute
```

---

## 🔧 Step 3: Backend Integration (Optional)

### Setup Node.js Server
```bash
npm install express mysql2 bcryptjs jsonwebtoken cors dotenv
```

### Create API Endpoints
```javascript
POST /api/signup   → Insert user, hash password
POST /api/login    → Verify credentials, return JWT
POST /api/logout   → Clear session
GET  /api/profile  → Get user info
```

### Use Queries from QUERY_SIAP_PAKAI.sql
```javascript
// Sign up query
INSERT INTO users (username, email, password, full_name, status)

// Login query
SELECT id, username, email, full_name FROM users 
WHERE username = ? AND password = ? AND status = 'active'

// Update last login
UPDATE users SET last_login = NOW() WHERE id = ?

// Record login
INSERT INTO login_history (user_id, ip_address, user_agent, status)
```

### Update React Frontend
```javascript
// AuthContext.jsx
const login = async (username, password) => {
  const response = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
  
  const data = await response.json();
  if (data.token) {
    localStorage.setItem('token', data.token);
    setCurrentUser(data.user);
    setIsLoggedIn(true);
  }
};
```

---

## 📋 File References

### Frontend Files
| File | Purpose |
|------|---------|
| src/context/AuthContext.jsx | Auth state management |
| src/pages/Login.jsx | Login form |
| src/pages/Signup.jsx | Sign up form |
| src/components/Navbar.jsx | Navigation with auth |
| src/App.jsx | Router setup |

### Database Files
| File | Purpose |
|------|---------|
| DB_kursus_online.sql | Database schema |
| QUERY_SIAP_PAKAI.sql | 20 ready queries |
| DATABASE_SETUP.md | Database guide |

### Main README
| File | Purpose |
|------|---------|
| README.md | Full documentation |

---

## 🎯 Test Scenarios

### Frontend Testing (No Backend)
```
✅ Navigate to /signup
✅ Fill form with valid data
✅ Auto-login after signup
✅ Username shows in navbar
✅ Logout button works
✅ Refresh page → Still logged in
✅ Clear localStorage → Logged out
```

### Database Testing (After Import)
```
✅ kursus_online database exists
✅ 5 tables created
✅ 4 default roles
✅ 3 test users
✅ Queries can be executed
✅ Foreign keys working
```

### Backend Testing (After Setup)
```
✅ /api/signup returns JWT
✅ /api/login verifies credentials
✅ /api/profile shows user info
✅ Password is hashed
✅ last_login is updated
✅ login_history is recorded
```

---

## 🔐 Security

### Frontend ✅
- Form validation
- Error handling
- User feedback
- localStorage persist

### Backend TODO
- [ ] bcrypt password hashing
- [ ] JWT authentication
- [ ] Rate limiting
- [ ] HTTPS only
- [ ] Input sanitization

---

## 📝 Test Credentials

```
Username: admin
Password: demo123

Username: instructor1
Password: demo123

Username: student1
Password: demo123
```

---

## 🚨 Important Notes

1. **Frontend:** Uses localStorage (client-side)
   - Good for demo/learning
   - Use backend + JWT for production

2. **Database:** Ready for production
   - Proper schema with constraints
   - Indexes for optimization
   - Foreign keys for integrity

3. **Passwords:** Demo uses plain text
   - Use bcrypt for production
   - Never store plain passwords

4. **API:** Not implemented yet
   - Create Node.js/Express server
   - Use queries from QUERY_SIAP_PAKAI.sql
   - Add security layers

---

## 📞 Troubleshooting

### "Database not found"
```
→ Import DB_kursus_online.sql
→ Check mysql is running
→ Verify database: SHOW DATABASES;
```

### "Query error"
```
→ Check table names
→ Verify column names
→ Use backticks for reserved words
→ Check data types
```

### "Cannot login"
```
→ Check username in database
→ Check password matches
→ Check status = 'active'
→ Check localStorage
```

---

## 🎊 Summary

**Frontend:** ✅ Done & Working  
**Database:** ✅ Schema Ready  
**Backend:** ⏳ Next Phase  

You can:
1. ✅ Test frontend login/signup
2. ✅ Import database schema
3. ✅ Copy queries for backend
4. ⏳ Build backend API (optional)

---

**Need help?** Check:
- DATABASE_SETUP.md (database)
- README.md (features)
- QUERY_SIAP_PAKAI.sql (queries)

**Created:** 2026-02-26  
**Status:** Ready to Use 🚀
