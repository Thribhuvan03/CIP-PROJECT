const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const DB_FILE = "db.json";

function readDB() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({ users: [] }, null, 2));
  }
  return JSON.parse(fs.readFileSync(DB_FILE));
}

function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// Test route
app.get("/", (req, res) => {
  res.send("Server running 🚀");
});

// REGISTER
app.post("/register", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.json({ success: false, message: "All fields required" });
  }

  const db = readDB();

  const exists = db.users.find(u => u.username === username);
  if (exists) {
    return res.json({ success: false, message: "User already exists" });
  }

  db.users.push({ username, password });
  writeDB(db);

  res.json({ success: true, message: "Registered successfully" });
});

// LOGIN
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const db = readDB();

  const user = db.users.find(
    u => u.username === username && u.password === password
  );

  if (!user) {
    return res.json({ success: false, message: "Invalid credentials" });
  }

  res.json({ success: true, message: "Login successful" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});