import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Resend } from 'resend';

const app = express();
const PORT = process.env.PORT || 5000;
const resendApiKey = process.env.RESEND_API_KEY;
const hasRealResendKey = Boolean(
  resendApiKey &&
  resendApiKey !== 'demo_key' &&
  resendApiKey !== 'your_resend_api_key_here'
);
const resend = hasRealResendKey ? new Resend(resendApiKey) : null;
const clinicEmail = process.env.CLINIC_EMAIL || 'kaushalypreetidental@gmail.com';
const resendFromEmail = process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev';
const clinicName = process.env.CLINIC_NAME || 'Jenny Dental Care';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json());

const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const bookingsFile = path.join(dataDir, 'bookings.json');
const enquiriesFile = path.join(dataDir, 'enquiries.json');

function readData(file) {
  try {
    if (!fs.existsSync(file)) return [];
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (err) {
    return [];
  }
}

function writeData(file, data) {
  try {
    fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error('Error writing data:', err);
  }
}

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

    const bookings = readData(bookingsFile);
    const saved = {
      id: Date.now(),
      bookingRef,
      serviceId: serviceId || null,
      serviceTitle: serviceTitle || null,
      doctorId: doctorId || null,
      doctorName: doctorName || null,
      date: date || null,
      timeSlot: timeSlot || null,
      patientName,
      email,
      phone,
      insurance: insurance || 'Cash',
      notes: notes || '',
      createdAt: createdAt || new Date().toISOString()
    };

    bookings.unshift(saved);
    writeData(bookingsFile, bookings);

    if (resend && clinicEmail) {
      try {
        await resend.emails.send({
          from: `${clinicName} <${resendFromEmail}>`,
          to: [clinicEmail],
          replyTo: email,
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
            <p><strong>Payment Mode:</strong> ${insurance || 'Cash'}</p>
            <p><strong>Booking Ref:</strong> ${bookingRef}</p>
            <p><strong>Notes:</strong> ${notes || 'No extra notes'}</p>
          `
        });
      } catch (emailError) {
        console.warn('Resend booking email failed (booking still saved):', emailError.message);
      }
    }

    res.status(201).json({ ok: true, booking: saved });
  } catch (error) {
    console.error('Booking save error:', error);
    res.status(500).json({ error: 'Unable to save booking' });
  }
});

app.get('/api/bookings/:ref', (req, res) => {
  const bookings = readData(bookingsFile);
  const booking = bookings.find(b => b.bookingRef === req.params.ref);
  if (!booking) {
    return res.status(404).json({ error: 'Booking not found' });
  }

  res.json({ ok: true, booking });
});

app.get('/api/bookings', (req, res) => {
  const bookings = readData(bookingsFile);
  res.json({ ok: true, bookings });
});

app.post('/api/enquiries', async (req, res) => {
  try {
    const { patientName, email, phone, subject, message, doctorName, sentAt } = req.body;

    if (!patientName || !email || !phone || !message) {
      return res.status(400).json({ error: 'Missing required enquiry fields' });
    }

    const enquiries = readData(enquiriesFile);
    const saved = {
      id: Date.now(),
      patientName,
      email,
      phone,
      subject: subject || 'General enquiry',
      message,
      doctorName: doctorName || 'Dr. Preeti Kaushal, BDS',
      sentAt: sentAt || new Date().toISOString()
    };

    enquiries.unshift(saved);
    writeData(enquiriesFile, enquiries);

    if (resend && clinicEmail) {
      try {
        await resend.emails.send({
          from: `${clinicName} <${resendFromEmail}>`,
          to: [clinicEmail],
          replyTo: email,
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
      } catch (emailError) {
        console.warn('Resend enquiry email failed (enquiry still saved):', emailError.message);
      }
    }

    res.status(201).json({ ok: true, enquiry: saved });
  } catch (error) {
    console.error('Enquiry save error:', error);
    res.status(500).json({ error: 'Unable to save enquiry' });
  }
});

app.get('/api/enquiries', (req, res) => {
  const enquiries = readData(enquiriesFile);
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
