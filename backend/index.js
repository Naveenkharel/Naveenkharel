
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Form = require('./schema/form_schema');
const path = require('path');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5008;

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URL)
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
  });

// Contact form API
app.post('/api/contact', async (req, res) => {
  try {
    const { username, email, message } = req.body;

    const newForm = new Form({
      username,
      email,
      message
    });

    await newForm.save();

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `"Portfolio Form" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      subject: 'New Contact Form Submission',
      text: `You received a message:\n\nName: ${username}\nEmail: ${email}\nMessage: ${message}`,
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({
      message: 'Form submitted and email sent successfully'
    });

  } catch (err) {
    console.error('Error saving contact form:', err);
    res.status(500).json({
      message: 'Internal Server Error'
    });
  }
});

// Serve React frontend. Vite emits content-hashed filenames under /assets,
// so those can be cached immutably; index.html must always be revalidated.
const distPath = path.join(__dirname, '../dist');

app.use(express.static(distPath, {
  setHeaders: (res, filePath) => {
    const assetsDir = `${path.sep}assets${path.sep}`;
    if (filePath.includes(assetsDir)) {
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    } else if (filePath.endsWith('.html')) {
      res.setHeader('Cache-Control', 'no-cache');
    }
  },
}));

// React Router fallback
app.use((req, res, next) => {
  if (req.method === 'GET' && !req.path.startsWith('/api/')) {
    return res.sendFile(path.join(distPath, 'index.html'));
  }

  next();
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port ${PORT}`);
});
