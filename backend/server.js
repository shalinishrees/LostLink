const dns = require('node:dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { rateLimit } = require('express-rate-limit');
require('dotenv').config();

const app = express();
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json({ limit: '32kb' }));

const User = mongoose.model('User', new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, unique: true, maxlength: 254 },
  password: { type: String, required: true, select: false }
}, { timestamps: true }));

const Item = mongoose.model('Item', new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 150 },
  category: { type: String, required: true, trim: true, maxlength: 100 },
  description: { type: String, required: true, trim: true, maxlength: 2000 },
  location: { type: String, required: true, trim: true, maxlength: 200 },
  date: { type: Date, required: true },
  contact: { type: String, required: true, trim: true, maxlength: 200 },
  type: { type: String, required: true, enum: ['Lost', 'Found'] },
  status: { type: String, required: true, enum: ['Open', 'Resolved'], default: 'Open' },
  reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true }
}, { timestamps: true }));

const secret = process.env.JWT_SECRET;
function session(user) {
  const token = jwt.sign({}, secret, {
    subject: String(user._id), expiresIn: '1d', algorithm: 'HS256'
  });
  return { token, user: { _id: user._id, name: user.name, email: user.email } };
}

function authenticate(req, res, next) {
  const match = /^Bearer (\S+)$/i.exec(req.get('authorization') || '');
  if (!match) return res.status(401).json({ message: 'Sign in to continue.' });
  try {
    req.userId = jwt.verify(match[1], secret, { algorithms: ['HS256'] }).sub;
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token.' });
  }
  next();
}

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  message: { message: 'Too many sign-in or registration attempts. Try again later.' }
});
app.use('/api/auth', authLimiter);

function credentials(body = {}) {
  const { email, password } = body ?? {};
  return {
    email: typeof email === 'string' ? email.trim().toLowerCase() : '',
    password: typeof password === 'string' ? password : ''
  };
}

app.post('/api/auth/register', async (req, res) => {
  const { email, password } = credentials(req.body);
  const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
  if (!name || name.length > 100 || email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      password.length < 8 || Buffer.byteLength(password) > 72) {
    return res.status(400).json({ message: 'Enter a valid name, email and password (at least 8 characters, maximum 72 bytes).' });
  }
  const user = await User.create({ name, email, password: await bcrypt.hash(password, 12) });
  res.status(201).json(session(user));
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = credentials(req.body);
  if (!email || !password || Buffer.byteLength(password) > 72) {
    return res.status(400).json({ message: 'Enter a valid email and password.' });
  }
  const user = await User.findOne({ email }).select('+password');
  if (!user || !await bcrypt.compare(password, user.password)) {
    return res.status(401).json({ message: 'Incorrect email or password.' });
  }
  res.json(session(user));
});

const editableFields = ['title', 'category', 'description', 'location', 'date', 'contact', 'type', 'status'];

function itemFields(body = {}) {
  body = body ?? {};
  const fields = editableFields.filter(field => Object.hasOwn(body, field));
  if (fields.some(field => typeof body[field] !== 'string')) {
    throw Object.assign(new Error('Report fields must be strings.'), { status: 400 });
  }
  return Object.fromEntries(fields.map(field => [field, body[field].trim()]));
}

const items = express.Router();
app.use('/api/items', items);
items.param('id', (req, res, next, id) => {
  if (!mongoose.isObjectIdOrHexString(id)) {
    return res.status(400).json({ message: 'Invalid item ID.' });
  }
  next();
});

items.get('/', async (_req, res) => {
  res.json(await Item.find().sort({ createdAt: -1 }));
});

items.post('/', authenticate, async (req, res) => {
  const item = await Item.create({ ...itemFields(req.body), reportedBy: req.userId });
  res.status(201).json(item);
});

items.get('/my-reports', authenticate, async (req, res) => {
  res.json(await Item.find({ reportedBy: req.userId }).sort({ createdAt: -1 }));
});

function itemMissing(res) {
  return res.status(404).json({ message: 'Item not found.' });
}

items.get('/:id', async (req, res) => {
  const item = await Item.findById(req.params.id);
  if (!item) return itemMissing(res);
  res.json(item);
});

items.put('/:id', authenticate, async (req, res) => {
  const changes = itemFields(req.body);
  if (!Object.keys(changes).length) {
    return res.status(400).json({ message: 'Provide at least one report field.' });
  }
  const item = await Item.findOneAndUpdate(
    { _id: req.params.id, reportedBy: req.userId },
    { $set: changes },
    { new: true, runValidators: true }
  );
  if (!item) return itemMissing(res);
  res.json(item);
});

items.delete('/:id', authenticate, async (req, res) => {
  const item = await Item.findOneAndDelete({ _id: req.params.id, reportedBy: req.userId });
  if (!item) return itemMissing(res);
  res.json({ message: 'Item deleted.' });
});

app.use((_req, res) => res.status(404).json({ message: 'Route not found.' }));
app.use((err, _req, res, _next) => {
  if (err.code === 11000) return res.status(409).json({ message: 'Email is already registered.' });
  if (err.name === 'ValidationError') return res.status(400).json({ message: err.message });
  if (err.status === 400) return res.status(400).json({
    message: err.type === 'entity.parse.failed' ? 'Invalid JSON body.' : err.message
  });
  if (err.status === 413) return res.status(413).json({ message: 'Request body is too large.' });
  console.error(err.name, err.code || '');
  res.status(500).json({ message: 'Something went wrong.' });
});

async function start() {
  if (!process.env.MONGODB_URI || !secret || Buffer.byteLength(secret) < 32) {
    throw new Error('Set MONGODB_URI and a JWT_SECRET of at least 32 bytes in .env.');
  }
  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
  await User.init();
  const port = Number(process.env.PORT || 5000);
  app.listen(port, () => console.log('LostLink API running on http://localhost:' + port));
}

start().catch(err => {
  console.error('Startup failed:', err.name === 'MongoServerSelectionError' ? 'Check your MongoDB connection.' : err.message);
  process.exit(1);
});
