const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Form = require('./schema/form_schema'); // Adjust path based on your folder structure

const nodemailer = require("nodemailer");
const app = express();
const PORT = 5008;
require('dotenv').config();
app.use(cors());
app.use(express.json()); 

mongoose.connect('mongodb+srv://admin:admin@cluster0.ekogxoa.mongodb.net/', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once('open', () => {
  console.log('Connected to MongoDB');
});


app.get('/', (req, res) => {
  res.send('Welcome to my Node.js application!');
});


app.post('/api/contact', async (req, res) => {
  try {
    const { username, email, message } = req.body;
    const newForm = new Form({ username: username, email, message });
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
      to: process.env.EMAIL_USER, // You receive it
      subject: 'New Contact Form Submission',
      text: `You received a message:\n\nName: ${username}\nEmail: ${email}\nMessage: ${message}`,
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({ message: 'Form submitted and email sent successfully' });

  } catch (err) {
    console.error('Error saving contact form:', err);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
