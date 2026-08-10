import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import { Resend } from 'resend';

const app = express();
const PORT = process.env.PORT || 5000;
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const clinicEmail = process.env.CLINIC_EMAIL || 'hello@yourclinic.com';
const clinicName = process.env.CLINIC_NAME || 'Jenny Dental Care';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json());

const db = new Database(path.join(__dirname, 'data', 'clinic.db'));

db.prepare(`
  CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    bookingRef TEXT UNIQUE,
    serviceId TEXT,
    serviceTitle TEXT,
    doctorId TEXT,
    doctorName TEXT,
    date TEXT,
    timeSlot TEXT,
    patientName TEXT,
    email TEXT,
    phone TEXT,
    insurance TEXT,
    notes TEXT,
    createdAt TEXT
  )
`).run();

db.prepare(`
  CREATE TABLE IF NOT EXISTS enquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    patientName TEXT,
    email TEXT,
    phone TEXT,
    subject TEXT,
    message TEXT,
    doctorName TEXT,
    sentAt TEXT
  )
`).run();

app.get('/api/health', (req, res) => {
  res.json({ ok: true, message: 'Jenny Dental Care API is running' });
});

app.post('/api/bookings', async (req, res) => {
  try {
    const {
      bookingRef,
      serviceId,
      serviceTitle,
      doctorId,
      doctorName,
      date,
      timeSlot,
      patientName,
      email,
      phone,
      insurance,
      notes,
      createdAt
    } = req.body;

    if (!bookingRef || !patientName || !email || !phone) {
      return res.status(400).json({ error: 'Missing required booking fields' });
    }

    const stmt = db.prepare(`
      INSERT INTO bookings (
        bookingRef, serviceId, serviceTitle, doctorId, doctorName,
        date, timeSlot, patientName, email, phone, insurance, notes, createdAt
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = stmt.run(
      bookingRef,
      serviceId || null,
      serviceTitle || null,
      doctorId || null,
      doctorName || null,
      date || null,
      timeSlot || null,
      patientName,
      email,
      phone,
      insurance || 'Cash',
      notes || '',
      createdAt || new Date().toISOString()
    );

    const saved = db.prepare('SELECT * FROM bookings WHERE id = ?').get(result.lastInsertRowid);

    if (resend && clinicEmail && clinicEmail !== 'hello@yourclinic.com') {
      await resend.emails.send({
        from: `Jenny Dental Care <${clinicEmail}>`,
        to: [clinicEmail],
        subject: `New dental booking: ${bookingRef}`,
        html: `
          <h2>New appointment request</h2>
          <p><strong>Patient:</strong> ${patientName}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Service:</strong> ${serviceTitle || 'General consultation'}</p>
          <p><strong>Doctor:</strong> ${doctorName || 'Clinic doctor'}</p>
          <p><strong>Date:</strong> ${date}</p>
          <p><strong>Time:</strong> ${timeSlot}</p>
          <p><strong>Insurance:</strong> ${insurance || 'Cash'}</p>
          <p><strong>Booking Ref:</strong> ${bookingRef}</p>
          <p><strong>Notes:</strong> ${notes || 'No extra notes'}</p>
        `
      });
    }

    res.status(201).json({ ok: true, booking: saved });
  } catch (error) {
    console.error('Booking save error:', error);
    res.status(500).json({ error: 'Unable to save booking' });
  }
});

app.get('/api/bookings/:ref', (req, res) => {
  const booking = db.prepare('SELECT * FROM bookings WHERE bookingRef = ?').get(req.params.ref);
  if (!booking) {
    return res.status(404).json({ error: 'Booking not found' });
  }

  res.json({ ok: true, booking });
});

app.get('/api/bookings', (req, res) => {
  const bookings = db.prepare('SELECT * FROM bookings ORDER BY id DESC').all();
  res.json({ ok: true, bookings });
});

app.post('/api/enquiries', async (req, res) => {
  try {
    const { patientName, email, phone, subject, message, doctorName, sentAt } = req.body;

    if (!patientName || !email || !phone || !message) {
      return res.status(400).json({ error: 'Missing required enquiry fields' });
    }

    const stmt = db.prepare(`
      INSERT INTO enquiries (patientName, email, phone, subject, message, doctorName, sentAt)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    const result = stmt.run(
      patientName,
      email,
      phone,
      subject || 'General enquiry',
      message,
      doctorName || 'Dr. Preeti Kaushal, BDS',
      sentAt || new Date().toISOString()
    );

    const saved = db.prepare('SELECT * FROM enquiries WHERE id = ?').get(result.lastInsertRowid);

    if (resend && clinicEmail && clinicEmail !== 'hello@yourclinic.com') {
      await resend.emails.send({
        from: `Jenny Dental Care <${clinicEmail}>`,
        to: [clinicEmail],
        subject: `New enquiry from ${patientName}`,
        html: `
          <h2>New clinic enquiry</h2>
          <p><strong>Name:</strong> ${patientName}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Subject:</strong> ${subject || 'General enquiry'}</p>
          <p><strong>Message:</strong> ${message}</p>
        `
      });
    }

    res.status(201).json({ ok: true, enquiry: saved });
  } catch (error) {
    console.error('Enquiry save error:', error);
    res.status(500).json({ error: 'Unable to save enquiry' });
  }
});

app.get('/api/enquiries', (req, res) => {
  const enquiries = db.prepare('SELECT * FROM enquiries ORDER BY id DESC').all();
  res.json({ ok: true, enquiries });
});

app.use(express.static(path.join(__dirname, 'dist')));

app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'admin.html'));
});

app.use((req, res, next) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'API route not found' });
  }

  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Jenny Dental Care API running on http://localhost:${PORT}`);
});
