const express = require('express');
const Routes = require('./routes/route');
const app = express();
const cors = require('cors');
const firebird = require('node-firebird');

const dbOptions = {
  host: '127.0.0.1',
  port: 3050,
  database: 'C:\\security2\\security2.fdb',
  user: 'SYSDBA',
  password: 'masterkey',
  lowercase_keys: false,
  role: null
};

let db;

firebird.attach(dbOptions, (err, database) => {
  if (err) {
    console.error('Не удалось подключиться к Firebird:', err);
    process.exit(1);
  }
  db = database;
  console.log('Подключено к Firebird');
});

app.use((req, res, next) => {
  req.db = db;
  next();
});

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api', Routes);

app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  console.log('Headers:', req.headers);
  console.log('Body:', req.body);
  next();
});

const PORT = 3002;
app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});