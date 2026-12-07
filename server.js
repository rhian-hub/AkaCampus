const express = require('express');
const cors = require('cors');
const db = require('./database.js');
const app = express();
app.use(cors());
app.use(express.json());

// ===== 1. AUTH =====
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = db.prepare("SELECT * FROM users WHERE email = ? AND password = ?").get(email, password);
  if (!user) return res.status(401).json({ error: "Mali email o password" });
  res.json({ success: true, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

// ===== 2. ADMIN STATS =====
app.get('/api/admin/stats', (req, res) => {
  res.json({
    totalSchools: db.prepare("SELECT COUNT(*) as c FROM schools").get().c,
    totalCourses: db.prepare("SELECT COUNT(*) as c FROM courses").get().c,
    totalUsers: db.prepare("SELECT COUNT(*) as c FROM users").get().c,
    totalTuitions: db.prepare("SELECT COUNT(*) as c FROM tuitions").get().c,
    totalScholarships: db.prepare("SELECT COUNT(*) as c FROM scholarships").get().c
  });
});

// ===== 3. SCHOOLS CRUD =====
app.get('/api/schools', (req, res) => {
  let sql = "SELECT * FROM schools WHERE 1=1";
  let params = [];
  if (req.query.search) { sql += " AND name LIKE ?"; params.push(`%${req.query.search}%`); }
  if (req.query.type) { sql += " AND type = ?"; params.push(req.query.type); }
  res.json(db.prepare(sql).all(...params));
});
app.get('/api/schools/:id', (req, res) => {
  const s = db.prepare("SELECT * FROM schools WHERE id = ?").get(req.params.id);
  if (!s) return res.status(404).json({ error: "Walang school" });
  s.courses = db.prepare("SELECT * FROM courses WHERE schoolId = ?").all(s.id);
  s.tuitions = db.prepare("SELECT * FROM tuitions WHERE schoolId = ?").all(s.id);
  s.admissions = db.prepare("SELECT * FROM admissions WHERE schoolId = ?").all(s.id);
  s.scholarships = db.prepare("SELECT * FROM scholarships WHERE schoolId = ?").all(s.id);
  res.json(s);
});
app.post('/api/schools', (req, res) => {
  const { name, address, lat, lng, type, contact, description } = req.body;
  if (!name) return res.status(400).json({ error: "Kailangan ng name" });
  const info = db.prepare("INSERT INTO schools (name, address, lat, lng, type, contact, description) VALUES (?,?,?,?,?,?,?)").run(name, address || "", lat || 0, lng || 0, type || "Private", contact || "", description || "");
  res.json({ success: true, school: { id: info.lastInsertRowid, ...req.body } });
});
app.put('/api/schools/:id', (req, res) => {
  const old = db.prepare("SELECT * FROM schools WHERE id = ?").get(req.params.id);
  if (!old) return res.status(404).json({ error: "Walang school" });
  const n = { ...old, ...req.body };
  db.prepare("UPDATE schools SET name=?, address=?, lat=?, lng=?, type=?, contact=?, description=? WHERE id=?").run(n.name, n.address, n.lat, n.lng, n.type, n.contact, n.description, req.params.id);
  res.json({ success: true, school: n });
});
app.delete('/api/schools/:id', (req, res) => {
  db.prepare("DELETE FROM schools WHERE id = ?").run(req.params.id);
  res.json({ success: true, message: "Na-delete na school" });
});

// ===== 4. COURSES CRUD =====
app.get('/api/courses', (req, res) => {
  let sql = "SELECT * FROM courses WHERE 1=1";
  let params = [];
  if (req.query.schoolId) { sql += " AND schoolId = ?"; params.push(req.query.schoolId); }
  res.json(db.prepare(sql).all(...params));
});
app.post('/api/courses', (req, res) => {
  const { schoolId, name, years, subjects } = req.body;
  if (!name || !schoolId) return res.status(400).json({ error: "Kailangan ng name at schoolId" });
  const info = db.prepare("INSERT INTO courses (schoolId, name, years, subjects) VALUES (?,?,?,?)").run(schoolId, name, years || 4, subjects || "");
  res.json({ success: true, course: { id: info.lastInsertRowid, ...req.body } });
});
app.put('/api/courses/:id', (req, res) => {
  const old = db.prepare("SELECT * FROM courses WHERE id = ?").get(req.params.id);
  if (!old) return res.status(404).json({ error: "Walang course" });
  const n = { ...old, ...req.body };
  db.prepare("UPDATE courses SET schoolId=?, name=?, years=?, subjects=? WHERE id=?").run(n.schoolId, n.name, n.years, n.subjects, req.params.id);
  res.json({ success: true, course: n });
});
app.delete('/api/courses/:id', (req, res) => {
  db.prepare("DELETE FROM courses WHERE id = ?").run(req.params.id);
  res.json({ success: true });
});

// ===== 5. TUITIONS + ADMISSIONS =====
app.get('/api/tuitions', (req, res) => {
  let sql = "SELECT * FROM tuitions WHERE 1=1"; let params = [];
  if (req.query.schoolId) { sql += " AND schoolId = ?"; params.push(req.query.schoolId); }
  res.json(db.prepare(sql).all(...params));
});
app.post('/api/tuitions', (req, res) => {
  const { schoolId, courseId, tuitionPerSem, miscFee } = req.body;
  const total = (tuitionPerSem || 0) + (miscFee || 0);
  const info = db.prepare("INSERT INTO tuitions (schoolId, courseId, tuitionPerSem, miscFee, total) VALUES (?,?,?,?,?)").run(schoolId, courseId, tuitionPerSem || 0, miscFee || 0, total);
  res.json({ success: true, tuition: { id: info.lastInsertRowid, ...req.body, total } });
});
app.put('/api/tuitions/:id', (req, res) => {
  const old = db.prepare("SELECT * FROM tuitions WHERE id = ?").get(req.params.id);
  if (!old) return res.status(404).json({ error: "Walang tuition" });
  const n = { ...old, ...req.body };
  n.total = (n.tuitionPerSem || 0) + (n.miscFee || 0);
  db.prepare("UPDATE tuitions SET schoolId=?, courseId=?, tuitionPerSem=?, miscFee=?, total=? WHERE id=?").run(n.schoolId, n.courseId, n.tuitionPerSem, n.miscFee, n.total, req.params.id);
  res.json({ success: true, tuition: n });
});
app.delete('/api/tuitions/:id', (req, res) => {
  db.prepare("DELETE FROM tuitions WHERE id = ?").run(req.params.id);
  res.json({ success: true });
});

app.get('/api/admissions', (req, res) => {
  let sql = "SELECT * FROM admissions WHERE 1=1"; let params = [];
  if (req.query.schoolId) { sql += " AND schoolId = ?"; params.push(req.query.schoolId); }
  res.json(db.prepare(sql).all(...params));
});
app.post('/api/admissions', (req, res) => {
  const { schoolId, requirements } = req.body;
  const info = db.prepare("INSERT INTO admissions (schoolId, requirements) VALUES (?,?)").run(schoolId, requirements || "");
  res.json({ success: true, admission: { id: info.lastInsertRowid, ...req.body } });
});

// ===== 6. SCHOLARSHIPS + COMPARE + FEE CALCULATOR =====
app.get('/api/scholarships', (req, res) => {
  let sql = "SELECT * FROM scholarships WHERE 1=1"; let params = [];
  if (req.query.schoolId) { sql += " AND schoolId = ?"; params.push(req.query.schoolId); }
  res.json(db.prepare(sql).all(...params));
});
app.post('/api/scholarships', (req, res) => {
  const { schoolId, name, discount, requirements } = req.body;
  const info = db.prepare("INSERT INTO scholarships (schoolId, name, discount, requirements) VALUES (?,?,?,?)").run(schoolId, name, discount || "", requirements || "");
  res.json({ success: true, scholarship: { id: info.lastInsertRowid, ...req.body } });
});
app.post('/api/calculate-fee', (req, res) => {
  const { tuitionPerSem, miscFee, sems = 2, scholarshipDiscount = 0 } = req.body;
  const perSem = (tuitionPerSem || 0) + (miscFee || 0);
  const totalYear = perSem * sems;
  const discountAmount = totalYear * (scholarshipDiscount / 100);
  res.json({ perSem, totalYear, discountAmount, final: totalYear - discountAmount });
});
app.get('/api/compare', (req, res) => {
  const { a, b } = req.query;
  res.json({
    schoolA: db.prepare("SELECT * FROM schools WHERE id = ?").get(a),
    schoolB: db.prepare("SELECT * FROM schools WHERE id = ?").get(b),
    tuitionA: db.prepare("SELECT * FROM tuitions WHERE schoolId = ?").all(a),
    tuitionB: db.prepare("SELECT * FROM tuitions WHERE schoolId = ?").all(b)
  });
});

// ===== 7. USERS =====
app.get('/api/users', (req, res) => {
  res.json(db.prepare("SELECT id, name, email, role FROM users").all());
});
app.post('/api/users', (req, res) => {
  const { name, email, password, role } = req.body;
  if (!email || !password) return res.status(400).json({ error: "Kailangan email at password" });
  const exist = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
  if (exist) return res.status(400).json({ error: "Email gamit na" });
  const info = db.prepare("INSERT INTO users (name, email, password, role) VALUES (?,?,?,?)").run(name || "", email, password, role || "user");
  res.json({ success: true, user: { id: info.lastInsertRowid, name, email, role: role || "user" } });
});
app.delete('/api/users/:id', (req, res) => {
  db.prepare("DELETE FROM users WHERE id = ?").run(req.params.id);
  res.json({ success: true });
});

// DOWNLOAD DB - para ma-download ni admin yung aka-campus.db
app.get('/api/backup', (req, res) => {
  res.download('./aka-campus.db', 'aka-campus.db');
});

app.listen(5000, () => console.log("AKA-CAMPUS Backend (SQLite) http://localhost:5000"));