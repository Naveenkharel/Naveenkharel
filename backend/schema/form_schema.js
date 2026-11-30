const mongoose = require('mongoose');
const { Schema, model } = mongoose;

const formSchema = new Schema({
  username: { type: String, required: true },         // Changed from username → name
  email: { type: String, required: true },
  message: { type: String, required: true },
}, {
  timestamps: true  // Optional: adds createdAt and updatedAt fields automatically
});

const Form = model('Form', formSchema);
module.exports = Form;
