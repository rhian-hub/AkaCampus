// database.js - Gamit node:sqlite
const { DatabaseSync } = require('node:sqlite');
const db = new DatabaseSync('aka-campus.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT UNIQUE,
    password TEXT,
    role TEXT DEFAULT 'user'
  );
  CREATE TABLE IF NOT EXISTS schools (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    address TEXT,
    lat REAL,
    lng REAL,
    type TEXT,
    contact TEXT,
    description TEXT
  );
  CREATE TABLE IF NOT EXISTS courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    schoolId INTEGER,
    name TEXT,
    years INTEGER,
    subjects TEXT
  );
  CREATE TABLE IF NOT EXISTS tuitions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    schoolId INTEGER,
    courseId INTEGER,
    tuitionPerSem INTEGER,
    miscFee INTEGER,
    total INTEGER
  );
  CREATE TABLE IF NOT EXISTS admissions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    schoolId INTEGER,
    requirements TEXT
  );
  CREATE TABLE IF NOT EXISTS scholarships (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    schoolId INTEGER,
    name TEXT,
    discount TEXT,
    requirements TEXT
  );
`);

const count = db.prepare("SELECT COUNT(*) as c FROM schools").get().c;
if (count === 0) {
  db.prepare("INSERT INTO users (name, email, password, role) VALUES (?,?,?,?)").run("Admin", "admin@aka.com", "admin123", "admin");
  db.prepare("INSERT INTO schools (name, address, lat, lng, type, contact, description) VALUES (?,?,?,?,?,?,?)").run("Aklan State University", "Banga, Aklan", 11.6366, 122.3286, "Public", "036-123-4567", "State University sa Banga");
  db.prepare("INSERT INTO schools (name, address, lat, lng, type, contact, description) VALUES (?,?,?,?,?,?,?)").run("Aklan Catholic College", "Kalibo, Aklan", 11.7106, 122.3641, "Private", "036-268-1234", "Catholic College sa Kalibo");
  db.prepare("INSERT INTO schools (name, address, lat, lng, type, contact, description) VALUES (?,?,?,?,?,?,?)").run("Northwestern Visayan Colleges", "Kalibo, Aklan", 11.7120, 122.3670, "Private", "036-268-5678", "NVC Kalibo");
  db.prepare("INSERT INTO courses (schoolId, name, years, subjects) VALUES (?,?,?,?)").run(1, "BS Information Technology", 4, "Intro to IT, Programming 1, Capstone 1, Capstone 2");
  db.prepare("INSERT INTO courses (schoolId, name, years, subjects) VALUES (?,?,?,?)").run(1, "BS Education", 4, "Gen Ed, Major, Practice Teaching, Internship");
  db.prepare("INSERT INTO courses (schoolId, name, years, subjects) VALUES (?,?,?,?)").run(2, "BS Nursing", 4, "Anatomy, Fundamentals, Clinical, Duty");
  db.prepare("INSERT INTO tuitions (schoolId, courseId, tuitionPerSem, miscFee, total) VALUES (?,?,?,?,?)").run(1, 1, 8000, 2500, 10500);
  db.prepare("INSERT INTO tuitions (schoolId, courseId, tuitionPerSem, miscFee, total) VALUES (?,?,?,?,?)").run(2, 3, 22000, 5000, 27000);
  db.prepare("INSERT INTO admissions (schoolId, requirements) VALUES (?,?)").run(1, "Form 138, Birth Certificate, 2x2 Picture, Good Moral");
  db.prepare("INSERT INTO admissions (schoolId, requirements) VALUES (?,?)").run(2, "Form 138, Birth Certificate, Entrance Exam");
  db.prepare("INSERT INTO scholarships (schoolId, name, discount, requirements) VALUES (?,?,?,?)").run(1, "CHED Scholarship", "100% Tuition", "GWA 1.75 and above");

}

module.exports = db;