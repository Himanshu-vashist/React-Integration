const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const fs = require('fs');

const app = express();
const PORT = 5000;


app.use(cors());
app.use(express.json());


const USERS_FILE = 'users.json';
let users = [];


if (fs.existsSync(USERS_FILE)) {
  const data = fs.readFileSync(USERS_FILE);
  users = JSON.parse(data);
}


function saveUsers() {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}


app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from the backend!' });
});

app.post('/api/signup', async (req, res) => {
  const { email, password } = req.body;

  const userExists = users.find(u => u.email === email);
  if (userExists) {
    return res.status(400).json({ error: 'User already exists' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = { email, password: hashedPassword };
  users.push(newUser);
  saveUsers();

  res.status(201).json({ message: 'User registered successfully' });
});


app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email);
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const passwordMatch = await bcrypt.compare(password, user.password);
  if (!passwordMatch) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  res.status(200).json({ message: 'Login successful' });
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
